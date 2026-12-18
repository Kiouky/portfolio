document.documentElement.classList.add("js-enabled");

const root = document.documentElement;
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
const reducedMotion = () => motionQuery.matches || root.dataset.motion === "reduce";

/* ------------------------------------------------------------------
   Contenu des projets (fenêtre de détail)
   Pour ajouter un projet : une carte dans index.html avec data-project="cle",
   puis une entrée "cle" ici.
------------------------------------------------------------------ */
const PROJECTS = {
  windows: {
    kicker: "Lab systèmes · Windows Server",
    title: "Administration Windows",
    lead: "Mise en place d’un domaine Active Directory en environnement de test : création de la structure, des comptes et des règles qui s’appliquent aux postes.",
    done: [
      "Installation de Windows Server et promotion en contrôleur de domaine",
      "Organisation en unités d’organisation, utilisateurs et groupes",
      "Configuration du DNS du domaine",
      "Création et test de stratégies de groupe (GPO)",
    ],
    skills: ["Windows Server", "AD DS", "DNS", "GPO", "Documentation"],
    links: [],
  },
  malaware: {
    kicker: "Projet de groupe · Cybersécurité · Web",
    title: "MalAware",
    lead: "Site de prévention en français pour comprendre comment un trojan, un keylogger et un ransomware piègent leurs victimes, et comment s’en protéger. Pensé pour deux publics : les curieux qui veulent voir l’attaque, et les prudents qui veulent apprendre à l’éviter.",
    done: [
      "Trois fiches : vecteur, mécanisme, impact, protection, « si cela vous arrive »",
      "Trois démos interactives : écran de la victime et écran de l’attaquant côte à côte",
      "Réglages qui changent l’issue (antivirus, double authentification, sauvegarde) et bouton de réinitialisation",
      "Avertissement éthique sur chaque page : aucun code malveillant, aucune donnée collectée",
      "Respect d’un cahier des charges (fonctions F1 à F6) et d’une charte graphique",
    ],
    skills: ["HTML", "CSS", "JavaScript", "Cybersécurité", "Sensibilisation", "Travail en équipe", "Git"],
    links: [
      { label: "Voir le site", href: "https://kiouky.github.io/Malaware/" },
      { label: "Code sur GitHub", href: "https://github.com/Kiouky/Malaware" },
      { label: "Voir l’aperçu interactif", href: "#malaware", internal: true },
    ],
  },
  support: {
    kicker: "Services informatiques · Support",
    title: "Assistance utilisateur",
    lead: "Mise en situation de support : prendre en charge une demande, diagnostiquer l’incident, le résoudre et laisser une trace claire pour la suite.",
    done: [
      "Prise en charge et qualification des demandes",
      "Diagnostic méthodique des incidents",
      "Résolution et explication à l’utilisateur",
      "Rédaction de procédures réutilisables",
    ],
    skills: ["Support", "Diagnostic", "Communication", "Documentation"],
    links: [],
  },
  tickets: {
    kicker: "Support · Expérience professionnelle",
    title: "Gestion de tickets",
    lead: "J’ai déjà géré des tickets d’utilisateurs dans un cadre professionnel, de l’ouverture de la demande à sa clôture, avec un suivi clair pour l’utilisateur.",
    done: [
      "Réception et prise en charge des tickets des utilisateurs",
      "Qualification de chaque demande et choix de sa priorité",
      "Résolution, ou transmission au bon interlocuteur",
      "Suivi et échanges avec l’utilisateur jusqu’à la clôture du ticket",
    ],
    skills: ["Gestion de tickets", "Support", "Priorisation", "Communication"],
    links: [],
  },
  veille: {
    kicker: "Veille technologique",
    title: "Comment je m’informe",
    lead: "Je suis l’actualité du numérique pour rester au courant des nouveautés et des évolutions de mon domaine.",
    done: [
      "Réseaux sociaux : je suis abonné à des comptes d’actualité numérique",
      "Feedly : les flux RSS de médias spécialisés et de sources officielles",
      "Google Alertes : des alertes sur des mots-clés qui m’intéressent",
      "Tri des articles par thème, avec la source et mon analyse",
      "Sujet approfondi : l’algorithme des réseaux sociaux (présentation orale et synthèse)",
    ],
    skills: ["Veille", "Recherche d’information", "Esprit critique", "Synthèse"],
    links: [],
  },
};

