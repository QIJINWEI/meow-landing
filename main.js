(function () {
  'use strict';

  // ----- FAQ 手风琴 -----
  var faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = this.getAttribute('aria-expanded') === 'true';
      var answerId = this.getAttribute('aria-controls');
      var answer = answerId ? document.getElementById(answerId) : null;

      // 关闭其他项
      faqQuestions.forEach(function (other) {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          var otherId = other.getAttribute('aria-controls');
          var otherAnswer = otherId ? document.getElementById(otherId) : null;
          if (otherAnswer) otherAnswer.hidden = true;
        }
      });

      if (answer) {
        answer.hidden = expanded;
        this.setAttribute('aria-expanded', !expanded);
      }
    });
  });

  // ----- 移动端菜单 -----
  var menuToggle = document.querySelector('.menu-toggle');
  var navDrawer = document.querySelector('.nav-drawer');
  if (menuToggle && navDrawer) {
    menuToggle.addEventListener('click', function () {
      var open = navDrawer.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', open);
      menuToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    });
    navDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navDrawer.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', '打开菜单');
      });
    });
  }

  // ----- 锚点平滑滚动（对 .btn-ghost 等带 href="#xxx" 的链接） -----
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    var id = a.getAttribute('href');
    if (id === '#') return;
    a.addEventListener('click', function (e) {
      var target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ----- 页头滚动状态 -----
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ----- 滚动进入视口时添加 .reveal（带动画） -----
  var revealSelectors = [
    '.value-card',
    '.feature-item',
    '.scenario-card',
    '.emotion-card',
    '.testimonial-card'
  ];
  var revealElements = document.querySelectorAll(revealSelectors.join(', '));

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, i) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          el.classList.add('reveal');
          observer.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0 }
    );
    revealElements.forEach(function (el, index) {
      el.style.animationDelay = index % 6 * 0.06 + 's';
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function (el) { el.classList.add('reveal'); });
  }
})();
