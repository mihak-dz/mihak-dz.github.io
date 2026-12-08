// Shared header/footer + cart/session state (localStorage). Usage: <div id="site-header"></div> ... <div id="site-footer"></div>
(function () {
  const L = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  window.Cart = {
    get: () => L('mihak.cart', []),
    add(id) { const c = this.get(); if (!c.includes(id)) c.push(id); localStorage.setItem('mihak.cart', JSON.stringify(c)); this.badge(); },
    remove(id) { localStorage.setItem('mihak.cart', JSON.stringify(this.get().filter(x => x !== id))); this.badge(); },
    clear() { localStorage.setItem('mihak.cart', '[]'); this.badge(); },
    badge() {
      const n = this.get().length;
      document.querySelectorAll('[data-cart-count]').forEach(e => {
        e.textContent = n;
        e.classList.toggle('opacity-60', n === 0);
      });
    },
  };
  window.Session = {
    get: () => L('mihak.user', null),
    login(u) { localStorage.setItem('mihak.user', JSON.stringify(u)); },
    logout() { localStorage.removeItem('mihak.user'); },
  };
  window.Library = {
    get: () => L('mihak.library', ['mq-01', 'mq-04']),
    add(ids) { const s = new Set([...this.get(), ...ids]); localStorage.setItem('mihak.library', JSON.stringify([...s])); },
  };

  const links = [
    ['index.html', 'الرئيسية'],
    ['catalog.html', 'المقاييس'],
    ['about.html', 'عن المركز'],
    ['library.html', 'مشترياتي'],
  ];
  const cur = location.pathname.split('/').pop() || 'index.html';

  document.addEventListener('DOMContentLoaded', () => {
    const user = Session.get();
    const accountHref = user ? 'account.html' : 'login.html';
    const accountLabel = user ? user.name.split(' ').slice(0, 2).join(' ') : 'دخول المختص';
    const ico = (name, size = 18) => (window.Icons ? Icons.get(name, size) : '');

    const header = `
    <a href="#main-content" class="skip-link">تخطّ إلى المحتوى الرئيسي</a>
    <header class="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-sand">
      <div class="wrap h-[4.5rem] flex items-center gap-6 lg:gap-10">
        <a href="index.html" class="flex items-center gap-3 shrink-0" aria-label="محك - الرئيسية">
          <img src="assets/logo.png" alt="محك" class="logo-img h-11 w-auto">
          <span class="hidden lg:inline-block h-5 w-px bg-sand-dark" aria-hidden="true"></span>
          <span class="hidden lg:inline-block text-xs text-slate-soft font-medium">مركز المقاييس النفسية</span>
        </a>

        <nav class="hidden md:flex items-center gap-7 text-sm font-medium" aria-label="التنقل الرئيسي">
          ${links.map(([h, t]) => `<a href="${h}" class="nav-link ${cur === h ? 'text-sage-700 font-semibold' : 'text-slate-soft hover:text-slate-deep'}" ${cur === h ? 'aria-current="page"' : ''}>${t}</a>`).join('')}
        </nav>

        <div class="ms-auto flex items-center gap-2.5">
          <a href="cart.html" class="btn btn-ghost !min-h-[40px] !py-1.5 !px-3.5 text-sm" aria-label="سلة المقاييس">
            ${ico('bag', 17)}
            <span>السلة</span>
            <span class="bg-slate-deep text-cream text-xs rounded-full min-w-[1.35rem] h-[1.35rem] px-1.5 inline-flex items-center justify-center num" data-cart-count>0</span>
          </a>
          <a href="${accountHref}" class="btn btn-primary !min-h-[40px] !py-1.5 !px-4 text-sm hidden sm:inline-flex">${accountLabel}</a>
          <button id="mobile-menu-btn" type="button" class="md:hidden btn btn-ghost !min-h-[40px] !px-2.5" aria-expanded="false" aria-controls="mobile-nav" aria-label="فتح القائمة">
            ${ico('menu', 20)}
          </button>
        </div>
      </div>

      <div id="mobile-nav" class="hidden md:hidden border-t border-sand bg-cream">
        <div class="wrap py-4 flex flex-col gap-1">
          ${links.map(([h, t]) => `<a href="${h}" class="min-h-[44px] flex items-center justify-between px-2 rounded-md text-base font-medium ${cur === h ? 'bg-sage-100 text-sage-800' : 'text-slate-ink hover:bg-cream-2'}" ${cur === h ? 'aria-current="page"' : ''}><span>${t}</span></a>`).join('')}
          <div class="pt-3 mt-2 border-t border-sand flex flex-col gap-2">
            <a href="${accountHref}" class="btn btn-primary w-full">${accountLabel}</a>
            ${!user ? '<a href="register.html" class="btn btn-ghost w-full">سجّل كمختص</a>' : ''}
          </div>
        </div>
      </div>
    </header>`;

    const footer = `
    <footer class="site-footer bg-sage-900 text-sage-100 border-t border-sage-800">
      <div class="footer-frieze" aria-hidden="true"></div>
      <div class="footer-pattern" aria-hidden="true"></div>
      <div class="wrap py-16">
        <div class="grid gap-12 md:grid-cols-12 pb-12 border-b border-white/15">
          <div class="md:col-span-5">
            <p class="font-display text-2xl text-cream mb-3">محك</p>
            <p class="text-sage-200 text-sm leading-relaxed max-w-sm">مركز جزائري لإعداد وتقنين المقاييس النفسية على عينات محلية. أدوات قياس محكّمة وموثّقة، مخصصة للمختصين المسجلين فقط.</p>
          </div>
          <div class="md:col-span-3">
            <p class="text-xs font-semibold text-sage-300 mb-4">المنصة</p>
            <ul class="space-y-2.5 text-sm">
              <li><a href="catalog.html" class="text-sage-100 hover:text-white transition-colors">كتالوج المقاييس</a></li>
              <li><a href="about.html" class="text-sage-100 hover:text-white transition-colors">منهجية البناء والتقنين</a></li>
              <li><a href="library.html" class="text-sage-100 hover:text-white transition-colors">مشترياتي</a></li>
            </ul>
          </div>
          <div class="md:col-span-4">
            <p class="text-xs font-semibold text-sage-300 mb-4">حساب المختص</p>
            <ul class="space-y-2.5 text-sm">
              <li><a href="register.html" class="text-sage-100 hover:text-white transition-colors">تسجيل مختص جديد</a></li>
              <li><a href="login.html" class="text-sage-100 hover:text-white transition-colors">دخول المختص</a></li>
              <li><a href="cart.html" class="text-sage-100 hover:text-white transition-colors">سلة المقاييس</a></li>
            </ul>
          </div>
        </div>
        <div class="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-sage-300">
          <p>محك لإعداد المقاييس النفسية، الجزائر. جميع الملفات تحمل اسم المختص المشتري.</p>
          <p>نموذج أولي تفاعلي ببيانات تجريبية.</p>
        </div>
      </div>
    </footer>`;

    const h = document.getElementById('site-header');
    if (h) {
      h.innerHTML = header;
      const btn = document.getElementById('mobile-menu-btn');
      const nav = document.getElementById('mobile-nav');
      if (btn && nav) {
        btn.addEventListener('click', () => {
          const open = btn.getAttribute('aria-expanded') === 'true';
          btn.setAttribute('aria-expanded', String(!open));
          btn.setAttribute('aria-label', open ? 'فتح القائمة' : 'إغلاق القائمة');
          btn.innerHTML = ico(open ? 'menu' : 'close', 20);
          nav.classList.toggle('hidden', open);
        });
      }
    }
    const f = document.getElementById('site-footer');
    if (f) f.innerHTML = footer;

    const mainEl = document.querySelector('main');
    if (mainEl && !mainEl.id) mainEl.id = 'main-content';

    Cart.badge();
  });
})();