/* ------------------------------------------------------------------
   Apparition au défilement
------------------------------------------------------------------ */
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

/* ------------------------------------------------------------------
   Menu mobile
------------------------------------------------------------------ */
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  mainNav.classList.toggle("is-open", open);
}

menuToggle.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
  setPanel(false);
});
mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

/* ------------------------------------------------------------------
   Personnalisation : thème, accent, animations
------------------------------------------------------------------ */
const PREFS_KEY = "portfolio-prefs";
const DEFAULT_PREFS = { theme: "dark", accent: "rouge", motion: "full" };
const ACCENTS = ["rouge", "cyan", "violet", "vert", "orange"];
const panel = document.getElementById("customize-panel");
const panelToggle = document.querySelector(".customize-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function readPrefs() {
  try {
    return { ...DEFAULT_PREFS, ...JSON.parse(localStorage.getItem(PREFS_KEY) || "{}") };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

function applyPrefs(prefs, save = true) {
  root.dataset.theme = prefs.theme;
  root.dataset.accent = prefs.accent;
  root.dataset.motion = prefs.motion;
  try {
    if (save) localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    /* stockage indisponible : les réglages valent pour la visite en cours */
  }
  panel.querySelectorAll("input[type=radio]").forEach((input) => {
    input.checked = prefs[input.name] === input.value;
  });
  const isDark = prefs.theme === "dark" || (prefs.theme === "auto" && darkQuery.matches);
  themeMeta.setAttribute("content", isDark ? "#121211" : "#f5f4f0");
}

function setPref(name, value) {
  const prefs = readPrefs();
  prefs[name] = value;
  applyPrefs(prefs);
}

function setPanel(open) {
  panel.hidden = !open;
  panelToggle.setAttribute("aria-expanded", String(open));
  if (open) {
    setMenu(false);
    (panel.querySelector("input:checked") || panel.querySelector("input")).focus();
  }
}

applyPrefs(readPrefs(), false);
darkQuery.addEventListener("change", () => applyPrefs(readPrefs(), false));

panelToggle.addEventListener("click", () => setPanel(panel.hidden));
panel.querySelector(".customize-panel__close").addEventListener("click", () => {
  setPanel(false);
  panelToggle.focus();
});
panel.addEventListener("change", (event) => {
  if (event.target.matches("input[type=radio]")) setPref(event.target.name, event.target.value);
});
panel.querySelector(".pref-reset").addEventListener("click", () => applyPrefs({ ...DEFAULT_PREFS }));

document.addEventListener("click", (event) => {
  if (!panel.hidden && !panel.contains(event.target) && !panelToggle.contains(event.target)) setPanel(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !panel.hidden) {
    setPanel(false);
    panelToggle.focus();
  }
});

/* ------------------------------------------------------------------
   Barre de progression de lecture
------------------------------------------------------------------ */
const progressBar = document.querySelector(".scroll-progress span");
let progressTicking = false;

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  progressTicking = false;
}
window.addEventListener(
  "scroll",
  () => {
    if (!progressTicking) {
      progressTicking = true;
      requestAnimationFrame(updateProgress);
    }
  },
  { passive: true },
);
updateProgress();

/* ------------------------------------------------------------------
   Visuel d'accueil : léger suivi du pointeur (mouvement amorti, sans rebond)
------------------------------------------------------------------ */
const heroArt = document.querySelector(".hero-art");
if (heroArt && window.matchMedia("(hover: hover)").matches) {
  const target = { x: 0, y: 0 };
  const current = { x: 0, y: 0 };
  let raf = null;

  const step = () => {
    current.x += (target.x - current.x) * 0.08;
    current.y += (target.y - current.y) * 0.08;
    heroArt.style.setProperty("--mx", current.x.toFixed(3));
    heroArt.style.setProperty("--my", current.y.toFixed(3));
    if (Math.abs(target.x - current.x) > 0.001 || Math.abs(target.y - current.y) > 0.001) {
      raf = requestAnimationFrame(step);
    } else {
      raf = null;
    }
  };
  const kick = () => {
    if (!raf) raf = requestAnimationFrame(step);
  };

  heroArt.addEventListener("pointermove", (event) => {
    if (reducedMotion()) return;
    const rect = heroArt.getBoundingClientRect();
    target.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    target.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    kick();
  });
  heroArt.addEventListener("pointerleave", () => {
    target.x = 0;
    target.y = 0;
    kick();
  });
}

/* ------------------------------------------------------------------
   La boule rouge : on l'attrape, on la lance, on la pousse d'un coup de souris
------------------------------------------------------------------ */
const orb = heroArt && heroArt.querySelector(".hero-art__shape--orb");
if (orb) {
  const FRICTION = 0.985; // perte de vitesse par image
  const WALL = 0.5; // énergie gardée contre un bord
  const MAX_SPEED = 45;
  const ball = { x: 0, y: 0, vx: 0, vy: 0, size: 0 };
  const box = { w: 0, h: 0 };
  const pointer = { x: 0, y: 0, t: 0 };
  let dragging = false;
  let grab = { x: 0, y: 0 };
  let raf = null;
  let prevTime = 0;

  const local = (event) => {
    const rect = heroArt.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };
  const measure = () => {
    box.w = heroArt.clientWidth;
    box.h = heroArt.clientHeight;
    ball.size = orb.offsetWidth;
  };
  const clamp = () => {
    ball.x = Math.min(Math.max(ball.x, 0), box.w - ball.size);
    ball.y = Math.min(Math.max(ball.y, 0), box.h - ball.size);
  };
  const capSpeed = () => {
    const speed = Math.hypot(ball.vx, ball.vy);
    if (speed > MAX_SPEED) {
      ball.vx *= MAX_SPEED / speed;
      ball.vy *= MAX_SPEED / speed;
    }
  };
  const render = () => {
    orb.style.transform = `translate3d(${ball.x.toFixed(1)}px, ${ball.y.toFixed(1)}px, 0)`;
  };

  // Sa place : le O de « SIO »
  const slot = heroArt.querySelector(".hero-art__slot");
  const home = { x: 0, y: 0 };
  let homing = false; // la boule glisse vers sa place
  let atHome = true;
  const measureHome = () => {
    const a = heroArt.getBoundingClientRect();
    const s = slot.getBoundingClientRect();
    home.x = s.left - a.left;
    home.y = s.top - a.top;
  };
  const distHome = () => Math.hypot(ball.x - home.x, ball.y - home.y);
  const goHome = () => {
    homing = true;
    ball.vx = 0;
    ball.vy = 0;
    start();
  };

  const step = (time) => {
    const dt = prevTime ? Math.min(time - prevTime, 40) / 16.667 : 1;
    prevTime = time;
    if (!dragging && homing) {
      // approche amortie, sans dépasser la cible
      const k = reducedMotion() ? 1 : 1 - Math.pow(0.84, dt);
      ball.x += (home.x - ball.x) * k;
      ball.y += (home.y - ball.y) * k;
      if (distHome() < 0.3) {
        ball.x = home.x;
        ball.y = home.y;
        homing = false;
        atHome = true;
      }
    } else if (!dragging) {
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      const keep = Math.pow(FRICTION, dt);
      ball.vx *= keep;
      ball.vy *= keep;
      const maxX = box.w - ball.size;
      const maxY = box.h - ball.size;
      if (ball.x < 0) { ball.x = 0; ball.vx = Math.abs(ball.vx) * WALL; }
      if (ball.x > maxX) { ball.x = maxX; ball.vx = -Math.abs(ball.vx) * WALL; }
      if (ball.y < 0) { ball.y = 0; ball.vy = Math.abs(ball.vy) * WALL; }
      if (ball.y > maxY) { ball.y = maxY; ball.vy = -Math.abs(ball.vy) * WALL; }
      // presque arrêtée près de sa place : elle s'y range
      if (Math.hypot(ball.vx, ball.vy) < 1.5 && distHome() < ball.size * 0.6) homing = true;
    }
    render();
    if (dragging || homing || Math.hypot(ball.vx, ball.vy) > 0.05) {
      raf = requestAnimationFrame(step);
    } else {
      raf = null;
      prevTime = 0;
    }
  };
  const start = () => {
    if (!raf) raf = requestAnimationFrame(step);
  };

  // Au départ, la boule est à sa place
  const placeAtHome = () => {
    measure();
    measureHome();
    if (atHome) {
      ball.x = home.x;
      ball.y = home.y;
    }
    clamp();
    render();
  };
  heroArt.classList.add("is-playable");
  placeAtHome();
  new ResizeObserver(placeAtHome).observe(heroArt);
  if (document.fonts) document.fonts.ready.then(placeAtHome); // la police change la largeur de « SI »

  // Double-clic sur le cadre : la boule retourne à sa place
  heroArt.addEventListener("dblclick", goHome);

  orb.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    try {
      orb.setPointerCapture(event.pointerId);
    } catch {
      /* pointeur déjà relâché */
    }
    const p = local(event);
    dragging = true;
    homing = false;
    atHome = false;
    grab = { x: p.x - ball.x, y: p.y - ball.y };
    ball.vx = 0;
    ball.vy = 0;
    Object.assign(pointer, p, { t: event.timeStamp });
    heroArt.classList.add("is-grabbing");
    start();
  });

  orb.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    const p = local(event);
    const frames = Math.max((event.timeStamp - pointer.t) / 16.667, 0.5);
    const prevX = ball.x;
    const prevY = ball.y;
    ball.x = p.x - grab.x;
    ball.y = p.y - grab.y;
    clamp();
    render();
    // vitesse lissée, reprise au moment du lâcher
    ball.vx = ball.vx * 0.5 + ((ball.x - prevX) / frames) * 0.5;
    ball.vy = ball.vy * 0.5 + ((ball.y - prevY) / frames) * 0.5;
    Object.assign(pointer, p, { t: event.timeStamp });
  });

  const release = (event) => {
    if (!dragging) return;
    dragging = false;
    heroArt.classList.remove("is-grabbing");
    // immobile depuis un moment avant le lâcher : la boule reste en place
    if (event.timeStamp - pointer.t > 80 || reducedMotion()) {
      ball.vx = 0;
      ball.vy = 0;
    }
    capSpeed();
    start();
  };
  orb.addEventListener("pointerup", release);
  orb.addEventListener("pointercancel", release);

  // Un passage rapide de la souris sur la boule la pousse
  const swipe = { x: 0, y: 0, t: 0 };
  heroArt.addEventListener("pointermove", (event) => {
    const p = local(event);
    const frames = Math.max((event.timeStamp - swipe.t) / 16.667, 0.5);
    const vx = (p.x - swipe.x) / frames;
    const vy = (p.y - swipe.y) / frames;
    Object.assign(swipe, p, { t: event.timeStamp });
    if (dragging || event.pointerType !== "mouse" || reducedMotion()) return;

    const r = ball.size / 2;
    const cx = ball.x + r;
    const cy = ball.y + r;
    const dist = Math.hypot(cx - p.x, cy - p.y);
    const speed = Math.hypot(vx, vy);
    if (dist < r && speed > 6) {
      homing = false;
      atHome = false;
      ball.vx += vx * 0.7;
      ball.vy += vy * 0.7;
      capSpeed();
      start();
    }
  });
}

