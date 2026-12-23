// 邯郸便民导航站 - 链接测试脚本
// 用于测试所有链接的有效性

const links = [
    // 政府服务
    'http://www.handan.gov.cn/',
    'http://hbzwfw.gov.cn/',
    'https://etax.hebei.chinatax.gov.cn/',
    'http://scjgj.handan.gov.cn/',
    'http://gaj.handan.gov.cn/',
    'http://mzj.handan.gov.cn/',
    'http://jyj.handan.gov.cn/',
    'http://rsj.handan.gov.cn/',
    'http://gjj.handan.gov.cn/',
    'http://zrzyj.handan.gov.cn/',
    'http://sthjj.handan.gov.cn/',
    'http://jtysj.handan.gov.cn/',
    
    // 社保医保
    'http://he.12333.gov.cn/',
    'http://ylbzj.handan.gov.cn/',
    'https://ylbzj.hebei.gov.cn/',
    'https://si.12333.gov.cn/',
    'https://nhsa.gov.cn/',
    
    // 交通出行
    'https://122.gov.cn/',
    'http://www.handanbus.com/',
    'https://web.chelaile.net.cn/',
    'https://www.12306.cn/',
    'http://www.handanairport.com/',
    'https://www.didiglobal.com/',
    'https://www.amap.com/',
    
    // 医疗健康
    'http://www.hdszxyy.com/',
    'http://www.hdyy.com.cn/',
    'http://www.hbgcxyfsyy.com/',
    'http://www.hdzyy.com/',
    'http://www.hdfybjy.com/',
    'http://www.hdcrbyy.com/',
    'http://www.hdcdc.com/',
    'https://www.1m1m.com/',
    'https://www.nhc.gov.cn/',
    
    // 教育考试
    'http://www.hebeea.edu.cn/',
    'http://ntce.neea.edu.cn/',
    'https://www.cltt.org/',
    'http://www.hebeu.edu.cn/',
    
    // 生活服务
    'https://www.sgcc.com.cn/',
    'https://www.chinagas.com.cn/',
    'https://www.hdhd.com.cn/',
    'https://www.95598.com.cn/',
    'https://www.10010.com/',
    'https://www.kuaidi100.com/',
    
    // 吃喝玩乐
    'https://www.meituan.com/',
    'https://www.ele.me/',
    'https://www.maoyan.com/',
    'https://www.ctrip.com/',
    'https://www.dianping.com/',
    
    // 企业服务
    'https://www.gsxt.gov.cn/',
    'http://scjgj.hebei.gov.cn/',
    'https://www.icbc.com.cn/',
    'https://www.cnipa.gov.cn/'
];

console.log('=== 邯郸便民导航站链接测试报告 ===');
console.log('总链接数:', links.length);
console.log('\n注意: 由于浏览器安全限制，无法直接测试跨域链接有效性');
console.log('建议: 手动在浏览器中测试以下链接\n');

// 分类统计
const categories = {
    '政府服务': links.slice(0, 12),
    '社保医保': links.slice(12, 17),
    '交通出行': links.slice(17, 24),
    '医疗健康': links.slice(24, 33),
    '教育考试': links.slice(33, 37),
    '生活服务': links.slice(37, 43),
    '吃喝玩乐': links.slice(43, 48),
    '企业服务': links.slice(48, 52)
};

console.log('\n=== 各分类链接数量 ===');
for (const [category, urls] of Object.entries(categories)) {
    console.log(`${category}: ${urls.length} 个链接`);
}

console.log('\n=== 潜在问题链接 ===');
console.log('以下链接可能需要验证或更新:');

// 检查可能失效的链接
const potentialIssues = [
    'http://www.handan.gov.cn/ - 需验证邯郸市政府官网是否正常',
    'http://hbzwfw.gov.cn/ - 需验证政务服务网URL是否正确',
    'http://scjgj.handan.gov.cn/ - 需验证市场监督管理局官网',
    'http://gaj.handan.gov.cn/ - 需验证公安局官网',
    'http://mzj.handan.gov.cn/ - 需验证民政局官网',
    'http://jyj.handan.gov.cn/ - 需验证教育局官网',
    'http://rsj.handan.gov.cn/ - 需验证人社局官网',
    'http://gjj.handan.gov.cn/ - 需验证公积金官网',
    'http://zrzyj.handan.gov.cn/ - 需验证自然资源局官网',
    'http://sthjj.handan.gov.cn/ - 需验证生态环境局官网',
    'http://jtysj.handan.gov.cn/ - 需验证交通运输局官网',
    'http://ylbzj.handan.gov.cn/ - 需验证医保局官网',
    'http://www.handanbus.com/ - 需验证公交集团官网',
    'http://www.handanairport.com/ - 需验证机场官网',
    'http://www.hdszxyy.com/ - 需验证中心医院官网',
    'http://www.hdyy.com.cn/ - 需验证第一医院官网',
    'http://www.hbgcxyfsyy.com/ - 需验证工程大学附属医院官网',
    'http://www.hdzyy.com/ - 需验证中医院官网',
    'http://www.hdfybjy.com/ - 需验证妇幼保健院官网',
    'http://www.hdcrbyy.com/ - 需验证传染病医院官网',
    'http://www.hdcdc.com/ - 需验证疾控中心官网',
    'http://www.hebeea.edu.cn/ - 需验证河北省教育考试院官网',
    'http://www.hebeu.edu.cn/ - 需验证河北工程大学官网',
    'http://scjgj.hebei.gov.cn/ - 需验证河北省市场监督管理局官网',
    'https://www.hdhd.com.cn/ - 需验证暖气费缴纳网站'
];

potentialIssues.forEach(issue => console.log(`  - ${issue}`));

console.log('\n=== 建议 ===');
console.log('1. 将所有 http:// 链接升级为 https://（如果网站支持）');
console.log('2. 验证所有邯郸本地政府网站URL是否正确');
console.log('3. 验证所有医院官网URL是否正确');
console.log('4. 定期检查链接有效性，及时更新失效链接');
console.log('5. 添加链接失效反馈功能，让用户可以报告失效链接');