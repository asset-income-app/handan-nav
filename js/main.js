// 邯郸便民导航站 - JavaScript功能文件

document.addEventListener('DOMContentLoaded', function() {
    // 初始化
    initCategoryTabs();
    initSearch();
    initFeedback();
    initBackToTop();
});

// 分类标签切换功能
function initCategoryTabs() {
    const tabs = document.querySelectorAll('.category-tabs li');
    const sections = document.querySelectorAll('.category-section');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // 移除所有active类
            tabs.forEach(t => t.classList.remove('active'));
            // 添加active类到当前点击的标签
            this.classList.add('active');

            const category = this.getAttribute('data-category');

            // 显示/隐藏分类
            sections.forEach(section => {
                if (category === 'all') {
                    section.style.display = 'block';
                } else {
                    if (section.getAttribute('data-category') === category) {
                        section.style.display = 'block';
                    } else {
                        section.style.display = 'none';
                    }
                }
            });

            // 清除搜索高亮
            clearSearchHighlight();
        });
    });
}

// 搜索功能
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const sections = document.querySelectorAll('.category-section');
    const linkCards = document.querySelectorAll('.link-card');

    // 搜索按钮点击事件
    searchBtn.addEventListener('click', performSearch);

    // 回车键搜索
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // 实时搜索（输入时）
    searchInput.addEventListener('input', function() {
        if (this.value.trim() === '') {
            clearSearchHighlight();
            showAllSections();
        }
    });

    function performSearch() {
        const keyword = searchInput.value.trim().toLowerCase();
        
        if (keyword === '') {
            clearSearchHighlight();
            showAllSections();
            return;
        }

        let hasResults = false;

        // 遍历所有链接卡片
        linkCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const desc = card.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(keyword) || desc.includes(keyword)) {
                card.classList.remove('hidden');
                card.classList.add('highlight');
                hasResults = true;
            } else {
                card.classList.add('hidden');
                card.classList.remove('highlight');
            }
        });

        // 显示所有分类
        sections.forEach(section => {
            const visibleCards = section.querySelectorAll('.link-card:not(.hidden)');
            if (visibleCards.length > 0) {
                section.style.display = 'block';
            } else {
                section.style.display = 'none';
            }
        });

        // 重置分类标签
        document.querySelectorAll('.category-tabs li').forEach(t => t.classList.remove('active'));
        document.querySelector('.category-tabs li[data-category="all"]').classList.add('active');

        // 如果没有结果，显示提示
        if (!hasResults) {
            alert('未找到相关结果，请尝试其他关键词');
        }
    }
}

// 清除搜索高亮
function clearSearchHighlight() {
    const linkCards = document.querySelectorAll('.link-card');
    linkCards.forEach(card => {
        card.classList.remove('highlight', 'hidden');
    });
}

// 显示所有分类
function showAllSections() {
    const sections = document.querySelectorAll('.category-section');
    sections.forEach(section => {
        section.style.display = 'block';
    });
}

// 留言反馈功能
function initFeedback() {
    const form = document.getElementById('feedbackForm');
    const feedbackList = document.getElementById('feedbackList');

    // 从localStorage加载历史留言
    loadFeedbacks();

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('feedbackName').value.trim() || '匿名用户';
        const email = document.getElementById('feedbackEmail').value.trim();
        const content = document.getElementById('feedbackContent').value.trim();

        if (!content) {
            alert('请输入反馈内容');
            return;
        }

        // 创建留言对象
        const feedback = {
            id: Date.now(),
            name: name,
            email: email,
            content: content,
            time: new Date().toLocaleString('zh-CN')
        };

        // 保存到localStorage
        saveFeedback(feedback);

        // 显示留言
        displayFeedback(feedback);

        // 清空表单
        form.reset();

        alert('感谢您的反馈！');
    });

    function saveFeedback(feedback) {
        let feedbacks = JSON.parse(localStorage.getItem('handan_feedbacks') || '[]');
        feedbacks.unshift(feedback); // 新留言放在最前面
        // 只保留最近50条留言
        if (feedbacks.length > 50) {
            feedbacks = feedbacks.slice(0, 50);
        }
        localStorage.setItem('handan_feedbacks', JSON.stringify(feedbacks));
    }

    function loadFeedbacks() {
        const feedbacks = JSON.parse(localStorage.getItem('handan_feedbacks') || '[]');
        feedbacks.forEach(feedback => {
            displayFeedback(feedback);
        });
    }

    function displayFeedback(feedback) {
        const item = document.createElement('div');
        item.className = 'feedback-item';
        item.innerHTML = `
            <div>
                <span class="name">${escapeHtml(feedback.name)}</span>
                <span class="time">${feedback.time}</span>
            </div>
            <div class="content">${escapeHtml(feedback.content)}</div>
        `;
        feedbackList.insertBefore(item, feedbackList.firstChild);
    }

    // HTML转义，防止XSS
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// 平滑滚动到顶部
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 检测链接失效（可选功能，需要后端支持）
function checkLinks() {
    console.log('链接检测功能需要后端支持');
}

// 页面加载完成后的提示
window.addEventListener('load', function() {
    console.log('邯郸便民导航站加载完成');
    
    // 可以在这里添加其他初始化逻辑
    // 例如：检测用户设备，显示不同的广告位等
});

// 返回顶部按钮功能
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    // 监听滚动事件
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    // 点击返回顶部
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}