/* ------------------------------------------------------------------
   Filtres des projets
------------------------------------------------------------------ */
const grid = document.querySelector(".project-grid");
const cards = [...grid.querySelectorAll(".project-card")];
const filterButtons = document.querySelectorAll("[data-filter]");
const emptyMessage = document.querySelector(".filters__empty");

const cardMatches = (card, filter) => filter === "tous" || card.dataset.tags.split(" ").includes(filter);

document.querySelectorAll("[data-count]").forEach((badge) => {
  badge.textContent = cards.filter((card) => cardMatches(card, badge.dataset.count)).length;
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
    grid.classList.toggle("is-filtered", filter !== "tous");

    let visible = 0;
    cards.forEach((card) => {
      const show = cardMatches(card, filter);
      card.hidden = !show;
      card.classList.remove("is-entering");
      if (show) {
        visible += 1;
        card.classList.add("is-visible");
        void card.offsetWidth; // relance l'animation d'entrée
        card.classList.add("is-entering");
      }
    });
    emptyMessage.hidden = visible > 0;
  });
});

/* ------------------------------------------------------------------
   Fenêtre de détail d'un projet
------------------------------------------------------------------ */
const dialog = document.querySelector(".project-dialog");
const dialogParts = {
  head: dialog.querySelector("[data-dialog-head]"),
  kicker: dialog.querySelector("[data-dialog-kicker]"),
  title: dialog.querySelector("[data-dialog-title]"),
  lead: dialog.querySelector("[data-dialog-lead]"),
  done: dialog.querySelector("[data-dialog-done]"),
  skills: dialog.querySelector("[data-dialog-skills]"),
  links: dialog.querySelector("[data-dialog-links]"),
};

