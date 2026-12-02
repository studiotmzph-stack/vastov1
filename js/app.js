(function () {
  const $ = (s, r = document) => r.querySelector(s);

  const mail = document.getElementById("link-mail");
  if (mail) { mail.textContent = ESTUDIO.email; mail.href = "mailto:" + ESTUDIO.email; }

  const wa = document.getElementById("link-wa");
  if (wa) {
    wa.href = "https://wa.me/" + ESTUDIO.whatsapp +
      "?text=" + encodeURIComponent("Hola, tengo un terreno y quería consultar por un proyecto con Vasto.");
  }

  const ig = document.getElementById("link-ig");
  if (ig) {
    ig.href = "https://instagram.com/" + ESTUDIO.instagram;
    ig.textContent = "@" + ESTUDIO.instagram;
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const listaServ = document.getElementById("lista-servicios");
  if (listaServ) {
    listaServ.innerHTML = SERVICIOS.map(s => `
      <li class="servicio">
        <span class="servicio__n">${s.n}</span>
        <h3 class="servicio__title">${s.titulo}</h3>
        <p class="servicio__text">${s.texto}</p>
      </li>`).join("");
  }

  const listaProc = document.getElementById("lista-proceso");
  if (listaProc) {
    listaProc.innerHTML = PROCESO.map(s => `
      <li class="servicio">
        <span class="servicio__n">${s.n}</span>
        <h3 class="servicio__title">${s.titulo}</h3>
        <p class="servicio__text">${s.texto}</p>
      </li>`).join("");
  }

  const form = document.getElementById("form-contacto");
  const note = document.getElementById("form-note");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const nombre = String(d.get("nombre") || "").trim();
      const contacto = String(d.get("contacto") || "").trim();
      const barrio = String(d.get("barrio") || "").trim();
      const proyecto = String(d.get("proyecto") || "").trim();
      const mensaje = String(d.get("mensaje") || "").trim();

      const asunto = "Consulta de proyecto" + (barrio ? " — " + barrio : "");
      const cuerpo = [
        "Hola Tomás y Victoria,",
        "",
        nombre ? "Soy " + nombre + "." : null,
        contacto ? "Me pueden escribir a: " + contacto : null,
        barrio ? "El terreno está en: " + barrio + "." : null,
        proyecto ? "Quiero hacer: " + proyecto + "." : null,
        "",
        mensaje || "Quisiera conversar sobre un proyecto."
      ].filter(x => x !== null).join("\n");

      window.location.href = "mailto:" + ESTUDIO.email +
        "?subject=" + encodeURIComponent(asunto) +
        "&body=" + encodeURIComponent(cuerpo);

      if (note) note.textContent = "Se abrió tu mail. Si no pasa nada, escribinos a " + ESTUDIO.email;
    });
  }

  const items = document.querySelectorAll(".hero__inner, .equipo__head, .equipo__grid, .bloque__head, .lista, .contacto__title, .contacto__box");
  if ("IntersectionObserver" in window) {
    items.forEach(el => el.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    items.forEach(el => io.observe(el));
  }
})();
