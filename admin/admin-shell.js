// Admin shell: botanical sidebar + topbar + mobile drawer + live badges + accessible modals & store helpers.
(function () {
  const L = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const S = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const M = window.MIHAK;

  const ICONS = {
    overview: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
    scales: '<path d="M5 4h14v16H5z"/><path d="M9 9h6M9 13h6M9 17h4"/>',
    orders: '<path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7V5a3 3 0 016 0v2"/>',
    payments: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 14h4"/>',
    users: '<circle cx="9.5" cy="8" r="3.5"/><path d="M3 20a6.5 6.5 0 0113 0"/><circle cx="17.5" cy="9.5" r="2.2"/><path d="M17.5 14a4.5 4.5 0 014 4.5"/>',
    stats: '<path d="M4 20V12M10 20V5M16 20v-8M21 20H3"/>',
    external: '<path d="M14 5h5v5M19 5l-9 9M10 6H6a1 1 0 00-1 1v11a1 1 0 001 1h11a1 1 0 001-1v-4"/>',
    reset: '<path d="M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    sort: '<path d="M8 9l4-4 4 4M8 15l4 4 4-4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    file: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/>',
    shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9.5 12l1.8 1.8 3.7-3.8"/>',
  };

  function svgIcon(name, size = 18, cls = '') {
    return `<svg class="shrink-0 ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ''}</svg>`;
  }

  window.Admin = {
    icon: svgIcon,
    orders() { const o = L('mihak.admin.orders', {}); return M.orders.map(x => ({ ...x, status: o[x.id] || x.status })); },
    setOrder(id, st) { const o = L('mihak.admin.orders', {}); o[id] = st; S('mihak.admin.orders', o); this.syncBadges(); },
    users() { const o = L('mihak.admin.users', {}); return M.users.map(x => ({ ...x, status: o[x.id] || x.status })); },
    setUser(id, st) { const o = L('mihak.admin.users', {}); o[id] = st; S('mihak.admin.users', o); this.syncBadges(); },
    scales() {
      const o = L('mihak.admin.scales', {});
      const base = M.scales.map(x => o[x.id] ? { ...x, ...o[x.id] } : x);
      return base.concat(L('mihak.admin.newScales', []));
    },
    saveScale(s) {
      if (M.byId(s.id)) { const o = L('mihak.admin.scales', {}); o[s.id] = s; S('mihak.admin.scales', o); return; }
      const n = L('mihak.admin.newScales', []);
      const i = n.findIndex(x => x.id === s.id);
      if (i >= 0) n[i] = s; else n.push(s);
      S('mihak.admin.newScales', n);
    },
    reset() { ['orders', 'users', 'scales', 'newScales'].forEach(k => localStorage.removeItem('mihak.admin.' + k)); location.reload(); },
    titles(ids) { return ids.map(i => (this.scales().find(s => s.id === i) || {}).title || i); },
    chip(status, customLabel) {
      const clsMap = {
        confirmed: 'status-ok',
        verified: 'status-ok',
        published: 'status-ok',
        pending: 'status-warn',
        rejected: 'status-bad',
        draft: 'status-neutral',
      };
      const labelMap = {
        confirmed: 'مؤكد',
        verified: 'موثّق',
        published: 'منشور',
        pending: 'بانتظار المراجعة',
        rejected: 'مرفوض',
        draft: 'مسودة',
      };
      const cls = clsMap[status] || 'status-neutral';
      const label = customLabel || labelMap[status] || status;
      return `<span class="status-badge ${cls}"><span class="status-dot" aria-hidden="true"></span><span>${label}</span></span>`;
    },
    toast(msg) {
      document.querySelectorAll('.adm-toast').forEach(el => el.remove());
      const t = document.createElement('div');
      t.className = 'adm-toast fixed bottom-6 start-6 z-[60] bg-sage-900 text-cream border border-white/15 px-4 py-3 rounded-xl shadow-lift text-sm flex items-center gap-2.5';
      t.setAttribute('role', 'status');
      t.innerHTML = `<span class="text-sage-300">${svgIcon('check', 16)}</span><span>${msg}</span>`;
      document.body.appendChild(t);
      setTimeout(() => t.remove(), 2800);
    },
    modal(html, opts = {}) {
      const prevFocus = document.activeElement;
      const w = document.createElement('div');
      w.className = 'fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-deep/55 backdrop-blur-[2px] p-4 sm:p-6';
      w.innerHTML = `
        <div class="adm-panel shadow-lift w-full ${opts.wide ? 'max-w-2xl' : 'max-w-lg'} my-6 sm:my-10 p-6 sm:p-7 relative" role="dialog" aria-modal="true">
          <button type="button" data-close aria-label="إغلاق النافذة" class="absolute top-5 end-5 w-9 h-9 rounded-lg flex items-center justify-center text-slate-mute hover:text-slate-deep hover:bg-cream-2 transition-colors cursor-pointer">
            ${svgIcon('close', 18)}
          </button>
          ${html}
        </div>`;
      const close = () => {
        w.remove();
        document.removeEventListener('keydown', onKey);
        if (prevFocus && prevFocus.focus) prevFocus.focus();
      };
      const onKey = e => { if (e.key === 'Escape') close(); };
      document.addEventListener('keydown', onKey);
      w.addEventListener('click', e => { if (e.target === w) close(); });
      w.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
      document.body.appendChild(w);
      const f = w.querySelector('input:not([type="hidden"]),textarea,select,button:not([data-close])');
      if (f) f.focus();
      return { el: w, close };
    },
    receipt(o) {
      const u = M.user(o.userId);
      const refNum = String(o.id).replace(/\D/g, '') + '7731' + o.userId + '08';
      return `
      <div class="rounded-xl border border-sand-dark bg-cream-3 p-5 text-sm">
        <div class="flex items-center justify-between gap-3 pb-3.5 mb-3.5 border-b border-sand">
          <span class="font-display font-bold text-sage-800 flex items-center gap-2">
            <span class="text-sage-600">${svgIcon('file', 17)}</span>
            <span>${o.method === 'ccp' ? 'وصل تحويل CCP' : 'وصل تحويل بريدي موب'}</span>
          </span>
          <span class="num text-xs text-slate-mute">${o.date}</span>
        </div>
        <dl class="grid grid-cols-2 gap-x-4 gap-y-2.5">
          <div><dt class="text-xs text-slate-mute">المرسل</dt><dd class="font-medium text-slate-deep mt-0.5">${u.name}</dd></div>
          <div><dt class="text-xs text-slate-mute">المستفيد</dt><dd class="font-medium text-slate-deep mt-0.5">مركز محك</dd></div>
          <div><dt class="text-xs text-slate-mute">المبلغ المحوّل</dt><dd class="font-display font-bold text-sage-700 num mt-0.5">${M.fmt(o.total)}</dd></div>
          <div><dt class="text-xs text-slate-mute">رقم العملية</dt><dd class="num text-slate-ink mt-0.5">${refNum}</dd></div>
        </dl>
        <p class="mt-3.5 pt-3 border-t border-sand text-xs text-slate-mute">معاينة تجريبية لوصل التحويل المرفوع من طرف المختص.</p>
      </div>`;
    },
    confirmOrder(id, st, after) {
      this.setOrder(id, st);
      this.toast(st === 'confirmed' ? 'تم تأكيد الطلب ' + id + ' وفُتح التحميل للمشتري' : 'تم رفض الطلب ' + id);
      if (after) after();
    },
    syncBadges() {
      const pendOrders = this.orders().filter(o => o.status === 'pending').length;
      const pendUsers = this.users().filter(u => u.status === 'pending').length;
      document.querySelectorAll('[data-badge="orders"]').forEach(el => {
        el.textContent = pendOrders;
        el.classList.toggle('hidden', pendOrders === 0);
      });
      document.querySelectorAll('[data-badge="payments"]').forEach(el => {
        el.textContent = pendOrders;
        el.classList.toggle('hidden', pendOrders === 0);
      });
      document.querySelectorAll('[data-badge="users"]').forEach(el => {
        el.textContent = pendUsers;
        el.classList.toggle('hidden', pendUsers === 0);
      });
    },
  };

  const navGroups = [
    {
      label: 'العمليات اليومية',
      items: [
        ['index.html', 'نظرة عامة', 'overview', null],
        ['orders.html', 'الطلبات', 'orders', 'orders'],
        ['payments.html', 'المدفوعات', 'payments', 'payments'],
        ['users.html', 'المختصون', 'users', 'users'],
      ],
    },
    {
      label: 'الكتالوج والتحليل',
      items: [
        ['scales.html', 'المقاييس', 'scales', null],
        ['stats.html', 'الإحصائيات', 'stats', null],
      ],
    },
  ];

  function renderNavHtml(active) {
    return navGroups.map(g => `
      <div class="mb-5">
        <p class="px-3 mb-2 text-[11px] font-semibold text-sage-300/80">${g.label}</p>
        <div class="space-y-1">
          ${g.items.map(([h, t, ico, badgeKey]) => `
            <a href="${h}" class="adm-nav-link" ${active === h ? 'aria-current="page"' : ''}>
              ${svgIcon(ico, 18)}
              <span>${t}</span>
              ${badgeKey ? `<span data-badge="${badgeKey}" class="ms-auto bg-brass text-white text-[11px] font-semibold rounded-full min-w-[1.35rem] h-[1.35rem] px-1.5 inline-flex items-center justify-center num hidden">0</span>` : ''}
            </a>`).join('')}
        </div>
      </div>`).join('');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const page = document.getElementById('page');
    if (!page) return;
    document.body.classList.add('admin-body');

    const active = page.dataset.active;
    const title = page.dataset.title || 'لوحة التحكم';
    const subtitle = page.dataset.subtitle || '';

    const root = document.createElement('div');
    root.className = 'min-h-screen lg:flex';
    root.innerHTML = `
      <a href="#adm-main" class="skip-link">تخطّ إلى المحتوى الرئيسي</a>

      <!-- Desktop Sidebar -->
      <aside class="adm-sidebar hidden lg:flex lg:flex-col lg:w-[var(--adm-sidebar-w)] lg:sticky lg:top-0 lg:h-screen shrink-0 border-e border-sage-800">
        <div class="adm-sidebar-pattern" aria-hidden="true"></div>
        <div class="px-5 pt-6 pb-5 border-b border-white/10">
          <a href="index.html" class="flex items-center gap-3">
            <span class="w-9 h-9 rounded-lg bg-cream/95 flex items-center justify-center shrink-0">
              <img src="../assets/app-icon.png" alt="" class="w-6 h-6 object-contain">
            </span>
            <span>
              <span class="block font-display text-xl font-bold text-cream leading-none">محك</span>
              <span class="block text-[11px] text-sage-300 mt-1">إدارة المركز القياسي</span>
            </span>
          </a>
        </div>

        <nav class="px-3 py-5 flex-1 overflow-y-auto" aria-label="التنقل الرئيسي للوحة التحكم">
          ${renderNavHtml(active)}
        </nav>

        <div class="p-4 border-t border-white/10 space-y-2 text-xs">
          <a href="../index.html" class="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sage-200 hover:text-white hover:bg-white/10 transition-colors">
            ${svgIcon('external', 15)}
            <span>عرض الموقع العام</span>
          </a>
          <button type="button" id="adm-reset" class="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sage-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer">
            ${svgIcon('reset', 15)}
            <span>إعادة ضبط بيانات التجربة</span>
          </button>
        </div>
      </aside>

      <!-- Mobile Drawer Backdrop + Sheet -->
      <div id="adm-drawer-wrap" class="fixed inset-0 z-50 hidden lg:hidden">
        <div id="adm-drawer-bg" class="absolute inset-0 bg-slate-deep/55 backdrop-blur-[2px]"></div>
        <aside class="adm-sidebar relative w-72 max-w-[85vw] h-full flex flex-col shadow-lift">
          <div class="adm-sidebar-pattern" aria-hidden="true"></div>
          <div class="px-5 h-16 flex items-center justify-between border-b border-white/10">
            <a href="index.html" class="font-display text-xl font-bold text-cream">محك <span class="text-xs font-body font-normal text-sage-300 ms-1">الإدارة</span></a>
            <button type="button" id="adm-drawer-close" class="w-10 h-10 rounded-lg flex items-center justify-center text-sage-200 hover:bg-white/10" aria-label="إغلاق القائمة">
              ${svgIcon('close', 20)}
            </button>
          </div>
          <nav class="px-3 py-5 flex-1 overflow-y-auto" aria-label="التنقل على الهاتف">
            ${renderNavHtml(active)}
          </nav>
          <div class="p-4 border-t border-white/10 space-y-2 text-xs">
            <a href="../index.html" class="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sage-200 hover:text-white hover:bg-white/10">${svgIcon('external', 15)}<span>عرض الموقع العام</span></a>
            <button type="button" id="adm-reset-mob" class="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sage-300 hover:text-white hover:bg-white/10">${svgIcon('reset', 15)}<span>إعادة ضبط التجربة</span></button>
          </div>
        </aside>
      </div>

      <!-- Main Column -->
      <div class="flex-1 min-w-0 flex flex-col">
        <header class="h-16 px-4 sm:px-6 lg:px-8 flex items-center gap-3 border-b border-sand bg-cream/95 backdrop-blur-md sticky top-0 z-30">
          <button type="button" id="adm-menu-btn" class="lg:hidden btn btn-ghost !min-h-[40px] !px-2.5" aria-expanded="false" aria-controls="adm-drawer-wrap" aria-label="فتح قائمة الإدارة">
            ${svgIcon('menu', 20)}
          </button>
          <div class="min-w-0">
            <h1 class="font-display text-xl font-bold text-slate-deep leading-tight truncate">${title}</h1>
            ${subtitle ? `<p class="text-xs text-slate-mute hidden sm:block truncate">${subtitle}</p>` : ''}
          </div>
          <div class="ms-auto flex items-center gap-3">
            <span class="hidden md:inline-flex items-center gap-1.5 text-xs text-slate-mute bg-cream-2 border border-sand rounded-full px-3 py-1">
              <span class="w-1.5 h-1.5 rounded-full bg-sage-600" aria-hidden="true"></span>
              <span>ديسمبر 2026</span>
            </span>
            <div class="flex items-center gap-2.5 ps-2 border-s border-sand">
              <div class="text-end hidden sm:block">
                <p class="text-xs font-semibold text-slate-deep leading-tight">مدير المركز</p>
                <p class="text-[11px] text-slate-mute">إشراف كامل</p>
              </div>
              <span class="w-9 h-9 rounded-full bg-sage-900 text-cream grid place-items-center font-display font-bold text-sm" aria-hidden="true">م</span>
            </div>
          </div>
        </header>

        <main class="p-4 sm:p-6 lg:p-8 flex-1 w-full max-w-[82rem] mx-auto" id="adm-main"></main>

        <footer class="px-4 sm:px-6 lg:px-8 py-4 border-t border-sand text-xs text-slate-mute flex flex-wrap items-center justify-between gap-2 max-w-[82rem] w-full mx-auto">
          <span>لوحة إدارة مركز محك للمقاييس النفسية</span>
          <span>بيانات تجريبية محفوظة محليًا في المتصفح</span>
        </footer>
      </div>`;

    document.body.prepend(root);
    const main = root.querySelector('#adm-main');
    page.hidden = false;
    main.appendChild(page);

    // Wire reset & mobile drawer
    root.querySelector('#adm-reset')?.addEventListener('click', () => Admin.reset());
    root.querySelector('#adm-reset-mob')?.addEventListener('click', () => Admin.reset());

    const drawer = root.querySelector('#adm-drawer-wrap');
    const menuBtn = root.querySelector('#adm-menu-btn');
    const toggleDrawer = (open) => {
      drawer.classList.toggle('hidden', !open);
      menuBtn.setAttribute('aria-expanded', String(open));
    };
    menuBtn?.addEventListener('click', () => toggleDrawer(true));
    root.querySelector('#adm-drawer-close')?.addEventListener('click', () => toggleDrawer(false));
    root.querySelector('#adm-drawer-bg')?.addEventListener('click', () => toggleDrawer(false));

    Admin.syncBadges();
  });
})();