function fillList(list, items) {
  list.replaceChildren(
    ...items.map((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      return li;
    }),
  );
}

function openProject(key) {
  const project = PROJECTS[key];
  if (!project) return;
  dialog.dataset.project = key;
  dialogParts.kicker.textContent = project.kicker;
  dialogParts.title.textContent = project.title;
  dialogParts.lead.textContent = project.lead;
  fillList(dialogParts.done, project.done);
  fillList(dialogParts.skills, project.skills);
  dialogParts.links.replaceChildren(
    ...project.links.map((link) => {
      const a = document.createElement("a");
      a.className = "text-link";
      a.href = link.href;
      a.innerHTML = `${link.label} <span aria-hidden="true">${link.internal ? "↓" : "↗"}</span>`;
      if (link.internal) {
        a.addEventListener("click", () => dialog.close());
      } else {
        a.target = "_blank";
        a.rel = "noopener";
      }
      return a;
    }),
  );
  dialogParts.links.hidden = project.links.length === 0;
  dialog.showModal();
}

cards.forEach((card) => {
  card.setAttribute("aria-haspopup", "dialog");
  card.addEventListener("click", (event) => {
    event.preventDefault();
    openProject(card.dataset.project);
  });
});
document.querySelectorAll("[data-open-project]").forEach((button) => {
  button.addEventListener("click", () => openProject(button.dataset.openProject));
});
dialog.querySelector("[data-dialog-close]").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close(); // clic sur le fond
});

