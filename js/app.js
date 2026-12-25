(() => {
  'use strict';

  const STORAGE_KEY = 'color-scheme';
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const root = document.documentElement;
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const themeBtn = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-toggle-label');

  function getSystemScheme() {
    return darkQuery.matches ? 'dark' : 'light';
  }

  function getStoredScheme() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }

  function applyScheme(stored) {
    const system = getSystemScheme();
    const rendered = stored ?? system;

    if (metaScheme) {
      metaScheme.content = stored ?? 'light dark';
    }
    if (stored) {
      root.setAttribute('data-theme', stored);
    } else {
      root.removeAttribute('data-theme');
    }

    if (themeBtn && themeLabel) {
      const next = rendered === 'dark' ? 'light' : 'dark';
      const label = next === 'light' ? 'Switch to light theme' : 'Switch to dark theme';
      themeBtn.setAttribute('aria-label', label);
      themeLabel.textContent = rendered === 'dark' ? 'Light' : 'Dark';
    }
  }

  applyScheme(getStoredScheme());

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const stored = getStoredScheme();
      const system = getSystemScheme();
      const rendered = stored ?? system;
      const target = rendered === 'dark' ? 'light' : 'dark';

      try {
        if (target === system) {
          localStorage.removeItem(STORAGE_KEY);
          applyScheme(null);
        } else {
          localStorage.setItem(STORAGE_KEY, target);
          applyScheme(target);
        }
      } catch {
        applyScheme(target === system ? null : target);
      }
    });
  }

  darkQuery.addEventListener('change', () => {
    applyScheme(getStoredScheme());
  });

  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      applyScheme(getStoredScheme());
    }
  });

  /* Responsive popover navigation (follows Modern Web Guidance navbar spec) */
  const header = document.querySelector('.site-header');
  const inner = document.querySelector('.header-inner');
  const menu = document.getElementById('site-menu');
  const menuBtn = document.querySelector('.menu-button');

  if (header && inner && menu && menuBtn) {
    let lastWidth = header.clientWidth;

    const updateNavLayout = (force = false) => {
      const currentWidth = header.clientWidth;
      const wasWide = header.classList.contains('is-wide');
      if (!force && !wasWide && currentWidth <= lastWidth) {
        lastWidth = currentWidth;
        return;
      }
      lastWidth = currentWidth;

      const wasOpen = !wasWide && menu.matches(':popover-open');
      header.classList.add('is-measuring', 'is-wide');
      const fits = inner.scrollWidth <= inner.clientWidth + 1;

      if (fits) {
        menu.removeAttribute('popover');
      } else {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        if (wasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover();
          } catch {
            // Ignore if browser disallows reopening during layout transition
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => updateNavLayout(false));
      ro.observe(header);
      ro.observe(menu);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => updateNavLayout(true));
    }
    updateNavLayout(true);

    menu.addEventListener('click', (event) => {
      if (event.target instanceof HTMLAnchorElement && !header.classList.contains('is-wide')) {
        if (typeof menu.hidePopover === 'function' && menu.matches(':popover-open')) {
          menu.hidePopover();
        }
      }
    });
  }

  /* Project catalog category filter + live search */
  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const searchInput = document.getElementById('project-search');
  const rows = Array.from(document.querySelectorAll('#catalog-body tr'));
  const countEl = document.getElementById('catalog-count');
  const emptyEl = document.getElementById('catalog-empty');
  const resetBtn = document.getElementById('catalog-reset');

  let activeCategory = 'all';
  let announceTimer = null;

  function applyCatalogFilter(immediateAnnounce = false) {
    const query = (searchInput?.value ?? '').trim().toLowerCase();
    let visible = 0;

    for (const row of rows) {
      const rowCategory = row.dataset.category || '';
      const rowText = row.textContent.toLowerCase();
      const matchesCategory = activeCategory === 'all' || rowCategory === activeCategory;
      const matchesSearch = !query || rowText.includes(query);
      const show = matchesCategory && matchesSearch;
      row.hidden = !show;
      if (show) visible += 1;
    }

    if (emptyEl) {
      emptyEl.hidden = visible > 0;
    }

    const updateAnnouncement = () => {
      if (countEl) {
        countEl.textContent = `Showing ${visible} of ${rows.length} projects`;
      }
    };

    if (announceTimer) clearTimeout(announceTimer);
    if (immediateAnnounce) {
      updateAnnouncement();
    } else {
      announceTimer = setTimeout(updateAnnouncement, 250);
    }
  }

  for (const btn of filterButtons) {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filter || 'all';
      for (const other of filterButtons) {
        other.setAttribute('aria-pressed', String(other === btn));
      }
      applyCatalogFilter(true);
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => applyCatalogFilter(false));
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      activeCategory = 'all';
      if (searchInput) searchInput.value = '';
      for (const btn of filterButtons) {
        btn.setAttribute('aria-pressed', String(btn.dataset.filter === 'all'));
      }
      applyCatalogFilter(true);
    });
  }

  /* Native <dialog> modal controllers + Safari closedby="any" fallback */
  for (const trigger of document.querySelectorAll('[data-dialog]')) {
    trigger.addEventListener('click', () => {
      const targetId = trigger.getAttribute('data-dialog');
      const dialog = targetId ? document.getElementById(targetId) : null;
      if (dialog && typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    });
  }

  for (const closeBtn of document.querySelectorAll('[data-close-dialog]')) {
    closeBtn.addEventListener('click', () => {
      closeBtn.closest('dialog')?.close('close');
    });
  }

  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
    });
  }

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutsideCard = (event, dialog) => {
      const card = dialog.querySelector('article') || dialog;
      const rect = card.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (event) => {
        pressedOutside = isOutsideCard(event, dialog);
      });
      dialog.addEventListener('pointerup', (event) => {
        if (pressedOutside && isOutsideCard(event, dialog)) {
          dialog.close('backdrop');
        }
      });
    }
  }

  /* Copy email button */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');
  const EMAIL = 'teamnavishka@gmail.com';
  let copyTimer = null;

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      let copied = false;
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(EMAIL);
          copied = true;
        } catch {
          copied = false;
        }
      }
      if (!copied) {
        const tmp = document.createElement('textarea');
        tmp.value = EMAIL;
        tmp.setAttribute('readonly', '');
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        try {
          copied = document.execCommand('copy');
        } catch {
          copied = false;
        }
        tmp.remove();
      }

      if (copyStatus) {
        copyStatus.textContent = copied
          ? 'Copied teamnavishka@gmail.com to clipboard.'
          : 'Email address: teamnavishka@gmail.com';
      }
      const original = copyBtn.textContent;
      copyBtn.textContent = copied ? 'Copied!' : EMAIL;
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyBtn.textContent = original;
      }, 2200);
    });
  }
})();
