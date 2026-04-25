/**
 * ChainCacao — Navigation partagée
 * Injecter dans toutes les pages via : <script src="nav.js"></script>
 * Détecter la page active automatiquement via data-page sur <body>
 */

(function () {
  const PAGES = [
    { key: "home",    label: "Accueil",        href: "index.html",        icon: "fa-home" },
    { key: "arch",    label: "Architecture",   href: "architecture.html", icon: "fa-cubes" },
    { key: "maquettes", label: "Maquettes",   href: "maquettes.html",    icon: "fa-desktop" },
    { key: "uml",     label: "UML & MERISE",  href: "uml-merise.html",   icon: "fa-project-diagram" },
  ];

  // Détecte la page active via l'attribut data-page du body
  const currentPage = document.body.getAttribute("data-page") || "home";

  // ══════════════════════════════════════════════
  // NAVBAR
  // ══════════════════════════════════════════════
  const navLinks = PAGES.map((p) => {
    const isActive = p.key === currentPage;
    return `
      <a href="${p.href}"
         class="nav-link${isActive ? " active" : ""}"
         ${isActive ? 'aria-current="page"' : ""}>
        <i class="fas ${p.icon} mr-1 text-xs opacity-60"></i>${p.label}
      </a>`;
  }).join("");

  const mobileLinks = PAGES.map((p) => {
    const isActive = p.key === currentPage;
    return `
      <a href="${p.href}"
         class="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors
                ${isActive
                  ? "bg-amber-50 text-amber-700 font-semibold"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}">
        <i class="fas ${p.icon} w-4 text-center" style="color:${isActive ? "#c8922a" : "#9ca3af"}"></i>
        ${p.label}
      </a>`;
  }).join("");

  const headerHTML = `
<style>
  /* ── Shared nav styles ── */
  :root{--gold:#c8922a;--gold-dark:#a67620;--gold-light:#e8b86d;}
  .cc-nav-link{font-size:.875rem;font-weight:500;color:#6b7280;
    transition:color .2s;text-decoration:none;padding:4px 2px;position:relative;}
  .cc-nav-link::after{content:"";position:absolute;left:0;bottom:-2px;
    width:0;height:2px;background:var(--gold);transition:width .25s ease;}
  .cc-nav-link:hover{color:#111827;}
  .cc-nav-link:hover::after,.cc-nav-link.active::after{width:100%;}
  .cc-nav-link.active{color:var(--gold);font-weight:600;}
  .cc-btn{display:inline-flex;align-items:center;gap:6px;padding:10px 20px;
    border-radius:8px;font-weight:600;font-size:.875rem;background:var(--gold);
    color:#fff;border:none;cursor:pointer;text-decoration:none;
    transition:background .25s,transform .2s,box-shadow .25s;}
  .cc-btn:hover{background:var(--gold-dark);transform:translateY(-2px);
    box-shadow:0 8px 20px rgba(200,146,42,.35);}
  #cc-mobile-menu{display:none;}
  #cc-mobile-menu.open{display:block;}
  @media(prefers-reduced-motion:reduce){.cc-nav-link::after,.cc-btn{transition:none;}}
</style>

<header class="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
  <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

    <!-- Logo -->
    <a href="index.html" class="flex items-center gap-3 no-underline">
      <div class="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style="background:#78350f">
        <i class="fas fa-link text-amber-200 text-sm"></i>
      </div>
      <span class="font-bold text-xl text-gray-900 tracking-tight">ChainCacao</span>
    </a>

    <!-- Desktop nav -->
    <nav class="hidden md:flex items-center gap-7" aria-label="Navigation principale">
      ${PAGES.map(p => {
        const isActive = p.key === currentPage;
        return `<a href="${p.href}" class="cc-nav-link${isActive ? " active" : ""}"
                   ${isActive ? 'aria-current="page"' : ""}>${p.label}</a>`;
      }).join("")}
    </nav>

    <!-- CTA + burger -->
    <div class="flex items-center gap-3">
      <a href="https://www.figma.com/design/U1z3LoPSr4lH6mRWDw6Hgi/Sans-titre?node-id=487-284&t=fcd8H2XX7HGrY790-1"
         target="_blank" rel="noopener" class="cc-btn hidden sm:inline-flex">
        <i class="fas fa-eye text-xs"></i>Voir Figma
      </a>
      <!-- Burger mobile -->
      <button id="cc-burger" aria-label="Menu mobile" aria-expanded="false"
              class="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-gray-100 transition-colors">
        <span class="block w-5 h-0.5 bg-gray-700 transition-transform duration-300" id="b1"></span>
        <span class="block w-5 h-0.5 bg-gray-700 transition-opacity duration-300" id="b2"></span>
        <span class="block w-5 h-0.5 bg-gray-700 transition-transform duration-300" id="b3"></span>
      </button>
    </div>
  </div>

  <!-- Mobile menu -->
  <div id="cc-mobile-menu" class="md:hidden border-t border-gray-100 bg-white">
    <nav class="max-w-7xl mx-auto px-6 py-3 flex flex-col gap-1" aria-label="Navigation mobile">
      ${mobileLinks}
      <a href="https://www.figma.com/design/U1z3LoPSr4lH6mRWDw6Hgi/Sans-titre?node-id=487-284&t=fcd8H2XX7HGrY790-1"
         target="_blank" rel="noopener"
         class="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold mt-1"
         style="background:#78350f;color:#fff;">
        <i class="fas fa-eye w-4 text-center"></i>Voir Figma
      </a>
    </nav>
  </div>
</header>`;

  // ══════════════════════════════════════════════
  // FOOTER
  // ══════════════════════════════════════════════
  const footerHTML = `
<footer class="bg-gray-50 border-t border-gray-200 mt-24">
  <div class="max-w-7xl mx-auto px-6 py-16">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

      <!-- Brand -->
      <div class="md:col-span-2">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-9 h-9 rounded-lg flex items-center justify-center" style="background:#78350f">
            <i class="fas fa-link text-amber-200 text-sm"></i>
          </div>
          <span class="font-bold text-xl text-gray-900 tracking-tight">ChainCacao</span>
        </div>
        <p class="text-sm text-gray-500 leading-relaxed max-w-sm">
          Traçabilité blockchain des filières café-cacao au Togo.<br/>
          Conformité EUDR 2025 · 40 000 familles · Impact réel.
        </p>
        <div class="flex gap-3 mt-5">
          <a href="https://github.com/Godwin-creator/chaincacao_TG-16" target="_blank" rel="noopener"
             class="w-9 h-9 rounded-lg flex items-center justify-center bg-gray-900 text-white hover:bg-gray-700 transition-colors"
             aria-label="GitHub">
            <i class="fab fa-github text-sm"></i>
          </a>
        </div>
        <p class="text-xs text-gray-400 mt-4">Équipe TG-16 · Shadow Garden · Miabé Hackathon 2026 🇹🇬</p>
      </div>

      <!-- Navigation -->
      <div>
        <h4 class="font-semibold text-gray-800 mb-4 text-xs uppercase tracking-wider">Pages</h4>
        <ul class="space-y-3">
          ${PAGES.map(p => `
          <li>
            <a href="${p.href}" class="text-sm text-gray-500 hover:text-gray-900 transition-colors flex items-center gap-2">
              <i class="fas ${p.icon} text-xs" style="color:#c8922a"></i>${p.label}
            </a>
          </li>`).join("")}
        </ul>
      </div>

      <!-- Contact -->
      <div>
        <h4 class="font-semibold text-gray-800 mb-4 text-xs uppercase tracking-wider">Contact</h4>
        <ul class="space-y-3 text-sm text-gray-500">
          <li class="flex items-center gap-2">
            <i class="fas fa-map-marker-alt text-xs" style="color:#c8922a"></i>Lomé, Togo
          </li>
          <li class="flex items-center gap-2">
            <i class="fas fa-users text-xs" style="color:#c8922a"></i>@ChainCacao_TG-16
          </li>
          <li class="flex items-center gap-2">
            <i class="fas fa-trophy text-xs" style="color:#c8922a"></i>Miabé Hackathon 2026
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-2">
      <p>© 2026 ChainCacao. Tous droits réservés.</p>
      <p>Développé pour le Miabé Hackathon 2026</p>
    </div>
  </div>
</footer>`;

  // ══════════════════════════════════════════════
  // INJECTION dans le DOM
  // ══════════════════════════════════════════════
  document.body.insertAdjacentHTML("afterbegin", headerHTML);
  document.body.insertAdjacentHTML("beforeend", footerHTML);

  // Burger toggle
  const burger = document.getElementById("cc-burger");
  const menu   = document.getElementById("cc-mobile-menu");
  const b1 = document.getElementById("b1");
  const b2 = document.getElementById("b2");
  const b3 = document.getElementById("b3");

  if (burger && menu) {
    burger.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", open);
      // Animate burger → X
      b1.style.transform = open ? "translateY(8px) rotate(45deg)" : "";
      b2.style.opacity   = open ? "0" : "1";
      b3.style.transform = open ? "translateY(-8px) rotate(-45deg)" : "";
    });
  }

  // Active scroll highlight (only on home page for anchor links)
  if (currentPage === "home") {
    const sections = document.querySelectorAll("section[id]");
    const anchors  = document.querySelectorAll('header nav a[href^="#"]');
    window.addEventListener("scroll", () => {
      let current = "";
      sections.forEach(s => { if (pageYOffset >= s.offsetTop - 200) current = s.id; });
      anchors.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
    });
  }

})();