/* ------------------------------------------------------------------
   Aperçu interactif MalAware
   (déroulés fictifs ; les adresses IP sont des plages de documentation)
------------------------------------------------------------------ */
const MW = {
  trojan: {
    url: "trojan-demo",
    family: "Accès à distance",
    title: "Trojan",
    desc: "Un faux programme utile qui ouvre en secret une porte à l’attaquant.",
    setting: "Antivirus à jour",
    common: ["Téléchargement de « lecteur-video-pro.exe » sur un site non officiel", "La victime lance l’installation"],
    off: { steps: ["Une porte dérobée s’ouvre vers 203.0.113.24", "L’attaquant voit l’écran et les fichiers"], result: "Attaque réussie : l’attaquant a pris la main.", safe: false },
    on: { steps: ["L’antivirus détecte un composant caché", "Le fichier est placé en quarantaine"], result: "Attaque bloquée : rien n’a été installé.", safe: true },
  },
  keylogger: {
    url: "keylogger-demo",
    family: "Espionnage",
    title: "Keylogger",
    desc: "Un espion qui enregistre chaque touche que vous tapez, mots de passe compris.",
    setting: "Double authentification",
    common: ["Installation de l’extension « Promo-Clavier »", "Connexion à la messagerie : m•••••••• enregistré"],
    off: { steps: ["Identifiants envoyés à l’attaquant", "Connexion de l’attaquant depuis 198.51.100.7"], result: "Compte compromis : l’attaquant lit les messages.", safe: false },
    on: { steps: ["Identifiants envoyés à l’attaquant", "Connexion refusée : code de vérification requis"], result: "Compte protégé : le mot de passe seul ne suffit pas.", safe: true },
  },
  ransomware: {
    url: "ransomware-demo",
    family: "Extorsion",
    title: "Ransomware",
    desc: "Un rançongiciel qui verrouille vos fichiers et réclame de l’argent.",
    setting: "Sauvegarde hors ligne",
    common: ["Ouverture de la pièce jointe « facture_novembre.zip »", "Chiffrement en cours : 248 fichiers verrouillés"],
    off: { steps: ["Une demande de rançon s’affiche", "Aucune copie des fichiers n’existe"], result: "Fichiers perdus : il ne reste que la rançon.", safe: false },
    on: { steps: ["La machine est nettoyée", "Restauration depuis la sauvegarde hors ligne"], result: "Fichiers restaurés, sans payer la rançon.", safe: true },
  },
};

