const pageContent = `
<a class="focus-ring absolute left-4 top-4 z-[70] -translate-y-20 rounded-md bg-light-yellow px-4 py-2 font-bold text-white transition focus:translate-y-0"
   href="#tartalom">Ugrás a tartalomra</a>

<!-- Header navigáció -->
<header class="sticky top-0 z-40 border-b border-ink/10 bg-mist/90 backdrop-blur-md">
    <div class="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top"
           class="focus-ring flex items-center gap-2 rounded-md font-display text-xl font-extrabold tracking-tight"
           aria-label="MotorMarkt kezdőlap">
          <span class="grid h-9 w-9 place-items-center rounded-md bg-navy text-white" aria-hidden="true">
            <svg viewBox="0 0 24 24" class="h-5 w-5 fill-none stroke-current stroke-[2.5]"><path
                    d="M3 14.5 5.5 9h13L21 14.5M5 14h14v4.5a1 1 0 0 1-1 1h-1.5v-2h-9v2H6a1 1 0 0 1-1-1zM7.5 14.5h.01M16.5 14.5h.01"
                    stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span><span class="text-navy">MotorMarkt</span>
        </a>

        <nav class="hidden items-center gap-7 text-sm font-semibold lg:flex" aria-label="Fő navigáció">
            <a class="focus-ring rounded-md text-ink/70 transition hover:text-navy" href="#hirdetesek">Járművek</a>
            <a class="focus-ring rounded-md text-ink/70 transition hover:text-navy" href="#markak">Márkák</a>
            <a class="focus-ring rounded-md text-ink/70 transition hover:text-navy" href="#miert">Miért mi?</a>
            <a class="focus-ring rounded-md text-ink/70 transition hover:text-navy" href="#kapcsolat">Kapcsolat</a>
        </nav>

        <div class="hidden items-center gap-3 sm:flex">
            <button class="focus-ring rounded-md px-3 py-2 text-sm font-semibold text-ink transition hover:bg-ink/5"
                    type="button">Belépés
            </button>
            <button class="focus-ring rounded-md bg-ink px-4 py-2 text-sm font-bold text-white transition hover:bg-navy"
                    type="button">Fiók létrehozása
            </button>
        </div>
        <button id="menuButton"
                class="focus-ring grid h-11 w-11 place-items-center rounded-md border border-ink/15 lg:hidden"
                type="button" aria-expanded="false" aria-controls="mobileMenu" aria-label="Menü megnyitása">
            <svg viewBox="0 0 24 24" class="h-6 w-6 fill-none stroke-current stroke-2" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/>
            </svg>
        </button>
    </div>
</header>

<!-- Mobilos navigáció -->
<div id="mobileMenu" class="pointer-events-none fixed inset-0 z-50 opacity-0 lg:none" aria-hidden="true">
    <div data-menu-backdrop class="absolute inset-0 bg-ink/40"></div>
    <aside data-menu-panel
           class="absolute right-0 top-0 flex h-full w-[min(22rem,88vw)] translate-x-full flex-col bg-mist p-6 shadow-lift">
        <div class="flex items-center justify-between">
            <span class="font-display text-xl font-extrabold">Menü</span>
            <button data-close-menu class="focus-ring grid h-10 w-10 place-items-center rounded-md border border-ink/15"
                    type="button" aria-label="Menü bezárása">
                <svg viewBox="0 0 24 24" class="h-6 w-6 fill-none stroke-current stroke-2">
                    <path d="m6 6 12 12M18 6 6 18" stroke-linecap="round"/>
                </svg>
            </button>
        </div>
        <nav class="mt-10 flex flex-col gap-2 text-lg font-bold" aria-label="Mobil navigáció">
            <a data-mobile-link class="focus-ring rounded-md px-4 py-3 hover:bg-white" href="#hirdetesek">Járművek</a>
            <a data-mobile-link class="focus-ring rounded-md px-4 py-3 hover:bg-white" href="#markak">Márkák</a>
            <a data-mobile-link class="focus-ring rounded-md px-4 py-3 hover:bg-white" href="#miert">Miért mi?</a>
            <a data-mobile-link class="focus-ring rounded-md px-4 py-3 hover:bg-white" href="#kapcsolat">Kapcsolat</a>
        </nav>
        <div class="mt-auto grid gap-3">
            <button class="focus-ring rounded-md border border-ink/15 px-4 py-3 font-bold">Belépés</button>
            <button class="focus-ring rounded-md bg-navy px-4 py-3 font-bold text-white">Fiók létrehozása</button>
        </div>
    </aside>
</div>

<main id="tartalom">
    <section id="top"
             class="hero-noise relative isolate overflow-hidden bg-ink pb-14 pt-12 text-white sm:pb-20 sm:pt-18">
        <div class="hero-glow pointer-events-none absolute inset-0 -z-10" aria-hidden="true"></div>
        <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="hero-copy max-w-3xl">
                <p class="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold tracking-wide text-sand">
                    <span class="h-2 w-2 rounded-full bg-light-yellow"></span> 2 300+ ellenőrzött jármű
                </p>
                <h1 class="font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                    Ne csak autót keress.<br/><span class="text-sand">Találj magadra valót.</span></h1>
                <p class="mt-5 max-w-xl text-base leading-7 text-white/70 sm:text-lg">Átlátható műszaki adatok, valós
                    fotók és egyszerű tesztvezetés-foglalás egy helyen.</p>
            </div>

            <form id="searchForm" class="hero-search mt-9 rounded-md bg-white p-4 text-ink shadow-lift sm:p-5"
                  aria-label="Autókereső">
                <div class="mb-4 flex items-center justify-between gap-3">
                    <p class="font-display text-lg font-bold">Találd meg a következő autódat</p>
                    <button id="filterOpen" type="button"
                            class="focus-ring inline-flex items-center gap-2 rounded-md bg-mist px-3 py-2 text-sm font-bold transition hover:bg-sand md:hidden"
                            aria-controls="filterDrawer" aria-expanded="false">
                        <svg viewBox="0 0 24 24" class="h-4 w-4 fill-none stroke-current stroke-2">
                            <path d="M4 6h16M7 12h10M10 18h4" stroke-linecap="round"/>
                        </svg>
                        Szűrők
                    </button>
                </div>
                <div class="grid gap-3 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr_.8fr_.9fr_auto]">
                    <label class="block"><span class="sr-only">Márka vagy modell</span><span class="relative block"><svg
                            viewBox="0 0 24 24"
                            class="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 fill-none stroke-ink/45 stroke-2"><circle
                            cx="11" cy="11" r="6"/><path d="m16 16 4 4" stroke-linecap="round"/></svg><input
                            class="focus-ring w-full rounded-md border border-ink/15 bg-mist px-10 py-3.5 text-sm placeholder:text-ink/45"
                            type="search" placeholder="Márka vagy modell"/></span></label>
                    <label class="block"><span class="sr-only">Árkategória</span><select
                            class="focus-ring w-full appearance-none rounded-md border border-ink/15 bg-mist px-3 py-3.5 text-sm">
                        <option>Teljes árkategória</option>
                        <option>3 000 000 Ft alatt</option>
                        <option>3–6 millió Ft</option>
                        <option>6–10 millió Ft</option>
                        <option>10 millió Ft felett</option>
                    </select></label>
                    <label class="block"><span class="sr-only">Évjárat</span><select
                            class="focus-ring w-full appearance-none rounded-md border border-ink/15 bg-mist px-3 py-3.5 text-sm">
                        <option>Évjárat</option>
                        <option>2022–2026</option>
                        <option>2018–2021</option>
                        <option>2014–2017</option>
                        <option>2013 vagy régebbi</option>
                    </select></label>
                    <label class="block"><span class="sr-only">Üzemanyag</span><select
                            class="focus-ring w-full appearance-none rounded-md border border-ink/15 bg-mist px-3 py-3.5 text-sm">
                        <option>Üzemanyag</option>
                        <option>Benzin</option>
                        <option>Dízel</option>
                        <option>Hibrid</option>
                        <option>Elektromos</option>
                    </select></label>
                    <button class="focus-ring rounded-md bg-navy px-6 py-3.5 text-sm font-extrabold text-white transition md:col-span-2 lg:col-span-1 hover:bg-darker-navy"
                            type="submit">Keresés <span aria-hidden="true">→</span></button>
                </div>
                <div class="mt-4 hidden items-center gap-5 border-t border-ink/10 pt-4 text-sm font-semibold text-ink/65 md:flex">
                    <span>További szűrők:</span>
                    <button class="focus-ring rounded hover:text-navy" type="button">Váltó</button>
                    <button class="focus-ring rounded hover:text-navy" type="button">Futásteljesítmény</button>
                    <button class="focus-ring rounded hover:text-navy" type="button">Karosszéria</button>
                </div>
            </form>
        </div>
    </section>

    <!-- Featured listings -->
    <section id="hirdetesek" class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div class="section-head flex flex-wrap items-end justify-between gap-4">
            <div><p class="text-sm font-bold uppercase tracking-[.18em] text-navy">Friss kínálat</p>
                <h2 class="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Kiemelt hirdetések</h2>
            </div>
            <a href="#"
               class="focus-ring font-bold inline-flex items-center gap-2 rounded-md text-lg font-extrabold text-navy transition hover:text-darker-navy">Összes
                jármű <span aria-hidden="true">→</span></a>
        </div>

        <div class="listing-grid mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <article
                    class="listing-card group overflow-hidden rounded-md bg-white shadow-card transition-shadow hover:shadow-lift">
                <div class="relative aspect-[16/10] overflow-hidden"><img
                        class="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy"
                        src="https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80"
                        alt="Mercedes-AMG GT"/><span
                        class="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold">Ellenőrzött</span>
                    <button class="focus-ring absolute right-3 top-3 grid h-9 w-9 place-items-center text-white rounded-full bg-ink/65 backdrop-blur transition hover:bg-light-yellow"
                            aria-label="Mercedes-AMG GT kedvencekhez adása" type="button">♡
                    </button>
                </div>
                <div class="p-5"><p class="text-xs font-bold uppercase tracking-wider text-navy">Sportautó · DCT
                    Automata</p>
                    <h3 class="mt-2 font-display text-lg font-extrabold">Mercedes-AMG GT</h3>
                    <p class="mt-2 text-2xl font-extrabold">29 990 000 <span class="text-base">Ft</span></p>
                    <dl class="mt-4 grid grid-cols-3 border-t border-ink/10 pt-4 text-xs text-ink/60">
                        <div>
                            <dt class="sr-only">Évjárat</dt>
                            <dd>2024</dd>
                        </div>
                        <div>
                            <dt class="sr-only">Kilométer</dt>
                            <dd>28 240 km</dd>
                        </div>
                        <div>
                            <dt class="sr-only">Üzemanyag</dt>
                            <dd>Benzin</dd>
                        </div>
                    </dl>
                    <p class="mt-4 text-xs font-medium text-ink/50">📍 Budapest XI.</p></div>
            </article>
            <article
                    class="listing-card group overflow-hidden rounded-md bg-white shadow-card transition-shadow hover:shadow-lift">
                <div class="relative aspect-[16/10] overflow-hidden"><img
                        class="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy"
                        src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=900&q=80"
                        alt="Fehér BMW 3-as sorozat"/><span
                        class="absolute left-3 top-3 rounded-full bg-sand px-2.5 py-1 text-xs font-bold">Új ajánlat</span>
                    <button class="focus-ring absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ink/65 text-white backdrop-blur transition hover:bg-light-yellow"
                            aria-label="BMW 320d kedvencekhez adása" type="button">♡
                    </button>
                </div>
                <div class="p-5"><p class="text-xs font-bold uppercase tracking-wider text-navy">Sedan · Elektromos</p>
                    <h3 class="mt-2 font-display text-lg font-extrabold">Tesla Roadster</h3>
                    <p class="mt-2 text-2xl font-extrabold">44 990 000 <span class="text-base">Ft</span></p>
                    <dl class="mt-4 grid grid-cols-3 border-t border-ink/10 pt-4 text-xs text-ink/60">
                        <div>
                            <dt class="sr-only">Évjárat</dt>
                            <dd>2021</dd>
                        </div>
                        <div>
                            <dt class="sr-only">Kilométer</dt>
                            <dd>0 km</dd>
                        </div>
                        <div>
                            <dt class="sr-only">Üzemanyag</dt>
                            <dd>Elektromos</dd>
                        </div>
                    </dl>
                    <p class="mt-4 text-xs font-medium text-ink/50">📍 Győr</p></div>
            </article>
            <article
                    class="listing-card group overflow-hidden rounded-md bg-white shadow-card transition-shadow hover:shadow-lift">
                <div class="relative aspect-[16/10] overflow-hidden"><img
                        class="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy"
                        src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80"
                        alt="Kék Tesla Model 3"/><span
                        class="absolute left-3 top-3 rounded-full bg-navy px-2.5 py-1 text-xs font-bold text-white">V8 Benzin</span>
                    <button class="focus-ring absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ink/65 text-white backdrop-blur transition hover:bg-light-yellow"
                            aria-label="Tesla Model 3 kedvencekhez adása" type="button">♡
                    </button>
                </div>
                <div class="p-5"><p class="text-xs font-bold uppercase tracking-wider text-navy">Muscle · Automata</p>
                    <h3 class="mt-2 font-display text-lg font-extrabold">Chevrolet Camaro</h3>
                    <p class="mt-2 text-2xl font-extrabold">12 790 000 <span class="text-base">Ft</span></p>
                    <dl class="mt-4 grid grid-cols-3 border-t border-ink/10 pt-4 text-xs text-ink/60">
                        <div>
                            <dt class="sr-only">Évjárat</dt>
                            <dd>2021</dd>
                        </div>
                        <div>
                            <dt class="sr-only">Kilométer</dt>
                            <dd>42 500 km</dd>
                        </div>
                        <div>
                            <dt class="sr-only">Üzemanyag</dt>
                            <dd>Benzin</dd>
                        </div>
                    </dl>
                    <p class="mt-4 text-xs font-medium text-ink/50">📍 Debrecen</p></div>
            </article>
            <article
                    class="listing-card group overflow-hidden rounded-md bg-white shadow-card transition-shadow hover:shadow-lift">
                <div class="relative aspect-[16/10] overflow-hidden"><img
                        class="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy"
                        src="https://media.whichcar.com.au/uploads/2022/04/9ea206ed-EDewar_220212_COTY_6070-scaled.jpg"
                        alt="Ezüst Mercedes-Benz C-osztály"/><span
                        class="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold">Garanciával</span>
                    <button class="focus-ring absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ink/65 text-white backdrop-blur transition hover:bg-light-yellow"
                            aria-label="Mercedes-Benz C 200 kedvencekhez adása" type="button">♡
                    </button>
                </div>
                <div class="p-5"><p class="text-xs font-bold uppercase tracking-wider text-navy">Kombi · Automata</p>
                    <h3 class="mt-2 font-display text-lg font-extrabold">Mercedes-Benz C 200</h3>
                    <p class="mt-2 text-2xl font-extrabold">8 500 000 Ft <span class="text-base">Ft</span></p>
                    <dl class="mt-4 grid grid-cols-3 border-t border-ink/10 pt-4 text-xs text-ink/60">
                        <div>
                            <dt class="sr-only">Évjárat</dt>
                            <dd>2022</dd>
                        </div>
                        <div>
                            <dt class="sr-only">Kilométer</dt>
                            <dd>79 110 km</dd>
                        </div>
                        <div>
                            <dt class="sr-only">Üzemanyag</dt>
                            <dd>Benzin</dd>
                        </div>
                    </dl>
                    <p class="mt-4 text-xs font-medium text-ink/50">📍 Szeged</p></div>
            </article>
        </div>
    </section>

    <!-- Brand and category browsing -->
    <section id="markak" class="border-y border-ink/10 bg-white py-16 sm:py-22">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="section-head max-w-2xl"><p
                    class="text-sm font-bold uppercase tracking-[.18em] text-light-yellow">Gyors
                indítás</p>
                <h2 class="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Kezdd azzal, ami közel
                    áll hozzád</h2></div>
            <div class="mt-8 grid gap-4 md:grid-cols-2">
                <div class="rounded-md bg-sand p-6 sm:p-8"><h3 class="font-display text-xl font-extrabold">Népszerű
                    márkák</h3>
                    <div class="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3"><a
                            class="focus-ring rounded-md bg-white px-4 py-3 text-sm font-bold transition hover:bg-ink hover:text-white"
                            href="#">BMW <span class="float-right text-ink/45">→</span></a><a
                            class="focus-ring rounded-md bg-white px-4 py-3 text-sm font-bold transition hover:bg-ink hover:text-white"
                            href="#">Toyota <span class="float-right text-ink/45">→</span></a><a
                            class="focus-ring rounded-md bg-white px-4 py-3 text-sm font-bold transition hover:bg-ink hover:text-white"
                            href="#">Volkswagen <span class="float-right text-ink/45">→</span></a><a
                            class="focus-ring rounded-md bg-white px-4 py-3 text-sm font-bold transition hover:bg-ink hover:text-white"
                            href="#">Volvo <span class="float-right text-ink/45">→</span></a><a
                            class="focus-ring rounded-md bg-white px-4 py-3 text-sm font-bold transition hover:bg-ink hover:text-white"
                            href="#">Škoda <span class="float-right text-ink/45">→</span></a><a
                            class="focus-ring rounded-md bg-white px-4 py-3 text-sm font-bold transition hover:bg-ink hover:text-white"
                            href="#">Mazda <span class="float-right text-ink/45">→</span></a></div>
                </div>
                <div class="rounded-md bg-ink p-6 text-white sm:p-8"><h3 class="font-display text-xl font-extrabold">
                    Milyen autót keresel?</h3>
                    <div class="mt-5 grid grid-cols-2 gap-3"><a
                            class="focus-ring rounded-md border border-white/15 p-4 transition hover:border-navy hover:bg-white/10"
                            href="#"><span class="text-xl">◒</span><span class="mt-2 block text-sm font-bold">Városi autó</span></a><a
                            class="focus-ring rounded-md border border-white/15 p-4 transition hover:border-navy hover:bg-white/10"
                            href="#"><span class="text-xl">▰</span><span class="mt-2 block text-sm font-bold">Családi SUV</span></a><a
                            class="focus-ring rounded-md border border-white/15 p-4 transition hover:border-navy hover:bg-white/10"
                            href="#"><span class="text-xl">⌁</span><span
                            class="mt-2 block text-sm font-bold">Elektromos</span></a><a
                            class="focus-ring rounded-md border border-white/15 p-4 transition hover:border-navy hover:bg-white/10"
                            href="#"><span class="text-xl">◈</span><span
                            class="mt-2 block text-sm font-bold">Prémium</span></a></div>
                </div>
            </div>
        </div>
    </section>

    <!-- Trust section -->
    <section id="miert" class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div class="grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div class="section-head"><p class="text-sm font-bold uppercase tracking-[.18em] text-navy">Bizalom minden
                kilométeren</p>
                <h2 class="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Egy nyugodtabb
                    autóvásárlásért</h2>
                <p class="mt-5 max-w-md leading-7 text-ink/65">Az MotorMarkt-on az információ nem apróbetűs részlet.
                    Minden
                    hirdetésnél a döntéshez fontos adatok kerülnek előre.</p>
                <a href="#kapcsolat"
                   class="focus-ring mt-7 inline-flex rounded-md bg-white px-5 py-3 text-sm font-extrabold text-light-yellow transition hover:bg-light-yellow hover:text-white">Kérj
                    segítséget a választáshoz</a></div>
            <div class="why-grid grid gap-4 sm:grid-cols-2">
                <article class="rounded-md bg-white p-6 shadow-card"><span
                        class="grid h-11 w-11 place-items-center rounded-md bg-navy/10 text-navy">✓</span>
                    <h3 class="mt-5 font-display text-lg font-extrabold">Átlátható előélet</h3>
                    <p class="mt-2 text-sm leading-6 text-ink/65">A fontos műszaki és állapotinformációk egy helyen,
                        könnyen érthetően.</p></article>
                <article class="rounded-md bg-white p-6 shadow-card"><span
                        class="grid h-11 w-11 place-items-center rounded-md bg-light-yellow/10 text-light-yellow">⌁</span>
                    <h3 class="mt-5 font-display text-lg font-extrabold">Egyszerű foglalás</h3>
                    <p class="mt-2 text-sm leading-6 text-ink/65">Válassz időpontot tesztvezetéshez néhány lépésben,
                        telefonálás nélkül.</p></article>
                <article class="rounded-md bg-white p-6 shadow-card"><span
                        class="grid h-11 w-11 place-items-center rounded-md bg-sand text-ink">◌</span>
                    <h3 class="mt-5 font-display text-lg font-extrabold">Valós fotók</h3>
                    <p class="mt-2 text-sm leading-6 text-ink/65">Részletes galériák, hogy már az első találkozás előtt
                        tudd, mire számíthatsz.</p></article>
                <article class="rounded-md bg-white p-6 shadow-card"><span
                        class="grid h-11 w-11 place-items-center rounded-md bg-ink text-white">↗</span>
                    <h3 class="mt-5 font-display text-lg font-extrabold">Személyes támogatás</h3>
                    <p class="mt-2 text-sm leading-6 text-ink/65">Kérdésed van? Szakértő kollégánk segít a következő
                        lépésben.</p></article>
            </div>
        </div>
    </section>

    <!-- Newsletter -->
    <section id="kapcsolat" class="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-22 lg:px-8">
        <div class="newsletter section-head overflow-hidden rounded-md bg-navy px-6 py-10 text-white sm:px-10 sm:py-12">
            <div class="relative z-10 grid items-center gap-8 lg:grid-cols-2">
                <div><p class="text-sm font-bold uppercase tracking-[.18em] text-sand">Ne maradj le</p>
                    <h2 class="mt-2 font-display text-3xl font-extrabold tracking-tight">Az új ajánlatok érkezzenek
                        hozzád.</h2>
                    <p class="mt-3 max-w-md text-sm leading-6 text-white/75">Hetente egyszer küldünk válogatást a
                        frissen felkerült, érdekes járművekből.</p></div>
                <form id="newsletterForm" class="flex flex-col gap-3 sm:flex-row"><label class="sr-only" for="email">Email-cím</label><input
                        id="email"
                        class="focus-ring min-w-0 flex-1 rounded-md border border-white/30 bg-white px-4 py-3.5 text-sm text-ink placeholder:text-ink/45"
                        type="email" required placeholder="email@pelda.hu"/>
                    <button class="focus-ring rounded-md bg-ink px-5 py-3.5 text-sm font-extrabold transition hover:bg-white hover:text-ink"
                            type="submit">Feliratkozom
                    </button>
                </form>
            </div>
            <div class="pointer-events-none absolute -right-14 -top-16 h-64 w-64 rounded-full border-[28px] border-white/10"
                 aria-hidden="true"></div>
        </div>
    </section>
</main>

<footer class="bg-ink text-white">
    <div class="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div><a href="#top" class="font-display text-xl font-extrabold">Auto<span
                class="text-sand">MotorMarkt</span></a>
            <p class="mt-4 max-w-xs text-sm leading-6 text-white/60">Egy nyugodtabb és átláthatóbb út a következő
                autódhoz.</p></div>
        <div><h2 class="text-sm font-bold text-sand">Felfedezés</h2>
            <ul class="mt-4 space-y-3 text-sm text-white/65">
                <li><a class="focus-ring rounded hover:text-white" href="#hirdetesek">Összes jármű</a></li>
                <li><a class="focus-ring rounded hover:text-white" href="#markak">Népszerű márkák</a></li>
                <li><a class="focus-ring rounded hover:text-white" href="#miert">Hogyan működik?</a></li>
            </ul>
        </div>
        <div><h2 class="text-sm font-bold text-sand">Ügyfélszolgálat</h2>
            <ul class="mt-4 space-y-3 text-sm text-white/65">
                <li><a class="focus-ring rounded hover:text-white" href="#">Kapcsolat</a></li>
                <li><a class="focus-ring rounded hover:text-white" href="#">Gyakori kérdések</a></li>
                <li><a class="focus-ring rounded hover:text-white" href="#">Adatvédelem</a></li>
            </ul>
        </div>
        <div><h2 class="text-sm font-bold text-sand">Elérhetőség</h2>
            <p class="mt-4 text-sm leading-7 text-white/65">1117 Budapest<br/>navya utca 12.<br/><a
                    class="focus-ring rounded hover:text-white" href="tel:+3612345678">+36 1 234 5678</a></p></div>
    </div>
    <div class="border-t border-white/10 px-4 py-5 text-center text-xs text-white/45">© 2026 MotorMarkt.
    </div>
</footer>

<!-- Mobilos szűrők -->
<div id="filterDrawer" class="pointer-events-none fixed inset-0 z-[60] opacity-0 md:hidden" aria-hidden="true">
    <div data-filter-backdrop class="absolute inset-0 bg-ink/45"></div>
    <section data-filter-panel
             class="absolute inset-x-0 bottom-0 max-h-[88vh] translate-y-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-lift"
             aria-label="Részletes szűrők">
        <div class="mx-auto mb-5 h-1.5 w-11 rounded-full bg-ink/15"></div>
        <div class="flex items-center justify-between"><h2 class="font-display text-xl font-extrabold">Szűrők</h2>
            <button data-close-filters
                    class="focus-ring grid h-10 w-10 place-items-center rounded-md border border-ink/15" type="button"
                    aria-label="Szűrők bezárása">×
            </button>
        </div>
        <div class="mt-6 grid gap-4"><label class="text-sm font-bold">Váltó<select
                class="focus-ring appearance-none mt-2 w-full rounded-md border border-ink/15 bg-mist px-3 py-3">
            <option>Mindegy</option>
            <option>Automata</option>
            <option>Manuális</option>
        </select></label><label class="text-sm font-bold">Futásteljesítmény<select
                class="focus-ring appearance-none mt-2 w-full rounded-md border border-ink/15 bg-mist px-3 py-3">
            <option>Mindegy</option>
            <option>50 000 km alatt</option>
            <option>100 000 km alatt</option>
            <option>150 000 km alatt</option>
        </select></label><label class="text-sm font-bold">Karosszéria<select
                class="focus-ring appearance-none mt-2 w-full rounded-md border border-ink/15 bg-mist px-3 py-3">
            <option>Mindegy</option>
            <option>SUV</option>
            <option>Sedan</option>
            <option>Kombi</option>
            <option>Ferdehátú</option>
        </select></label></div>
        <div class="sticky bottom-0 mt-6 grid grid-cols-2 gap-3 bg-white pt-4">
            <button data-reset-filters class="focus-ring rounded-md border border-ink/15 px-4 py-3 font-bold">
                Visszaállítás
            </button>
            <button data-apply-filters class="focus-ring rounded-md bg-navy px-4 py-3 font-bold text-white">Találatok
                mutatása
            </button>
        </div>
    </section>
</div>
`;

export default pageContent;
