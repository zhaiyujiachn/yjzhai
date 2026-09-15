/* 翟羽佳 · 个人学术主页 — 交互脚本（深色科技主题） */
document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  /* 1. 当前页导航高亮（按文件名匹配，跨页面准确） */
  const path = location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('nav ul li a');
  navLinks.forEach(function (link) {
    link.classList.remove('active');
    if (link.getAttribute('href') === path) link.classList.add('active');
  });

  /* 2. 导航吸顶阴影（滚动时加深） */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const onScroll = function () {
      navbar.classList.toggle('scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* 3. 移动端汉堡菜单（≤860px） */
  const toggle = document.querySelector('.nav-toggle');
  const navUl = document.querySelector('nav ul');
  if (toggle && navUl) {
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
  }

  /* 4. 分类筛选（研究成果 / 项目 / 获奖 / 学生 / 服务 通用） */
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

  /* 5. 中 / 英简介切换（仅首页） */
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

  /* 6. 最后更新时间 */
  const lastUpdated = document.getElementById('last-updated');
  if (lastUpdated) lastUpdated.textContent = new Date().toISOString().split('T')[0];

  /* 7. 粒子网络背景（hero / page-hero 的 .bg-canvas） */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function initParticles(canvas) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1, points = [];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(18, Math.min(120, Math.floor((w * h) / 11000)));
      points = [];
      for (let i = 0; i < count; i++) {
        points.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.5 + 0.6
        });
      }
      if (reduceMotion) draw();
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        if (!reduceMotion) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(8,145,178,.5)';
        ctx.fill();
        for (let j = i + 1; j < points.length; j++) {
          const q = points[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            const a = (1 - dist / 130) * 0.3;
            ctx.strokeStyle = 'rgba(79,70,229,' + a + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      if (!reduceMotion) requestAnimationFrame(draw);
    }

    resize();
    if (!reduceMotion) draw();
    let rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(resize, 200);
    });
  }
  document.querySelectorAll('.bg-canvas').forEach(initParticles);

  /* 8. 滚动入场动画 */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }
});