const mw = {
  tabs: [...document.querySelectorAll("[data-mw-tab]")],
  url: document.querySelector("[data-mw-url]"),
  family: document.querySelector("[data-mw-family]"),
  title: document.querySelector("[data-mw-title]"),
  desc: document.querySelector("[data-mw-desc]"),
  setting: document.querySelector("[data-mw-setting]"),
  settingLabel: document.querySelector("[data-mw-setting-label]"),
  run: document.querySelector("[data-mw-run]"),
  reset: document.querySelector("[data-mw-reset]"),
  log: document.querySelector("[data-mw-log]"),
  current: "trojan",
  timers: [],
};

function mwClearTimers() {
  mw.timers.forEach(clearTimeout);
  mw.timers = [];
}

function mwIdle() {
  mwClearTimers();
  mw.run.disabled = false;
  const li = document.createElement("li");
  li.className = "mw-log__idle";
  li.textContent = "Choisissez un réglage puis lancez la démo.";
  mw.log.replaceChildren(li);
}

function mwSelect(key, focus = false) {
  const data = MW[key];
  mw.current = key;
  mw.tabs.forEach((tab) => {
    const active = tab.dataset.mwTab === key;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    if (active && focus) tab.focus();
  });
  mw.url.textContent = data.url;
  mw.family.textContent = data.family;
  mw.title.textContent = data.title;
  mw.desc.textContent = data.desc;
  mw.settingLabel.textContent = data.setting;
  mw.setting.checked = false;
  mwIdle();
}

function mwRun() {
  const data = MW[mw.current];
  const outcome = mw.setting.checked ? data.on : data.off;
  const lines = [...data.common, ...outcome.steps];
  const delay = reducedMotion() ? 0 : 520;
  mwClearTimers();
  mw.log.replaceChildren();
  mw.run.disabled = true;

  lines.forEach((text, i) => {
    mw.timers.push(
      setTimeout(() => {
        const li = document.createElement("li");
        li.innerHTML = `<span class="mw-log__time">00:0${i + 1}</span>`;
        li.append(document.createTextNode(text));
        mw.log.append(li);
      }, delay * i),
    );
  });
  mw.timers.push(
    setTimeout(() => {
      const li = document.createElement("li");
      li.className = `mw-log__result ${outcome.safe ? "is-safe" : "is-danger"}`;
      li.textContent = outcome.result;
      mw.log.append(li);
      mw.run.disabled = false;
      mw.run.textContent = "Relancer";
    }, delay * lines.length),
  );
}

mw.tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => mwSelect(tab.dataset.mwTab));
  tab.addEventListener("keydown", (event) => {
    const dir = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    const next = mw.tabs[(index + dir + mw.tabs.length) % mw.tabs.length];
    mwSelect(next.dataset.mwTab, true);
  });
});
mw.setting.addEventListener("change", () => {
  mwIdle();
  mw.run.textContent = "Lancer la démo";
});
mw.run.addEventListener("click", mwRun);
mw.reset.addEventListener("click", () => {
  mw.setting.checked = false;
  mw.run.textContent = "Lancer la démo";
  mwIdle();
});

/* ------------------------------------------------------------------
   Terminal
------------------------------------------------------------------ */
const term = {
  screen: document.querySelector("[data-term-screen]"),
  out: document.querySelector("[data-term-out]"),
  form: document.querySelector("[data-term-form]"),
  input: document.querySelector("[data-term-input]"),
  history: [],
  index: 0,
};

const THEME_WORDS = { clair: "light", sombre: "dark", systeme: "auto", système: "auto", light: "light", dark: "dark", auto: "auto" };

