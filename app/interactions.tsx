'use client';

import { useEffect } from 'react';

export default function Interactions() {
  useEffect(() => {
    const menu = document.getElementById('mobileMenu');
    const menuButton = document.getElementById('menuButton');
    const filterDrawer = document.getElementById('filterDrawer');
    const filterOpen = document.getElementById('filterOpen');
    if (!menu || !menuButton || !filterDrawer || !filterOpen) return;

    const controller = new AbortController();
    const { signal } = controller;
    const listen = (target: EventTarget, type: string, handler: EventListener) =>
      target.addEventListener(type, handler, { signal });

    const toggleOverlay = (
      overlay: HTMLElement,
      open: boolean,
      trigger?: HTMLElement | null,
      panelSelector?: string,
      closedTransform = '',
    ) => {
      overlay.classList.toggle('pointer-events-none', !open);
      overlay.setAttribute('aria-hidden', String(!open));
      trigger?.setAttribute('aria-expanded', String(open));
      overlay.style.opacity = open ? '1' : '0';
      const panel = panelSelector ? overlay.querySelector<HTMLElement>(panelSelector) : null;
      if (panel) panel.style.transform = open ? 'translate(0, 0)' : closedTransform;
    };
    const closeMenu = () => toggleOverlay(menu, false, menuButton, '[data-menu-panel]', 'translateX(100%)');
    const closeFilters = () => toggleOverlay(filterDrawer, false, filterOpen, '[data-filter-panel]', 'translateY(100%)');
    const onEscape = (event: Event) => {
      if ((event as KeyboardEvent).key === 'Escape') { closeMenu(); closeFilters(); }
    };

    listen(menuButton, 'click', () => toggleOverlay(menu, true, menuButton, '[data-menu-panel]', 'translateX(100%)'));
    listen(filterOpen, 'click', () => toggleOverlay(filterDrawer, true, filterOpen, '[data-filter-panel]', 'translateY(100%)'));
    const menuClose = menu.querySelector('[data-close-menu]');
    const menuBackdrop = menu.querySelector('[data-menu-backdrop]');
    const filterClose = filterDrawer.querySelector('[data-close-filters]');
    const filterBackdrop = filterDrawer.querySelector('[data-filter-backdrop]');
    const applyFilters = filterDrawer.querySelector('[data-apply-filters]');
    const resetFilters = filterDrawer.querySelector('[data-reset-filters]');
    if (menuClose) listen(menuClose, 'click', closeMenu);
    if (menuBackdrop) listen(menuBackdrop, 'click', closeMenu);
    menu.querySelectorAll('[data-mobile-link]').forEach((link) => listen(link, 'click', closeMenu));
    if (filterClose) listen(filterClose, 'click', closeFilters);
    if (filterBackdrop) listen(filterBackdrop, 'click', closeFilters);
    if (applyFilters) listen(applyFilters, 'click', closeFilters);
    if (resetFilters) listen(resetFilters, 'click', () => filterDrawer.querySelectorAll('select').forEach((select) => { select.selectedIndex = 0; }));
    listen(document, 'keydown', onEscape);

    const searchForm = document.getElementById('searchForm');
    if (searchForm) listen(searchForm, 'submit', (event) => {
      event.preventDefault();
      window.alert('A keresési találatok itt jelennének meg.');
    });

    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) listen(newsletterForm, 'submit', (event) => {
      event.preventDefault();
      const message = document.createElement('p');
      message.className = 'font-bold';
      message.setAttribute('role', 'status');
      message.textContent = 'Köszönjük, sikeresen feliratkoztál!';
      newsletterForm.replaceChildren(message);
    });

    document.querySelectorAll<HTMLButtonElement>('[aria-label$="kedvencekhez adása"]').forEach((button) => {
      button.setAttribute('aria-pressed', 'false');
      listen(button, 'click', (event) => {
        const target = event.currentTarget as HTMLButtonElement;
        const active = target.getAttribute('aria-pressed') === 'true';
        target.setAttribute('aria-pressed', String(!active));
        target.textContent = active ? '♡' : '♥';
        target.classList.toggle('text-pale-kings-blue', !active);
      });
    });

    return () => controller.abort();
  }, []);

  return null;
}
