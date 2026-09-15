/* 翟羽佳 · 个人学术主页 — 交互脚本 */
document.addEventListener('DOMContentLoaded', function () {
  /* 1. 当前页导航高亮（按文件名匹配，跨页面更准确） */
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav ul li a').forEach(function (link) {
    if (link.getAttribute('href') === path) link.classList.add('active');
  });

  /* 2. 分类筛选（研究成果 / 项目 / 获奖 / 学生 / 服务 通用） */
  const list = document.querySelector('.research-list');
  const filterButtons = document.querySelectorAll('.publication-filters .filter');
  if (list && filterButtons.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        list.querySelectorAll('li').forEach(function (li) {
          const match = filter === 'all' || li.dataset.category === filter;
          li.style.display = match ? '' : 'none';
        });
      });
    });
    const allBtn = document.querySelector('.filter[data-filter="all"]');
    if (allBtn) allBtn.click();
  }

  /* 3. 中 / 英简介切换 */
  const zhBtn = document.querySelector('.lang-toggle .lang-btn[data-lang="zh"]');
  const enBtn = document.querySelector('.lang-toggle .lang-btn[data-lang="en"]');
  const zhIntro = document.querySelector('.intro-zh');
  const enIntro = document.querySelector('.intro-en');
  if (zhBtn && enBtn && zhIntro && enIntro) {
    const setLang = function (lang) {
      zhBtn.classList.toggle('active', lang === 'zh');
      enBtn.classList.toggle('active', lang === 'en');
      zhIntro.style.display = lang === 'zh' ? 'block' : 'none';
      enIntro.style.display = lang === 'en' ? 'block' : 'none';
    };
    zhBtn.addEventListener('click', function () { setLang('zh'); });
    enBtn.addEventListener('click', function () { setLang('en'); });
    setLang('zh');
  }

  /* 4. 最后更新时间 */
  const lastUpdated = document.getElementById('last-updated');
  if (lastUpdated) lastUpdated.textContent = new Date().toISOString().split('T')[0];

  /* 5. 响应式汉堡菜单（≤768px） */
  const nav = document.querySelector('nav');
  const navUl = nav.querySelector('ul');
  const createMobileMenu = function () {
    if (document.querySelector('.mobile-menu-toggle')) return;
    const toggle = document.createElement('div');
    toggle.className = 'mobile-menu-toggle';
    toggle.innerHTML = '<span></span><span></span><span></span>';
    nav.querySelector('.container').insertBefore(toggle, navUl);

    const style = document.createElement('style');
    style.textContent = [
      '@media (max-width: 768px) {',
      '  nav .container { position: relative; display: flex; align-items: center; justify-content: center; min-height: 52px; }',
      '  .mobile-menu-toggle { display: flex; flex-direction: column; justify-content: space-between;',
      '    width: 28px; height: 20px; position: absolute; left: 16px; cursor: pointer; }',
      '  .mobile-menu-toggle span { height: 3px; width: 100%; background: #fff; border-radius: 3px; transition: .3s; }',
      '  .mobile-menu-toggle.active span:nth-child(1) { transform: translateY(8.5px) rotate(45deg); }',
      '  .mobile-menu-toggle.active span:nth-child(2) { opacity: 0; }',
      '  .mobile-menu-toggle.active span:nth-child(3) { transform: translateY(-8.5px) rotate(-45deg); }',
      '  nav ul { display: none; position: absolute; top: 100%; left: 0; right: 0; flex-direction: column;',
      '    background: var(--navy, #0F2C4C); padding: 8px 0; box-shadow: 0 8px 20px rgba(0,0,0,.25); }',
      '  nav ul.show { display: flex; }',
      '  nav ul li a { padding: 12px 20px; }',
      '}',
      '@media (min-width: 769px) { .mobile-menu-toggle { display: none !important; } nav ul { display: flex !important; } }'
    ].join('\n');
    document.head.appendChild(style);

    toggle.addEventListener('click', function () {
      toggle.classList.toggle('active');
      navUl.classList.toggle('show');
    });
    navUl.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        toggle.classList.remove('active');
        navUl.classList.remove('show');
      });
    });
  };
  if (window.innerWidth <= 768) createMobileMenu();
  window.addEventListener('resize', function () {
    if (window.innerWidth <= 768) createMobileMenu();
  });
});