const COMMANDS = {
  aide: () => [
    "Commandes disponibles :",
    "  whoami         qui je suis",
    "  competences    ce que je sais faire",
    "  projets        la liste de mes projets",
    "  projet <nom>   ouvrir un projet (ex. projet malaware)",
    "  malaware       aller à l’aperçu de MalAware",
    "  theme <clair|sombre|systeme>",
    "  accent <rouge|cyan|violet|vert|orange>",
    "  contact        comment me joindre",
    "  effacer        vider le terminal",
  ],
  whoami: () => ["Alexis Tikhomiroff, étudiant en BTS SIO, option SISR.", "Systèmes, réseaux, cybersécurité et support utilisateur."],
  competences: () => [
    "Systèmes   Windows Server · Active Directory · DNS · GPO",
    "Réseaux    TCP/IP · VLAN · routage · diagnostic",
    "Sécurité   sensibilisation · bonnes pratiques",
    "Support    tickets · diagnostic · résolution · documentation",
    "Web        HTML · CSS · JavaScript · Git",
  ],
  projets: () => Object.entries(PROJECTS).map(([key, p]) => `  ${key.padEnd(10)} ${p.title}`).concat("Tapez « projet <nom> » pour ouvrir le détail."),
  projet: (arg) => {
    if (!PROJECTS[arg]) return [`Projet inconnu : ${arg || "(vide)"}. Tapez « projets » pour la liste.`];
    openProject(arg);
    return [`Ouverture de « ${PROJECTS[arg].title} »…`];
  },
  malaware: () => {
    document.getElementById("malaware").scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
    return ["Direction l’aperçu de MalAware."];
  },
  theme: (arg) => {
    const value = THEME_WORDS[arg];
    if (!value) return ["Usage : theme clair | sombre | systeme"];
    setPref("theme", value);
    return [`Thème : ${arg}.`];
  },
  accent: (arg) => {
    if (!ACCENTS.includes(arg)) return [`Usage : accent ${ACCENTS.join(" | ")}`];
    setPref("accent", arg);
    return [`Couleur d’accent : ${arg}.`];
  },
  contact: () => ["Écrivez-moi : alexistikhomiroff@gmail.com", "Ou descendez jusqu’à la section Contact."],
  effacer: () => {
    term.out.replaceChildren();
    return [];
  },
};
COMMANDS.help = COMMANDS.aide;
COMMANDS.clear = COMMANDS.effacer;
COMMANDS["compétences"] = COMMANDS.competences;

function termPrint(lines, className) {
  lines.forEach((text) => {
    const li = document.createElement("li");
    if (className) li.className = className;
    li.textContent = text;
    term.out.append(li);
  });
  term.screen.scrollTop = term.screen.scrollHeight;
}

function termRun(raw) {
  const line = raw.trim();
  if (!line) return;
  term.history.push(line);
  term.index = term.history.length;
  termPrint([`visiteur@portfolio:~$ ${line}`], "terminal__echo");
  const [name, ...rest] = line.toLowerCase().split(/\s+/);
  const command = COMMANDS[name];
  termPrint(command ? command(rest.join(" ")) : [`Commande introuvable : ${name}. Tapez « aide ».`]);
}

term.form.addEventListener("submit", (event) => {
  event.preventDefault();
  termRun(term.input.value);
  term.input.value = "";
});
term.input.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp" && term.index > 0) {
    term.index -= 1;
  } else if (event.key === "ArrowDown" && term.index < term.history.length) {
    term.index += 1;
  } else {
    return;
  }
  event.preventDefault();
  term.input.value = term.history[term.index] || "";
});
term.screen.addEventListener("click", () => term.input.focus({ preventScroll: true }));
document.querySelectorAll("[data-cmd]").forEach((chip) => {
  chip.addEventListener("click", () => termRun(chip.dataset.cmd));
});

/* ------------------------------------------------------------------
   Contact : copier l'adresse
------------------------------------------------------------------ */
const emailLink = document.querySelector("[data-email]");
const copyFeedback = document.querySelector("[data-copy-feedback]");
let copyTimer = null;

document.querySelector("[data-copy-email]").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(emailLink.dataset.email);
    copyFeedback.textContent = "Adresse copiée.";
  } catch {
    copyFeedback.textContent = emailLink.dataset.email;
  }
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => (copyFeedback.textContent = ""), 2600);
});

document.querySelector("[data-year]").textContent = new Date().getFullYear();
