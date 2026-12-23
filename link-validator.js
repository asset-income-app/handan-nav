#!/usr/bin/env node

/**
 * 邯郸便民导航站 - 链接验证脚本
 * 自动检查index.html中的所有链接是否有效
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

// 配置
const CONFIG = {
    htmlFile: path.join(__dirname, 'index.html'),
    timeout: 5000, // 5秒超时
    maxRetries: 2, // 最大重试次数
    reportFile: path.join(__dirname, 'link-check-report.json')
};

// 验证结果统计
let stats = {
    total: 0,
    valid: 0,
    invalid: 0,
    timeout: 0,
    errors: 0,
    details: []
};

/**
 * 从HTML文件中提取所有链接
 */
function extractLinks(html) {
    const links = [];
    const regex = /<a[^>]+href=["']([^"']+)["'][^>]*>/gi;
    let match;
    
    while ((match = regex.exec(html)) !== null) {
        const url = match[1];
        // 排除电话链接、锚点链接、JavaScript链接
        if (url && !url.startsWith('tel:') && !url.startsWith('#') && !url.startsWith('javascript:')) {
            links.push(url);
        }
    }
    
    return links;
}

/**
 * 检查单个链接的有效性
 */
function checkLink(url, retries = 0) {
    return new Promise((resolve) => {
        const protocol = url.startsWith('https') ? https : http;
        const urlObj = new URL(url);
        
        const options = {
            hostname: urlObj.hostname,
            port: urlObj.port || (url.startsWith('https') ? 443 : 80),
            path: urlObj.pathname + urlObj.search,
            method: 'HEAD', // 使用HEAD方法减少数据传输
            timeout: CONFIG.timeout
        };
        
        const req = protocol.request(options, (res) => {
            // 2xx 和 3xx 状态码视为有效
            if (res.statusCode >= 200 && res.statusCode < 400) {
                resolve({
                    url: url,
                    status: 'valid',
                    statusCode: res.statusCode,
                    message: '链接有效'
                });
            } else {
                resolve({
                    url: url,
                    status: 'invalid',
                    statusCode: res.statusCode,
                    message: `HTTP状态码: ${res.statusCode}`
                });
            }
        });
        
        req.on('error', (err) => {
            if (retries < CONFIG.maxRetries) {
                // 重试
                console.log(`  重试 ${url} (${retries + 1}/${CONFIG.maxRetries})`);
                checkLink(url, retries + 1).then(resolve);
            } else {
                resolve({
                    url: url,
                    status: 'error',
                    statusCode: null,
                    message: `错误: ${err.message}`
                });
            }
        });
        
        req.on('timeout', () => {
            req.destroy();
            if (retries < CONFIG.maxRetries) {
                // 重试
                console.log(`  重试 ${url} (${retries + 1}/${CONFIG.maxRetries})`);
                checkLink(url, retries + 1).then(resolve);
            } else {
                resolve({
                    url: url,
                    status: 'timeout',
                    statusCode: null,
                    message: '请求超时'
                });
            }
        });
        
        req.end();
    });
}

/**
 * 批量检查链接
 */
async function checkAllLinks(links) {
    console.log(`\n开始检查 ${links.length} 个链接...\n`);
    
    // 分批处理，每批10个链接
    const batchSize = 10;
    const batches = [];
    
    for (let i = 0; i < links.length; i += batchSize) {
        batches.push(links.slice(i, i + batchSize));
    }
    
    for (let batchIndex = 0; batchIndex < batches.length; batchIndex++) {
        const batch = batches[batchIndex];
        console.log(`\n处理批次 ${batchIndex + 1}/${batches.length}`);
        
        const results = await Promise.all(
            batch.map(async (url) => {
                console.log(`  检查: ${url}`);
                const result = await checkLink(url);
                
                // 更新统计
                stats.total++;
                if (result.status === 'valid') stats.valid++;
                else if (result.status === 'invalid') stats.invalid++;
                else if (result.status === 'timeout') stats.timeout++;
                else stats.errors++;
                
                stats.details.push(result);
                
                // 显示结果
                const statusIcon = result.status === 'valid' ? '✅' : 
                                   result.status === 'timeout' ? '⏱️' : '❌';
                console.log(`    ${statusIcon} ${result.message}`);
                
                return result;
            })
        );
        
        // 批次间暂停，避免请求过快
        if (batchIndex < batches.length - 1) {
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
    }
}

/**
 * 生成报告
 */
function generateReport() {
    const report = {
        timestamp: new Date().toISOString(),
        summary: {
            total: stats.total,
            valid: stats.valid,
            invalid: stats.invalid,
            timeout: stats.timeout,
            errors: stats.errors,
            validRate: `${((stats.valid / stats.total) * 100).toFixed(2)}%`
        },
        details: stats.details
    };
    
    // 保存JSON报告
    fs.writeFileSync(CONFIG.reportFile, JSON.stringify(report, null, 2));
    
    // 打印摘要
    console.log('\n' + '='.repeat(60));
    console.log('链接验证报告');
    console.log('=' .repeat(60));
    console.log(`总链接数: ${stats.total}`);
    console.log(`有效链接: ${stats.valid} (${((stats.valid / stats.total) * 100).toFixed(2)}%)`);
    console.log(`无效链接: ${stats.invalid}`);
    console.log(`超时链接: ${stats.timeout}`);
    console.log(`错误链接: ${stats.errors}`);
    console.log(`\n报告已保存到: ${CONFIG.reportFile}`);
    console.log('=' .repeat(60));
    
    // 显示无效链接列表
    if (stats.invalid + stats.timeout + stats.errors > 0) {
        console.log('\n问题链接列表:');
        stats.details
            .filter(d => d.status !== 'valid')
            .forEach(d => {
                console.log(`  ❌ ${d.url}`);
                console.log(`     ${d.message}`);
            });
    }
}

/**
 * 主函数
 */
async function main() {
    console.log('邯郸便民导航站 - 链接验证工具');
    console.log('=' .repeat(60));
    
    try {
        // 读取HTML文件
        if (!fs.existsSync(CONFIG.htmlFile)) {
            throw new Error(`HTML文件不存在: ${CONFIG.htmlFile}`);
        }
        
        const html = fs.readFileSync(CONFIG.htmlFile, 'utf-8');
        console.log(`\n已读取HTML文件: ${CONFIG.htmlFile}`);
        
        // 提取链接
        const links = extractLinks(html);
        console.log(`提取到 ${links.length} 个链接`);
        
        // 去重
        const uniqueLinks = [...new Set(links)];
        console.log(`去重后剩余 ${uniqueLinks.length} 个唯一链接`);
        
        // 检查链接
        await checkAllLinks(uniqueLinks);
        
        // 生成报告
        generateReport();
        
    } catch (error) {
        console.error('\n错误:', error.message);
        process.exit(1);
    }
}

// 运行
main();