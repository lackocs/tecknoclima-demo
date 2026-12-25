(function () {
  const PHONE_WA = "34676077770";

  const copy = {
    es: {
      skip: "Saltar al contenido",
      brandPlace: "Sant Andreu · Barcelona",
      navServices: "Servicios",
      navQuote: "Presupuesto",
      navVisit: "Tienda",
      heroEyebrow: "TECKNOCLIMA · Sant Andreu, Barcelona",
      heroTitle: "Clima preciso para tu casa o local.",
      heroLead: "Instalación, mantenimiento y reparación de aire acondicionado, climatización, calefacción y aerotermia en Sant Andreu y Barcelona.",
      heroQuote: "Pedir presupuesto",
      heroCall: "Llamar ahora",
      heroNote: "Tienda en Av. Meridiana 482 · WhatsApp y teléfono 676 07 77 70",
      trustKicker: "Valoración en Google",
      trustCount: "4.8 ★ · 287 reseñas en Google",
      trustLink: "Ver ficha en Google Maps",
      statusChecking: "Consultando horario…",
      statusOpen: "Abierto ahora",
      statusClosed: "Cerrado ahora",
      statusMeta: "Lun–Jue 8:30–13:00 · 15:00–18:30 · Vie 8:30–13:00 · 15:00–18:00",
      servicesKicker: "Servicios",
      servicesTitle: "Climatización completa, de la instalación al servicio técnico.",
      servicesLead: "Aire acondicionado, climatización, calefacción y aerotermia para viviendas y locales en Barcelona.",
      svc1Title: "Instalación de aire acondicionado",
      svc1Text: "Montaje de equipos de aire acondicionado para viviendas y locales, con visita y presupuesto.",
      svc2Title: "Climatización de locales y viviendas",
      svc2Text: "Soluciones de climatización para el confort de casas, pisos y espacios comerciales.",
      svc3Title: "Aerotermia y calefacción",
      svc3Text: "Instalación y servicio de aerotermia y calefacción para mantener el confort todo el año.",
      svc4Title: "Mantenimiento y servicio técnico",
      svc4Text: "Revisión, mantenimiento y reparación de equipos de climatización y calefacción.",
      wizardKicker: "Presupuesto rápido",
      wizardTitle: "Calcula qué equipo necesitas",
      wizardLead: "Elige el tipo de espacio, los metros aproximados y el trabajo. Preparamos un mensaje listo para WhatsApp. El equipo y el presupuesto los confirma TECKNOCLIMA.",
      wizardPoint1: "Sin precios inventados: cada caso se valora en la tienda o por WhatsApp.",
      wizardPoint2: "Un solo toque para enviar la solicitud al 676 07 77 70.",
      wizardPoint3: "También puedes llamar en horario de tienda.",
      step1Legend: "¿Qué espacio quieres climatizar?",
      spaceHome: "Vivienda",
      spaceHomeHint: "Piso o casa",
      spaceLocal: "Local",
      spaceLocalHint: "Comercio u oficina",
      step2Legend: "Superficie aproximada",
      area1: "Menos de 50 m²",
      area5: "Más de 200 m²",
      area6: "No lo sé",
      step3Legend: "¿Qué necesitas?",
      jobInstall: "Instalación",
      jobInstallHint: "Equipo nuevo o sustitución",
      jobMaint: "Mantenimiento",
      jobMaintHint: "Revisión periódica",
      jobRepair: "Reparación",
      jobRepairHint: "Avería o mal funcionamiento",
      jobAero: "Aerotermia / calefacción",
      jobAeroHint: "Calor y confort en invierno",
      step4Legend: "Tus datos para el presupuesto",
      fieldName: "Nombre",
      fieldPhone: "Teléfono",
      fieldZone: "Barrio o código postal",
      fieldDetails: "Detalles",
      zonePlaceholder: "Ej. Sant Andreu, 08030",
      detailsPlaceholder: "Marca del equipo, síntomas o cualquier detalle útil",
      back: "Atrás",
      next: "Continuar",
      submit: "Preparar WhatsApp",
      confirmKicker: "Solicitud lista",
      confirmTitle: "Tu mensaje de presupuesto está preparado.",
      confirmText: "Ábrelo en WhatsApp para enviarlo a TECKNOCLIMA. También puedes llamar al 676 07 77 70.",
      confirmSend: "Enviar por WhatsApp",
      confirmReset: "Nueva solicitud",
      whyKicker: "Por qué TECKNOCLIMA",
      whyTitle: "Una tienda local, con datos que se pueden comprobar.",
      why1Title: "Local en Av. Meridiana 482",
      why1Text: "Avinguda Meridiana, 482, local 5, Sant Andreu, 08030 Barcelona.",
      why2Title: "4.8 ★ en 287 reseñas de Google",
      why2Text: "Valoración verificada en Google. Puedes leer las reseñas en su ficha.",
      why3Title: "Presupuesto claro",
      why3Text: "Cuéntanos el trabajo por teléfono o WhatsApp y pide presupuesto antes de empezar.",
      why4Title: "Sant Andreu y Barcelona",
      why4Text: "Instalación, mantenimiento y reparación de climatización en Barcelona y Sant Andreu.",
      locKicker: "Tienda y horario",
      locTitle: "Ven a vernos en Sant Andreu.",
      locPhoneNote: "Teléfono y WhatsApp",
      hoursTitle: "Horario",
      hoursWeek: "Lunes–Jueves",
      hoursFri: "Viernes",
      hoursWeekend: "Sábado y domingo",
      closed: "Cerrado",
      directions: "Cómo llegar",
      footerLine: "Aire acondicionado, climatización, calefacción y aerotermia en Sant Andreu, Barcelona.",
      barCall: "Llamar",
      stepLabel: "Paso {n} de 4",
      errChoice: "Elige una opción para continuar.",
      errFields: "Completa nombre, teléfono y barrio o código postal.",
      errPhone: "Introduce un teléfono válido.",
      waIntro: "Hola TECKNOCLIMA, quiero un presupuesto:",
      labels: {
        space: "Espacio",
        area: "Superficie",
        job: "Trabajo",
        name: "Nombre",
        phone: "Teléfono",
        zone: "Zona",
        details: "Detalles",
        vivienda: "Vivienda",
        local: "Local",
        lt50: "Menos de 50 m²",
        "50-80": "50–80 m²",
        "80-120": "80–120 m²",
        "120-200": "120–200 m²",
        gt200: "Más de 200 m²",
        unknown: "No lo sé",
        instalacion: "Instalación",
        mantenimiento: "Mantenimiento",
        reparacion: "Reparación",
        aerotermia: "Aerotermia / calefacción"
      },
      title: "TECKNOCLIMA · Climatización en Sant Andreu, Barcelona",
      description: "TECKNOCLIMA: instalación, mantenimiento y reparación de aire acondicionado, climatización, calefacción y aerotermia en Sant Andreu y Barcelona. 4.8 ★ · 287 reseñas en Google. Tel. 676 07 77 70.",
      navAria: "Principal",
      barAria: "Contacto rápido",
      mapTitle: "Mapa de TECKNOCLIMA en Avinguda Meridiana 482, Barcelona"
    },
    ca: {
      skip: "Salta al contingut",
      brandPlace: "Sant Andreu · Barcelona",
      navServices: "Serveis",
      navQuote: "Pressupost",
      navVisit: "Botiga",
      heroEyebrow: "TECKNOCLIMA · Sant Andreu, Barcelona",
      heroTitle: "Clima precís per a casa teva o el teu local.",
      heroLead: "Instal·lació, manteniment i reparació d'aire condicionat, climatització, calefacció i aerotèrmia a Sant Andreu i Barcelona.",
      heroQuote: "Demanar pressupost",
      heroCall: "Trucar ara",
      heroNote: "Botiga a l'Av. Meridiana 482 · WhatsApp i telèfon 676 07 77 70",
      trustKicker: "Valoració a Google",
      trustCount: "4.8 ★ · 287 ressenyes a Google",
      trustLink: "Veure fitxa a Google Maps",
      statusChecking: "Consultant l'horari…",
      statusOpen: "Obert ara",
      statusClosed: "Tancat ara",
      statusMeta: "Dl–Dj 8:30–13:00 · 15:00–18:30 · Dv 8:30–13:00 · 15:00–18:00",
      servicesKicker: "Serveis",
      servicesTitle: "Climatització completa, de la instal·lació al servei tècnic.",
      servicesLead: "Aire condicionat, climatització, calefacció i aerotèrmia per a habitatges i locals a Barcelona.",
      svc1Title: "Instal·lació d'aire condicionat",
      svc1Text: "Muntatge d'equips d'aire condicionat per a habitatges i locals, amb visita i pressupost.",
      svc2Title: "Climatització de locals i habitatges",
      svc2Text: "Solucions de climatització per al confort de cases, pisos i espais comercials.",
      svc3Title: "Aerotèrmia i calefacció",
      svc3Text: "Instal·lació i servei d'aerotèrmia i calefacció per mantenir el confort tot l'any.",
      svc4Title: "Manteniment i servei tècnic",
      svc4Text: "Revisió, manteniment i reparació d'equips de climatització i calefacció.",
      wizardKicker: "Pressupost ràpid",
      wizardTitle: "Calcula quin equip necessites",
      wizardLead: "Tria el tipus d'espai, els metres aproximats i la feina. Preparem un missatge a punt per a WhatsApp. L'equip i el pressupost els confirma TECKNOCLIMA.",
      wizardPoint1: "Sense preus inventats: cada cas es valora a la botiga o per WhatsApp.",
      wizardPoint2: "Un sol toc per enviar la sol·licitud al 676 07 77 70.",
      wizardPoint3: "També pots trucar en horari de botiga.",
      step1Legend: "Quin espai vols climatitzar?",
      spaceHome: "Habitatge",
      spaceHomeHint: "Pis o casa",
      spaceLocal: "Local",
      spaceLocalHint: "Comerç o oficina",
      step2Legend: "Superfície aproximada",
      area1: "Menys de 50 m²",
      area5: "Més de 200 m²",
      area6: "No ho sé",
      step3Legend: "Què necessites?",
      jobInstall: "Instal·lació",
      jobInstallHint: "Equip nou o substitució",
      jobMaint: "Manteniment",
      jobMaintHint: "Revisió periòdica",
      jobRepair: "Reparació",
      jobRepairHint: "Avaria o mal funcionament",
      jobAero: "Aerotèrmia / calefacció",
      jobAeroHint: "Calor i confort a l'hivern",
      step4Legend: "Les teves dades per al pressupost",
      fieldName: "Nom",
      fieldPhone: "Telèfon",
      fieldZone: "Barri o codi postal",
      fieldDetails: "Detalls",
      zonePlaceholder: "Ex. Sant Andreu, 08030",
      detailsPlaceholder: "Marca de l'equip, símptomes o qualsevol detall útil",
      back: "Enrere",
      next: "Continuar",
      submit: "Preparar WhatsApp",
      confirmKicker: "Sol·licitud a punt",
      confirmTitle: "El teu missatge de pressupost està preparat.",
      confirmText: "Obre'l a WhatsApp per enviar-lo a TECKNOCLIMA. També pots trucar al 676 07 77 70.",
      confirmSend: "Enviar per WhatsApp",
      confirmReset: "Nova sol·licitud",
      whyKicker: "Per què TECKNOCLIMA",
      whyTitle: "Una botiga local, amb dades que es poden comprovar.",
      why1Title: "Local a l'Av. Meridiana 482",
      why1Text: "Avinguda Meridiana, 482, local 5, Sant Andreu, 08030 Barcelona.",
      why2Title: "4.8 ★ amb 287 ressenyes de Google",
      why2Text: "Valoració verificada a Google. Pots llegir les ressenyes a la seva fitxa.",
      why3Title: "Pressupost clar",
      why3Text: "Explica'ns la feina per telèfon o WhatsApp i demana pressupost abans de començar.",
      why4Title: "Sant Andreu i Barcelona",
      why4Text: "Instal·lació, manteniment i reparació de climatització a Barcelona i Sant Andreu.",
      locKicker: "Botiga i horari",
      locTitle: "Vine a veure'ns a Sant Andreu.",
      locPhoneNote: "Telèfon i WhatsApp",
      hoursTitle: "Horari",
      hoursWeek: "Dilluns–Dijous",
      hoursFri: "Divendres",
      hoursWeekend: "Dissabte i diumenge",
      closed: "Tancat",
      directions: "Com arribar-hi",
      footerLine: "Aire condicionat, climatització, calefacció i aerotèrmia a Sant Andreu, Barcelona.",
      barCall: "Trucar",
      stepLabel: "Pas {n} de 4",
      errChoice: "Tria una opció per continuar.",
      errFields: "Completa nom, telèfon i barri o codi postal.",
      errPhone: "Introdueix un telèfon vàlid.",
      waIntro: "Hola TECKNOCLIMA, vull un pressupost:",
      labels: {
        space: "Espai",
        area: "Superfície",
        job: "Feina",
        name: "Nom",
        phone: "Telèfon",
        zone: "Zona",
        details: "Detalls",
        vivienda: "Habitatge",
        local: "Local",
        lt50: "Menys de 50 m²",
        "50-80": "50–80 m²",
        "80-120": "80–120 m²",
        "120-200": "120–200 m²",
        gt200: "Més de 200 m²",
        unknown: "No ho sé",
        instalacion: "Instal·lació",
        mantenimiento: "Manteniment",
        reparacion: "Reparació",
        aerotermia: "Aerotèrmia / calefacció"
      },
      title: "TECKNOCLIMA · Climatització a Sant Andreu, Barcelona",
      description: "TECKNOCLIMA: instal·lació, manteniment i reparació d'aire condicionat, climatització, calefacció i aerotèrmia a Sant Andreu i Barcelona. 4.8 ★ · 287 ressenyes a Google. Tel. 676 07 77 70.",
      navAria: "Principal",
      barAria: "Contacte ràpid",
      mapTitle: "Mapa de TECKNOCLIMA a l'Avinguda Meridiana 482, Barcelona"
    }
  };

  const state = {
    lang: localStorage.getItem("tecknoclima-lang") === "ca" ? "ca" : "es",
    step: 1
  };

  const form = document.getElementById("quote-form");
  const errorEl = document.getElementById("form-error");
  const nextBtn = document.getElementById("wizard-next");
  const backBtn = document.getElementById("wizard-back");
  const submitBtn = document.getElementById("wizard-submit");
  const confirmState = document.getElementById("confirm-state");
  const confirmPreview = document.getElementById("confirm-preview");
  const confirmWa = document.getElementById("confirm-wa");
  const stepLabel = document.getElementById("wizard-step-label");

  function t(key) {
    return copy[state.lang][key];
  }

  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem("tecknoclima-lang", lang);
    document.documentElement.lang = lang;
    document.title = t("title");
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("description"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (copy[lang][key]) el.textContent = copy[lang][key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (copy[lang][key]) el.setAttribute("placeholder", copy[lang][key]);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (copy[lang][key]) el.setAttribute("aria-label", copy[lang][key]);
    });

    const map = document.getElementById("map-frame");
    if (map) {
      map.setAttribute("title", copy[lang].mapTitle);
      const hl = lang === "ca" ? "ca" : "es";
      map.src = `https://maps.google.com/maps?q=Avinguda%20Meridiana%20482%2C%20local%205%2C%2008030%20Barcelona&z=16&hl=${hl}&output=embed`;
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateOpenStatus();
    updateWizardChrome();
    if (!confirmState.hidden && confirmPreview.textContent) {
      const message = buildMessage(readForm());
      confirmPreview.textContent = message;
      confirmWa.href = waLink(message);
    }
  }

  function madridNow() {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Madrid",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date());
    const map = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    return {
      weekday: map.weekday,
      minutes: Number(map.hour) * 60 + Number(map.minute)
    };
  }

  function isOpenNow() {
    const { weekday, minutes } = madridNow();
    const morning = minutes >= 8 * 60 + 30 && minutes < 13 * 60;
    if (["Mon", "Tue", "Wed", "Thu"].includes(weekday)) {
      return morning || (minutes >= 15 * 60 && minutes < 18 * 60 + 30);
    }
    if (weekday === "Fri") {
      return morning || (minutes >= 15 * 60 && minutes < 18 * 60);
    }
    return false;
  }

  function updateOpenStatus() {
    const open = isOpenNow();
    const label = document.getElementById("open-label");
    const dot = document.getElementById("open-dot");
    label.removeAttribute("data-i18n");
    label.textContent = open ? t("statusOpen") : t("statusClosed");
    dot.classList.toggle("is-open", open);
    dot.classList.toggle("is-closed", !open);
  }

  function showError(message) {
    errorEl.hidden = !message;
    errorEl.textContent = message || "";
  }

  function paneValue(name) {
    const checked = form.querySelector(`input[name="${name}"]:checked`);
    return checked ? checked.value : "";
  }

  function currentPaneValid() {
    if (state.step === 1) return Boolean(paneValue("space"));
    if (state.step === 2) return Boolean(paneValue("area"));
    if (state.step === 3) return Boolean(paneValue("job"));
    return true;
  }

  function updateWizardChrome() {
    const chrome = document.getElementById("wizard-chrome");
    if (chrome) chrome.hidden = confirmState && !confirmState.hidden;
    document.querySelectorAll(".wizard-pane").forEach((pane) => {
      pane.classList.toggle("is-active", Number(pane.dataset.pane) === state.step);
    });
    document.querySelectorAll("[data-step-dot]").forEach((dot) => {
      const n = Number(dot.getAttribute("data-step-dot"));
      dot.classList.toggle("is-active", n === state.step);
      dot.classList.toggle("is-done", n < state.step);
    });
    stepLabel.textContent = t("stepLabel").replace("{n}", String(state.step));
    backBtn.hidden = state.step === 1;
    nextBtn.hidden = state.step === 4;
    submitBtn.hidden = state.step !== 4;
  }

  function readForm() {
    const data = new FormData(form);
    return {
      space: String(data.get("space") || ""),
      area: String(data.get("area") || ""),
      job: String(data.get("job") || ""),
      name: String(data.get("name") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      zone: String(data.get("zone") || "").trim(),
      details: String(data.get("details") || "").trim()
    };
  }

  function validPhone(phone) {
    const digits = phone.replace(/\D/g, "");
    return digits.length >= 9 && digits.length <= 15;
  }

  function buildMessage(values) {
    const labels = copy[state.lang].labels;
    const lines = [
      t("waIntro"),
      `${labels.space}: ${labels[values.space] || values.space}`,
      `${labels.area}: ${labels[values.area] || values.area}`,
      `${labels.job}: ${labels[values.job] || values.job}`,
      `${labels.name}: ${values.name}`,
      `${labels.phone}: ${values.phone}`,
      `${labels.zone}: ${values.zone}`
    ];
    if (values.details) lines.push(`${labels.details}: ${values.details}`);
    return lines.join("\n");
  }

  function waLink(message) {
    return `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(message)}`;
  }

  function resetWizard() {
    form.reset();
    form.hidden = false;
    confirmState.hidden = true;
    state.step = 1;
    showError("");
    updateWizardChrome();
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  nextBtn.addEventListener("click", () => {
    if (!currentPaneValid()) {
      showError(t("errChoice"));
      return;
    }
    showError("");
    state.step = Math.min(4, state.step + 1);
    updateWizardChrome();
  });

  backBtn.addEventListener("click", () => {
    showError("");
    state.step = Math.max(1, state.step - 1);
    updateWizardChrome();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = readForm();
    if (!values.name || !values.phone || !values.zone) {
      showError(t("errFields"));
      return;
    }
    if (!validPhone(values.phone)) {
      showError(t("errPhone"));
      return;
    }
    const message = buildMessage(values);
    confirmPreview.textContent = message;
    confirmWa.href = waLink(message);
    form.hidden = true;
    confirmState.hidden = false;
    showError("");
    updateWizardChrome();
  });

  document.getElementById("confirm-reset").addEventListener("click", resetWizard);

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  applyLanguage(state.lang);
  updateWizardChrome();
})();
