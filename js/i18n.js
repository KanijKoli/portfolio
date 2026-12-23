/*
  Language switch (English / German).
  - Every translatable element has data-i18n="key" (its inner HTML is replaced).
  - Attributes use data-i18n-attr="attribute:key; attribute2:key2".
  - The visitor's choice is saved in localStorage and shared by all pages.
  To edit text, change it in BOTH the `en` and `de` blocks below.
*/
(() => {
  const T = {
    en: {
      /* ----- Shared ----- */
      "meta.title": "Kanij Fatema — UI/UX & Product Designer in Germany",
      "meta.desc": "Kanij Fatema is a UI/UX and product designer based in Germany. 4+ years designing healthcare, fintech, sports and SaaS products for web, iOS and Android.",
      "lang.label": "Language",
      "skip": "Skip to content",
      "nav.work": "Work",
      "nav.about": "About",
      "nav.process": "Process",
      "nav.experience": "Experience",
      "nav.cta": "Let's talk",
      "nav.clock": "Local time in Germany",
      "contact.copied": "Copied to clipboard ✓",
      "so.email": "Email",
      "so.cv": "CV (PDF)",
      "foot.made": "Kanij Fatema · Designed &amp; coded with care in Germany",
      "foot.top": "Back to top ↑",
      "cur.scroll": "Scroll",
      "cur.pdf": "PDF",
      "cur.visit": "Visit",
      "cur.copy": "Copy",
      "cur.drag": "Drag",
      "hero.hi": "Hi, I'm <em>Kanij</em>",
      "stat.years": "years designing products",
      "stat.industries": "industries healthcare, banking, sport, energy, HR",
      "stat.platforms": "platforms web, iOS, Android",

      /* ----- Home ----- */
      "hero.status": "Based in Germany · Open to work",
      "hero.intro": "UI/UX & Product Designer | User-Centered Design | Figma | Design Systems",
      "hero.cta1": 'See the work <span aria-hidden="true">↓</span>',
      "hero.cta2": "Download CV",

      "mq.research": "UX Research",
      "mq.product": "Product Design",
      "mq.systems": "Design Systems",
      "mq.proto": "Prototyping",
      "mq.dash": "Dashboards",
      "mq.mobile": "Mobile Apps",
      "mq.testing": "Usability Testing",

      "work.eyebrow": "Selected work",
      "cs.role": "Role",
      "cs.roleV": "UI/UX Designer",
      "cs.plat": "Platforms",
      "cs.year": "Year",
      "cs.visit": 'Visit live site <span aria-hidden="true">↗</span>',
      "cs.now": "2024 — Now",
      "plat.all": "Web · iOS · Android",
      "plat.web": "Web · iOS · Android",
      "p1": "Healthcare ERP",
      "p1d": "Streamlines care home operations with an integrated platform for care planning, staff management, medication, and compliance, helping improve efficiency and resident care.",
      "p1tags": "<li>Healthcare</li><li>ERP</li><li>Dashboards</li><li>Mobile app</li>",
      "p2": "Live results platform",
      "p2d": "Delivers live sports coverage, event highlights, and on-demand videos, featuring international competitions and athlete performances for sports fans worldwide.",
      "p2tags": "<li>Sport</li><li>Live data</li><li>Responsive web</li>",
      "p3": "Banking &amp; remittance website",
      "p3d": "Provides a digital banking experience focused on international financial services, trade finance, payment solutions, and business banking support.",
      "p3tags": "<li>Banking</li><li>Regulated</li><li>Website</li>",
      "p4": "AI Agent Platform",
      "p4d": "Connects AI agents and human expertise to automate business operations, simplify workflows, and improve productivity across different business functions.",
      "p4tags": "<li>SaaS</li><li>Operations</li><li>Dashboard</li>",

      "process.eyebrow": "Process",
      "s1.t": "Understand",
      "s1.p": "Stakeholder sessions, user interviews and a look at the data. I write down the problem before I draw anything.",
      "s2.t": "Structure",
      "s2.p": "Information architecture, user journeys and low-fi wireframes to agree on the flow while change is still cheap.",
      "s3.t": "Design",
      "s3.p": "High-fidelity UI built on a component system, with light/dark modes and accessibility checked from the start.",
      "s4.t": "Test &amp; hand over",
      "s4.p": "Usability tests with real users, then documented specs and prototypes so developers can build it right.",

      "exp.eyebrow": "Experience",

      "play.eyebrow": "Playground",
      "c1.tag": "Mobile · Case study",
      "c1.t": "Fitness App",
      "c1.p": "Workout tracking with personalised programs.",
      "c2.tag": "Web · Data",
      "c2.t": "Analytics Profile",
      "c2.p": "Consumer insights on a single page.",
      "c3.tag": "Dashboard",
      "c3.t": "Library Dashboard",
      "c3.p": "Managing loans, members and stock.",

      "contact.eyebrow": "Contact",

      /* ----- About (short section on the home page) ----- */
      "ab.eyebrow": "About",
      "stat.products": "products designed web &amp; mobile",
      "hero.aria": "Product design, built to ship.",
      "hero.l1": "Product design,",
      "hero.l2": 'built to <span class="swap" aria-hidden="true"><span>ship.</span><span>scale.</span><span>last.</span></span>',
      "work.title": "Built for <em>real people</em>",
      "play.title": "Concept <em>work</em>",
      "process.title": "Think first, <em>then design</em>",
      "contact.l1": "Have a product that",
      "contact.l2": "<em>needs design?</em>",

      "exp.title": "My story <em>so far</em>",
      "exp.now": "Now",
      "exp.prev": "Previous job",
      "exp.next": "Next job",
      "exp.tabs": "Jobs",
      "x1.when": "2024 — Now",
      "x1.sum": "Product design for international clients, from discovery workshops to developer hand-off.",
      "x1.list": "<li>Lead end-to-end UX/UI design for a multi-platform product ecosystem like mobile app, website, responsive web interfaces covering user flows, information architecture, wireframes, high-fidelity prototypes and developer-ready specifications.</li><li>Build and maintain a scalable Figma design system like reusable components, variables, typography and spacing guidelines that ensures brand consistency across app, web and marketing and accelerates design-to-development handoff.</li><li>Develop interactive prototypes with micro-interactions, transitions and interface states like hover, loading, empty, error to validate concepts with clients and stakeholders before engineering investment.</li><li>Collaborate daily with developers, product stakeholders and clients in agile sprints like stand-ups, sprint planning, design reviews to refine features, resolve usability pain points and balance user needs with technical feasibility, reducing development cycles by 15%.</li><li>Designed and launched a conversion-focused landing page with user-centered storytelling, clear visual hierarchy and strong calls to action, increasing product inquiries by 10% during the launch phase.</li><li>Experiment with AI-powered tools like Claude and Figma Make to prototype ideas quickly and explore interaction concepts, then refine details, states and micro-interactions by hand to maintain a high bar for craft and quality.</li>",
      "x2.when": "Aug 2024",
      "x2.sum": "Remote design for landing pages and apps in a cross-functional team.",
      "x2.list": "<li>Designed an accessibility-focused app following WCAG principles like high color contrast, readable typography, clear visual hierarchy with light and dark modes, prototyped in Figma and FigJam.</li><li>DCreated high-fidelity interfaces with animations, micro-interactions and parallax effects for landing pages and mobile apps, enhancing visual engagement and communicating interaction behavior to developers.</li><li>Facilitated client design workshops to translate business goals into user flows and wireframes, and documented design decisions and specifications for a smooth developer handover.</li><li>Collaborated with cross-functional teams like developers, project managers, clients to translate business requirements into user-centered designs, using Figma prototypes, annotated screens and design specs to keep delivery aligned and reduce rework.</li>",
      "x3.when": "Apr — Aug 2024",
      "x3.sum": "Hiring and pharmacy products, plus marketing design.",
      "x3.list": "<li>Redesigned the online hiring platform, streamlining registration and onboarding flows with simpler forms, clearer navigation and improved visual hierarchy, which increased user engagement and boosted registrations by 30%.</li><li>Designed a B2B pharmacy web platform like order tracking, transactions, dashboards, data tables, filters, forms simplifying complex workflows into clear step-by-step interfaces that improved user satisfaction and processing speed.</li><li>Produced wireframes, user flows and high-fidelity prototypes for web applications and worked with developers to ensure accurate, responsive implementation.</li><li>Created marketing assets including social media banners, that improved engagement by 25% over five months.</li>",
      "x4.when": "Jul — Dec 2022",
      "x4.sum": "Point-of-sale and web design for pharmacy retail.",
      "x4.list": "<li>Designed a pharmacy POS system covering billing, inventory management and reporting, translating requirements gathered from pharmacists into user flows, wireframes and high-fidelity interfaces.</li><li>Designed end-to-end workflows for sales, stock management and reporting, with clear navigation and searchable inventory, improving real-time inventory tracking and processing speed, contributing to 25% revenue growth.</li><li>Improved user satisfaction by 20% by designing clear, task-focused screens for high-frequency actions.</li>",
      "x5.when": "Oct 2021 — Apr 2022",
      "x5.sum": "Where it started: building apps in code.",
      "x5.list": "<li>Developed a cross-platform food delivery app using Flutter and REST APIs, implementing responsive UI from design specs across in iOS and Android for improving user satisfaction by 15%.</li><li>Optimized app flows and API integration for menu reducing order processing time by 20% and giving me a developer's view of feasibility, states and edge cases that now strengthens my design work.</li>",

      "ab.t": "Designer with an <em>engineer's mind</em>",
      "tl.design": "Design",
      "tl.nocode": "No-code",
      "tl.code": "Code",
      "ab.tools": "Tools",
      "ab.lang": "Languages",
      "lg.en": "English",
      "lg.bn": "Bangla",
      "lg.de": "German",
      "lg.native": "Native",
      "lg.learning": "A1",
      "ab.edu.t": "Education &amp; <em>courses</em>",
      "ed.bsc": "BSc, Computer Science &amp; Engineering",
      "ed.msc": "MSc, Computer Science for Digital Media",
      "ed.study": "Study",
      "ed.courses": "Courses",
      "ed.master": "Master",
      "ed.bachelor": "Bachelor",
      /* ----- Impressum ----- */
      "legal.back": "← Back",
      "im.h1": "Information according to § 5 DDG",
      "im.country": "Germany",
      "im.h2": "Contact",
      "im.h3": "Responsible for content",
      "im.same": "Kanij Fatema (address as above)",
      "im.doc": "Impressum — Kanij Fatema"
    },

    de: {
      /* ----- Shared ----- */
      "meta.title": "Kanij Fatema — UI/UX & Produktdesign in Deutschland",
      "meta.desc": "Kanij Fatema gestaltet seit über 4 Jahren digitale Produkte für Gesundheitswesen, Fintech, Sport und SaaS – für Web, iOS und Android. Ansässig in Deutschland.",
      "lang.label": "Sprache",
      "skip": "Zum Inhalt springen",
      "nav.work": "Projekte",
      "nav.about": "Über mich",
      "nav.process": "Prozess",
      "nav.experience": "Erfahrung",
      "nav.cta": "Kontakt",
      "nav.clock": "Ortszeit in Deutschland",
      "contact.copied": "In die Zwischenablage kopiert ✓",
      "so.email": "E-Mail",
      "so.cv": "Lebenslauf (PDF)",
      "foot.made": "Kanij Fatema · Mit Sorgfalt gestaltet &amp; programmiert in Deutschland",
      "foot.top": "Nach oben ↑",
      "cur.scroll": "Scrollen",
      "cur.pdf": "PDF",
      "cur.visit": "Ansehen",
      "cur.copy": "Kopieren",
      "cur.drag": "Zieh mich",
      "hero.hi": "Hallo, ich bin <em>Kanij</em>",
      "stat.years": "Jahre Produktdesign",
      "stat.industries": "Branchen: Gesundheitswesen | Bankwesen | Sport | Energie | Personalwesen (HR)",
      "stat.platforms": "Plattformen Web, iOS, Android",

      /* ----- Home ----- */
      "hero.status": "In Deutschland · Offen für neue Stellen",
      "hero.intro": "UI/UX- & Produktdesigner | Nutzerzentriertes Design | Figma | Designsysteme",
      "hero.cta1": 'Projekte ansehen <span aria-hidden="true">↓</span>',
      "hero.cta2": "Lebenslauf herunterladen",

      "mq.research": "UX-Research",
      "mq.product": "Produktdesign",
      "mq.systems": "Designsysteme",
      "mq.proto": "Prototyping",
      "mq.dash": "Dashboards",
      "mq.mobile": "Mobile Apps",
      "mq.testing": "Usability-Tests",

      "work.eyebrow": "Ausgewählte Projekte",
      "cs.role": "Rolle",
      "cs.roleV": "UI/UX Designer",
      "cs.plat": "Plattformen",
      "cs.year": "Jahr",
      "cs.visit": 'Live-Website ansehen <span aria-hidden="true">↗</span>',
      "cs.now": "2024 — heute",
      "plat.all": "Web · iOS · Android",
      "plat.web": "Web",
      "p1": "Healthcare-ERP",
      "p1d": "Ein ERP für das Gesundheitswesen mit acht Modulen, gestaltet als ein einheitliches System für Web, iOS und Android – mit denselben Mustern auf jedem Screen und Gerät.",
      "p1tags": "<li>Gesundheitswesen</li><li>ERP</li><li>Dashboards</li><li>Mobile App</li>",
      "p2": "Live-Ergebnisplattform",
      "p2d": "Die offizielle Live-Ergebnisplattform der World Games 2025 in Chengdu: Ergebnisse, Zeitpläne und Tabellen vieler Sportarten, für Fans und Medien in Echtzeit leicht zu verfolgen.",
      "p2tags": "<li>Sport</li><li>Live-Daten</li><li>Responsive Web</li>",
      "p3": "Website für Banking &amp; Überweisungen",
      "p3d": "Die Website einer in Großbritannien regulierten Bank für Banking und Auslandsüberweisungen. Klare Struktur für Produkte, Kurse und Pflichtinformationen, denen Kunden vertrauen müssen.",
      "p3tags": "<li>Banking</li><li>Reguliert</li><li>Website</li>",
      "p4": "Operations-Dashboard",
      "p4d": "Dashboard-Design für eine Operations-Plattform: komplexe Betriebsdaten werden zu Ansichten, die Teams schnell erfassen und nutzen können.",
      "p4tags": "<li>SaaS</li><li>Operations</li><li>Dashboard</li>",

      "process.eyebrow": "Prozess",
      "s1.t": "Verstehen",
      "s1.p": "Stakeholder-Gespräche, Nutzerinterviews und ein Blick in die Daten. Ich formuliere das Problem, bevor ich etwas zeichne.",
      "s2.t": "Strukturieren",
      "s2.p": "Informationsarchitektur, User Journeys und Low-Fi-Wireframes, um den Ablauf abzustimmen, solange Änderungen noch günstig sind.",
      "s3.t": "Gestalten",
      "s3.p": "High-Fidelity-UI auf Basis eines Komponentensystems, mit Light- und Dark-Mode und Barrierefreiheit von Anfang an.",
      "s4.t": "Testen &amp; übergeben",
      "s4.p": "Usability-Tests mit echten Nutzern, danach dokumentierte Specs und Prototypen, damit das Entwicklungsteam es richtig umsetzt.",

      "exp.eyebrow": "Erfahrung",

      "play.eyebrow": "Spielwiese",
      "c1.tag": "Mobil · Fallstudie",
      "c1.t": "Fitness-App",
      "c1.p": "Trainings-Tracking mit personalisierten Programmen.",
      "c2.tag": "Web · Daten",
      "c2.t": "Analyse-Profil",
      "c2.p": "Kundeneinblicke auf einer einzigen Seite.",
      "c3.tag": "Dashboard",
      "c3.t": "Bibliotheks-Dashboard",
      "c3.p": "Ausleihen, Mitglieder und Bestand verwalten.",

      "contact.eyebrow": "Kontakt",

      /* ----- About (short section on the home page) ----- */
      "ab.eyebrow": "Über mich",
      "stat.products": "gestaltete Produkte Web &amp; Mobile",
      "hero.aria": "Produktdesign, das live geht.",
      "hero.l1": "Produktdesign, das",
      "hero.l2": '<span class="swap" aria-hidden="true"><span>live geht.</span><span>mitwächst.</span><span>bleibt.</span></span>',
      "work.title": "Gemacht für <em>echte Menschen</em>",
      "play.title": "Konzept<em>arbeiten</em>",
      "process.title": "Erst denken, <em>dann gestalten</em>",
      "contact.l1": "Ihr Produkt braucht",
      "contact.l2": "<em>Design?</em>",

      "exp.title": "Mein Weg <em>bisher</em>",
      "exp.now": "Heute",
      "exp.prev": "Vorherige Station",
      "exp.next": "Nächste Station",
      "exp.tabs": "Stationen",
      "x1.when": "2024 — heute",
      "x1.sum": "Produktdesign für internationale Kunden – vom Discovery-Workshop bis zur Übergabe an die Entwicklung.",
      "x1.list": "<li>Verantwortlich für das ganzheitliche UX/UI-Design einer plattformübergreifenden Produktlandschaft, einschließlich mobiler Apps, Websites und responsiver Weboberflächen. Konzeption und Gestaltung von User Flows, Informationsarchitekturen, Wireframes, High-Fidelity-Prototypen und entwicklungsfertigen Designspezifikationen.</li><li>Aufbau und Pflege eines skalierbaren Figma-Designsystems mit wiederverwendbaren Komponenten, Variablen sowie Richtlinien für Typografie und Abstände. Sicherstellung eines konsistenten Markenauftritts über App, Web und Marketing hinweg sowie Optimierung der Übergabe an die Entwicklung.</li><li>Entwicklung interaktiver Prototypen mit Microinteractions, Übergängen und verschiedenen UI-Zuständen wie Hover, Loading, Empty und Error, um Designkonzepte frühzeitig mit Kunden und Stakeholdern zu validieren und Entwicklungsaufwände zu reduzieren.</li><li>Enge tägliche Zusammenarbeit mit Entwicklern, Product Stakeholdern und Kunden im Rahmen agiler Sprints, einschließlich Daily Stand-ups, Sprint Planning und Design Reviews. Kontinuierliche Optimierung von Funktionen, Identifikation und Behebung von Usability-Problemen sowie Abstimmung von Nutzerbedürfnissen und technischer Machbarkeit. Dadurch konnten Entwicklungszyklen um 15 % verkürzt werden.</li><li>Konzeption und Umsetzung einer conversion-orientierten Landingpage mit nutzerzentriertem Storytelling, klarer visueller Hierarchie und prägnanten Call-to-Actions. Steigerung der Produktanfragen um 10 % während der Launch-Phase.</li><li>Einsatz KI-gestützter Tools wie Claude und Figma Make zur schnellen Visualisierung und Erprobung von Designideen sowie zur Exploration neuer Interaktionskonzepte. Anschließende manuelle Verfeinerung von Details, UI-Zuständen und Microinteractions zur Sicherstellung eines hohen gestalterischen Qualitätsanspruchs.</li>",
      "x2.when": "Aug. 2024",
      "x2.sum": "Remote-Design für Landingpages und Apps in einem interdisziplinären Team.",
      "x2.list": "<li>Gestaltung einer barrierefreien App nach WCAG-Richtlinien mit hohen Farbkontrasten, gut lesbarer Typografie und klarer visueller Hierarchie. Entwicklung von Light- und Dark-Mode-Varianten sowie Prototyping mit Figma und FigJam.</li><li>Erstellung hochwertiger Benutzeroberflächen mit Animationen, Microinteractions und Parallax-Effekten für Landingpages und mobile Apps zur Steigerung der visuellen Attraktivität und zur anschaulichen Vermittlung von Interaktionsabläufen an Entwickler.</li><li>Durchführung von Design-Workshops mit Kunden zur Übersetzung geschäftlicher Anforderungen in User Flows und Wireframes. Dokumentation von Designentscheidungen und Spezifikationen für eine reibungslose Übergabe an die Entwicklung.</li><li>Zusammenarbeit mit interdisziplinären Teams aus Entwicklern, Projektmanagern und Kunden zur Umsetzung geschäftlicher Anforderungen in nutzerzentrierte Designs. Einsatz von Figma-Prototypen, annotierten Screens und detaillierten Designspezifikationen zur Abstimmung des Entwicklungsprozesses und Vermeidung von Nacharbeiten.</li>",
      "x3.when": "Apr. — Aug. 2024",
      "x3.sum": "Recruiting- und Apothekenprodukte sowie Marketing-Design.",
      "x3.list": "<li>Neugestaltung einer Online-Recruiting-Plattform mit optimierten Registrierungs- und Onboarding-Prozessen durch vereinfachte Formulare, eine klarere Navigation und verbesserte visuelle Hierarchie. Steigerung der Nutzerinteraktion und Erhöhung der Registrierungen um 30 %.</li><li>Konzeption und Gestaltung einer B2B-Webplattform für Apotheken mit Funktionen wie Bestellverfolgung, Transaktionsübersichten, Dashboards, Datentabellen, Filtern und Formularen. Vereinfachung komplexer Arbeitsabläufe durch klare, schrittweise Benutzeroberflächen zur Verbesserung der Nutzerzufriedenheit und Bearbeitungsgeschwindigkeit.</li><li>Erstellung von Wireframes, User Flows und High-Fidelity-Prototypen für Webanwendungen sowie enge Zusammenarbeit mit Entwicklern zur Sicherstellung einer präzisen und responsiven Umsetzung der Designs.</li><li>Gestaltung von Marketingmaterialien, einschließlich Social-Media-Bannern, zur Stärkung der Markenpräsenz und Steigerung der Nutzerinteraktion um 25 % innerhalb von fünf Monaten.</li>",
      "x4.when": "Jul. — Dez. 2022",
      "x4.sum": "Kassensystem und Webdesign für den Apothekenhandel.",
      "x4.list": "<li>Konzeption und Gestaltung eines Kassensystems (POS) für Apotheken mit Funktionen für Abrechnung, Bestandsverwaltung und Reporting. Übersetzung der Anforderungen von Apothekern in User Flows, Wireframes und hochwertige Benutzeroberflächen.</li><li>Gestaltung durchgängiger Workflows für Verkauf, Lagerverwaltung und Reporting mit klarer Navigation und durchsuchbarer Bestandsübersicht. Verbesserung der Echtzeit-Bestandsverfolgung und Bearbeitungsgeschwindigkeit, wodurch ein Umsatzwachstum von 25 % unterstützt wurde.</li><li>Steigerung der Nutzerzufriedenheit um 20 % durch die Gestaltung übersichtlicher, aufgabenorientierter Benutzeroberflächen für häufig genutzte Funktionen und Arbeitsabläufe.</li>",
      "x5.when": "Okt. 2021 — Apr. 2022",
      "x5.sum": "Hier hat alles angefangen: Apps im Code bauen.",
      "x5.list": "<li>Entwicklung einer plattformübergreifenden Food-Delivery-App mit Flutter und REST-APIs. Umsetzung responsiver Benutzeroberflächen auf Basis von Designspezifikationen für iOS und Android, wodurch die Nutzerzufriedenheit um 15 % gesteigert werden konnte.</li><li>Optimierung von App-Workflows und API-Integrationen im Bereich der Menüverwaltung zur Reduzierung der Bestellbearbeitungszeit um 20 %. Gewinn eines fundierten technischen Verständnisses für die Umsetzbarkeit von Designs, UI-Zustände und Sonderfälle (Edge Cases), das heute meine UX/UI-Designarbeit maßgeblich unterstützt.</li>",

      "ab.t": "Design mit <em>Ingenieursdenken</em>",
      "tl.design": "Design",
      "tl.nocode": "No-Code",
      "tl.code": "Code",
      "ab.tools": "Tools",
      "ab.lang": "Sprachen",
      "lg.en": "Englisch",
      "lg.bn": "Bengali",
      "lg.de": "Deutsch",
      "lg.native": "Muttersprache",
      "lg.learning": "Lerne ich gerade",
      "ab.edu.t": "Ausbildung &amp; <em>Kurse</em>",
      "ed.bsc": "B.Sc. Informatik und Ingenieurwissenschaften",
      "ed.msc": "M.Sc. Medieninformatik",
      "ed.study": "Studium",
      "ed.courses": "Kurse",
      "ed.master": "Master",
      "ed.bachelor": "Bachelor",
      /* ----- Impressum ----- */
      "legal.back": "← Zurück",
      "im.h1": "Angaben gemäß § 5 DDG",
      "im.country": "Deutschland",
      "im.h2": "Kontakt",
      "im.h3": "Verantwortlich für den Inhalt",
      "im.same": "Kanij Fatema (Anschrift wie oben)",
      "im.doc": "Impressum — Kanij Fatema"
    }
  };

  const KEY = "kf-lang";
  const listeners = [];
  let lang = "en";
  try { if (localStorage.getItem(KEY) === "de") lang = "de"; } catch { /* storage blocked: stay English */ }

  const t = (k) => (T[lang] && T[lang][k]) ?? T.en[k] ?? "";

  function apply() {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = t(el.dataset.i18n);
      if (v) el.innerHTML = v;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, k] = pair.split(":").map((s) => s.trim());
        if (attr && k) el.setAttribute(attr, t(k));
      });
    });

    const titleKey = document.documentElement.dataset.titleKey;
    if (titleKey) document.title = t(titleKey);
    const desc = document.querySelector('meta[name="description"]');
    if (desc && titleKey === "meta.title") desc.setAttribute("content", t("meta.desc"));

    document.querySelectorAll("[data-lang]").forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on);
    });

    listeners.forEach((fn) => fn(lang));
  }

  function set(next) {
    if (next !== "en" && next !== "de") return;
    lang = next;
    try { localStorage.setItem(KEY, lang); } catch { /* ignore */ }
    apply();
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]");
    if (b) set(b.dataset.lang);
  });

  window.i18n = { t, set, get lang() { return lang; }, onChange: (fn) => listeners.push(fn) };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
})();
