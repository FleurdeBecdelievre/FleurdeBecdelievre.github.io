/* Affichage du site. Les textes sont dans js/contenu.js. */
{
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const main = $("#contenu");
  const nav = $("#onglets");
  const iconePdf = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>';

  nav.innerHTML = PROJETS.map(p => `<a href="#${esc(p.id)}" data-id="${esc(p.id)}"><small>${esc(p.numero)}</small>${esc(p.titre)}</a>`).join("");
  const menuBtn = $(".menu-btn");
  const menu = open => {
    document.body.classList.toggle("menu-ouvert", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu des projets");
  };
  document.addEventListener("click", e => {
    if (e.target.closest(".menu-btn")) { e.preventDefault(); menu(!document.body.classList.contains("menu-ouvert")); }
    else if (e.target.closest(".onglets a")) menu(false);
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });
  if (SITE.contact) $("#pied-contact").innerHTML = `<span>Contact</span><a href="mailto:${esc(SITE.contact)}">${esc(SITE.contact)}</a>`;

  /* ---------- Accueil ---------- */
  function accueil() {
    return `
    <section class="hero">
      <div class="hero-cadre">
        <div class="revele">
          <p class="hero-surtitre">${esc(SITE.surtitre)}</p>
          <h1>${esc(SITE.nom)}</h1>
        </div>
        <div class="hero-bas revele">
          <p class="hero-metier">${esc(SITE.metier)}</p>
          <div class="hero-filet"></div>
          ${SITE.cv ? `<a class="hero-cv" href="${esc(SITE.cv)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg><span>Télécharger le CV</span></a>` : ""}
        </div>
        <figure class="hero-photo revele"><img src="${esc(SITE.photoAccueil)}" alt="Répétition dans les gradins d'une salle"></figure>
      </div>
    </section>
    <section aria-labelledby="t-projets">
      <div class="projets-intro">
        <h2 id="t-projets">Projets</h2>
        <p><span class="si-souris">Survolez une bande pour l'entrouvrir, cliquez pour entrer.</span><span class="si-tactile">Touchez une bande pour entrer dans le projet.</span></p>
      </div>
      <ul class="bandes">
        ${PROJETS.map(p => `
        <li class="bande ${esc(p.couleur)}">
          <a href="#${esc(p.id)}">
            <img class="bande-img" src="${esc(p.imageAccueil)}" alt="" loading="lazy">
            <div class="bande-corps">
              <span class="bande-num">${esc(p.numero)}</span>
              <div>
                <h3 class="bande-titre">${esc(p.titre)}</h3>
                <p class="bande-sous">${esc(p.sousTitre)}</p>
                <p class="bande-texte">${esc(p.accroche)}</p>
                <span class="bande-lien">Voir le projet <span></span></span>
              </div>
            </div>
          </a>
        </li>`).join("")}
      </ul>
    </section>`;
  }

  /* ---------- Page projet ---------- */
  function projet(p, i) {
    const prec = PROJETS[(i - 1 + PROJETS.length) % PROJETS.length];
    const suiv = PROJETS[(i + 1) % PROJETS.length];
    let pdf = "";
    if (p.pdf !== null && p.pdf !== undefined) {
      pdf = p.pdf
        ? `<a class="p-pdf" href="${esc(p.pdf)}" target="_blank" rel="noopener">${iconePdf} Consulter le dossier (PDF)</a>`
        : `<span class="p-pdf a-venir">${iconePdf} Dossier PDF à venir</span>`;
    }
    return `
    <article class="projet ${esc(p.couleur)}">
      <section class="p-sep">
        <div class="p-sep-cadre revele">
          <p class="p-num">Projet ${esc(p.numero)}</p>
          <h1>${esc(p.titre)}</h1>
          <p class="p-sep-sous">${esc(p.sousTitre)}</p>
        </div>
      </section>
      <section class="carrousel" aria-roledescription="carrousel" aria-label="Photos du projet">
        <div class="c-piste" tabindex="0">
          ${p.images.map(([src, leg], k) => `
          <figure class="c-diapo" data-i="${k}" aria-label="${k + 1} sur ${p.images.length}">
            <img src="${esc(src)}" alt="${esc(leg)}" ${k ? 'loading="lazy"' : ""}>
          </figure>`).join("")}
        </div>
        <div class="c-barre">
          <p class="c-legende" aria-live="polite">${esc(p.images[0]?.[1] || "")}</p>
          <div class="c-commandes">
            <button class="c-prec" type="button" aria-label="Photo précédente">‹</button>
            <span class="c-compte">1 / ${p.images.length}</span>
            <button class="c-suiv" type="button" aria-label="Photo suivante">›</button>
          </div>
        </div>
      </section>
      <section class="p-page">
        <div class="p-page-cadre revele">
          <h2>${esc(p.titre)}</h2>
          <p class="p-page-sous">${esc(p.sousTitre)}</p>
          <div class="p-grille">
            <div class="p-texte">
              ${p.texte.map(t => `<p>${esc(t)}</p>`).join("")}
              ${p.citation ? `<blockquote class="p-citation">${esc(p.citation)}</blockquote>` : ""}
            </div>
            <aside class="p-fiche">
              <dl>${p.fiche.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${Array.isArray(v) ? `<ul>${v.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : esc(v)}</dd>`).join("")}</dl>
              ${pdf}
            </aside>
          </div>
        </div>
      </section>
      <nav class="p-suite" aria-label="Autres projets">
        <a href="#${esc(prec.id)}"><small>Projet précédent</small><strong>${esc(prec.titre)}</strong></a>
        <a href="#${esc(suiv.id)}"><small>Projet suivant</small><strong>${esc(suiv.titre)}</strong></a>
      </nav>
    </article>`;
  }

  /* ---------- Visionneuse ---------- */
  const vis = $("#visionneuse"), visImg = vis.querySelector("img"), visLeg = vis.querySelector("figcaption");
  let serie = [], pos = 0, dernierFocus = null;
  function montrer(k) {
    pos = (k + serie.length) % serie.length;
    visImg.src = serie[pos][0]; visImg.alt = serie[pos][1]; visLeg.textContent = serie[pos][1];
    vis.querySelectorAll(".v-nav").forEach(b => b.hidden = serie.length < 2);
  }
  function ouvrir(images, k) {
    serie = images; dernierFocus = document.activeElement;
    vis.hidden = false; document.body.style.overflow = "hidden";
    montrer(k); vis.querySelector(".v-fermer").focus();
  }
  function fermer() {
    vis.hidden = true; document.body.style.overflow = "";
    if (dernierFocus) dernierFocus.focus();
  }
  vis.querySelector(".v-fermer").addEventListener("click", fermer);
  vis.querySelector(".v-prec").addEventListener("click", () => montrer(pos - 1));
  vis.querySelector(".v-suiv").addEventListener("click", () => montrer(pos + 1));
  vis.addEventListener("click", e => { if (e.target === vis || e.target.tagName === "FIGURE") fermer(); });
  document.addEventListener("keydown", e => {
    if (vis.hidden) return;
    if (e.key === "Escape") fermer();
    if (e.key === "ArrowLeft") montrer(pos - 1);
    if (e.key === "ArrowRight") montrer(pos + 1);
  });

  /* ---------- Apparition au défilement ---------- */
  const obs = "IntersectionObserver" in window
    ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vu"); obs.unobserve(e.target); } }), { threshold: .12 })
    : null;

  /* ---------- Navigation par onglets (#adresse) ---------- */
  function afficher() {
    const id = decodeURIComponent(location.hash.slice(1));
    const i = PROJETS.findIndex(p => p.id === id);
    const p = PROJETS[i];
    main.innerHTML = p ? projet(p, i) : accueil();
    document.title = p ? `${p.titre} · ${SITE.nom}` : `Portfolio ${SITE.nom}`;
    nav.querySelectorAll("a").forEach(a => a.dataset.id === id ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));

    if (p) {
      main.querySelectorAll("[data-i]").forEach(el => el.addEventListener("click", () => ouvrir(p.images, +el.dataset.i)));
      const piste = main.querySelector(".c-piste");
      const diapos = [...main.querySelectorAll(".c-diapo")];
      const leg = main.querySelector(".c-legende"), compte = main.querySelector(".c-compte");
      let courant = 0;
      const aller = k => { k = (k + diapos.length) % diapos.length; piste.scrollTo({ left: diapos[k].offsetLeft - piste.offsetLeft, behavior: "smooth" }); };
      main.querySelector(".c-prec").addEventListener("click", () => aller(courant - 1));
      main.querySelector(".c-suiv").addEventListener("click", () => aller(courant + 1));
      piste.addEventListener("keydown", e => {
        if (e.key === "ArrowLeft") { e.preventDefault(); aller(courant - 1); }
        if (e.key === "ArrowRight") { e.preventDefault(); aller(courant + 1); }
      });
      piste.addEventListener("scroll", () => {
        const k = Math.round(piste.scrollLeft / piste.clientWidth);
        if (k !== courant && diapos[k]) { courant = k; leg.textContent = p.images[k][1]; compte.textContent = `${k + 1} / ${diapos.length}`; }
      }, { passive: true });
      if (diapos.length < 2) main.querySelector(".c-commandes").hidden = true;
    }
    main.querySelectorAll(".revele").forEach(el => obs ? obs.observe(el) : el.classList.add("vu"));
    window.scrollTo({ top: 0, behavior: "instant" });
    if (p) main.focus({ preventScroll: true });
  }
  window.addEventListener("hashchange", () => { menu(false); afficher(); });
  afficher();
}
