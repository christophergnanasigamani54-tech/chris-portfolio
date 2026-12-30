const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
  const open = menuToggle.classList.toggle("open");
  navLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.classList.remove("open");
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const copyButton = document.querySelector(".copy-email");
const toast = document.querySelector(".toast");

copyButton?.addEventListener("click", async () => {
  const email = copyButton.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const input = document.createElement("textarea");
    input.value = email;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    input.remove();
  }
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const heroArt = document.querySelector(".hero-art");
const codeWindow = document.querySelector(".code-window");
const supportsPointerTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const sectionLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"))
  .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
  .filter(({ section }) => section);

if (sectionLinks.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const activeEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top)
        .pop();

      if (!activeEntry) return;

      sectionLinks.forEach(({ link, section }) => {
        if (section === activeEntry.target) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    },
    { rootMargin: "-25% 0px -65% 0px" }
  );

  sectionLinks.forEach(({ section }) => sectionObserver.observe(section));
}

const stats = document.querySelector(".stats");
const counters = Array.from(stats?.querySelectorAll("[data-count]") || [])
  .map((element) => ({ element, target: Number(element.dataset.count) }))
  .filter(({ target }) => Number.isFinite(target));

if (stats && counters.length && !prefersReducedMotion) {
  counters.forEach(({ element }) => {
    element.textContent = "0";
  });

  const statsObserver = new IntersectionObserver(
    (entries, observer) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;

      const start = performance.now();
      const duration = 900;
      const updateCounters = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        counters.forEach(({ element, target }) => {
          element.textContent = String(Math.round(target * easedProgress));
        });

        if (progress < 1) requestAnimationFrame(updateCounters);
      };

      requestAnimationFrame(updateCounters);
      observer.disconnect();
    },
    { threshold: 0.35 }
  );

  statsObserver.observe(stats);
}

if (heroArt && codeWindow && supportsPointerTilt && !prefersReducedMotion) {
  heroArt.addEventListener("pointermove", (event) => {
    const bounds = heroArt.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    codeWindow.style.setProperty("--tilt-x", `${-y * 10}deg`);
    codeWindow.style.setProperty("--tilt-y", `${x * 12}deg`);
  });

  heroArt.addEventListener("pointerleave", () => {
    codeWindow.style.setProperty("--tilt-x", "0deg");
    codeWindow.style.setProperty("--tilt-y", "0deg");
  });
}

if (supportsPointerTilt && !prefersReducedMotion) {
  document.querySelectorAll(".project-image").forEach((image) => {
    image.addEventListener("pointermove", (event) => {
      const bounds = image.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      image.style.setProperty("--project-tilt-x", `${-y * 7}deg`);
      image.style.setProperty("--project-tilt-y", `${x * 9}deg`);
    });

    image.addEventListener("pointerleave", () => {
      image.style.setProperty("--project-tilt-x", "0deg");
      image.style.setProperty("--project-tilt-y", "0deg");
    });
  });
}

const tamilTranslations = {
  "meta.description": "கிறிஸ்டோபர் ஜி: வணிக இணையதளங்கள், ஆன்லைன் கடைகள் மற்றும் பயனுள்ள டிஜிட்டல் கருவிகளை உருவாக்கும் ஃப்ரீலான்ஸ் இணைய உருவாக்குநர்.",
  "meta.title": "கிறிஸ்டோபர் ஜி | ஃப்ரீலான்ஸ் இணைய உருவாக்குநர்",
  "nav.label": "முதன்மை வழிசெலுத்தல்",
  "nav.home": "கிறிஸ்டோபர் ஜி முகப்பு",
  "nav.menu": "மெனுவைத் திறக்கவும்",
  "nav.work": "திட்டங்கள்",
  "nav.about": "என்னைப் பற்றி",
  "nav.experience": "அனுபவம்",
  "nav.services": "சேவைகள்",
  "nav.contact": "தொடர்புகொள்ள",
  "language.label": "மொழியைத் தேர்ந்தெடுக்கவும்",
  "hero.eyebrow": "தமிழ்நாட்டில் இருந்து · உலகளவில் தொலைதூரப் பணி",
  "hero.titleA": "உங்கள் வணிக வளர்ச்சிக்கு",
  "hero.titleB": "இணையதளம் உருவாக்குவோம்.",
  "hero.intro": "சிறு வணிகங்கள், பள்ளிகள் மற்றும் வளர்ந்து வரும் குழுக்களுக்கு, மொபைலில் எளிதாகப் பயன்படுத்தக்கூடிய இணையதளங்களையும் பயனுள்ள வணிகக் கருவிகளையும் உருவாக்குகிறேன். முதல் உரையாடலிலிருந்து வெளியீடு வரை உங்களுடன் இருப்பேன்.",
  "hero.cta": "உங்கள் திட்டம் பற்றி பேசலாம்",
  "hero.work": "நேரடி திட்டங்களைப் பார்க்க",
  "hero.art": "3D நிரலாளர் குறியீட்டு அட்டை",
  "hero.status": "புதிய திட்டங்களை ஏற்கிறேன்",
  "hero.specialty": "சிறப்பு",
  "hero.specialtyValue": "இணையதளங்கள் & வணிகக் கருவிகள்",
  "hero.worldwide": "உலகெங்கும்",
  "hero.remote": "தொலைதூர ஒத்துழைப்பு",
  "ticker.label": "தொழில்நுட்பத் திறன்கள்",
  "work.eyebrow": "தேர்ந்தெடுக்கப்பட்ட திட்டங்கள்",
  "work.title": "உண்மையாக உருவாக்கிய திட்டங்கள்.",
  "work.contact": "தொடர்புகொள்ள",
  "project.crackers.aria": "Crackers Shop நேரடி கடையைப் பார்க்க",
  "project.crackers.mockA": "சில்லறை விற்பனை &",
  "project.crackers.mockB": "சரக்கு மேலாண்மை.",
  "project.crackers.arrow": "நேரடி கடையைப் பார்க்க",
  "project.crackers.description": "ஆன்லைன் கடை · சரக்கு · பில்லிங்",
  "project.details": "திட்ட விவரங்கள்",
  "project.crackers.caseDescription": "ஆன்லைன் தயாரிப்பு பட்டியல், சரக்கு மேலாண்மை, பில்லிங் ஆகியவற்றை ஒரே செயல்முறையில் இணைக்கும் சில்லறை இணையதளம்.",
  "project.crackers.link": "நேரடி கடையைப் பார்க்க",
  "project.bus.aria": "Bus Tracking System செயலி விளக்கத்தைக் கோருங்கள்",
  "project.bus.dashboard": "வாகன டாஷ்போர்டு",
  "project.bus.gps": "GPS கண்காணிப்பு",
  "project.bus.route": "மாதிரி வழித்தடம்",
  "project.bus.ontime": "சரியான நேரத்தில்",
  "project.bus.arrow": "செயலி விளக்கம்",
  "project.bus.description": "GPS கண்காணிப்பு · வழித்தடங்கள் · மாணவர் செயலி",
  "project.bus.caseDescription": "GPS கண்காணிப்பு, வழித்தட விவரங்கள், மாணவர் செயலி ஆகியவற்றை மையமாகக் கொண்ட பேருந்து கண்காணிப்பு திட்டம். செயலி விளக்கத்தைக் கோரலாம்.",
  "project.bus.link": "செயலி விளக்கத்தைக் கோருங்கள்",
  "project.tuition.aria": "Shree Narayana Tuition Centre நேரடி இணையதளத்தைப் பார்க்க",
  "project.tuition.mockA": "பயிற்சி",
  "project.tuition.mockB": "மையம்",
  "project.tuition.arrow": "நேரடி தளத்தைப் பார்க்க",
  "project.tuition.title": "பயிற்சி மைய இணையதளம்",
  "project.tuition.description": "தமிழ் & ஆங்கிலம் · WhatsApp விசாரணைகள்",
  "project.tuition.caseDescription": "பாட விவரங்கள் மற்றும் WhatsApp விசாரணை இணைப்புகளுடன் உருவாக்கப்பட்ட இருமொழி பயிற்சி மைய இணையதளம்.",
  "project.tuition.live": "செயலில்",
  "project.tuition.link": "நேரடி இணையதளத்தைப் பார்க்க",
  "experience.eyebrow": "பணி அனுபவம்",
  "experience.title": "அனுபவம் நம்பிக்கை தருகிறது.",
  "experience.twozo.role": "பின்தள உருவாக்குநர் பயிற்சி மாணவர்",
  "experience.twozo.description": "Java-வில் பின்தள பகுதிகளை உருவாக்கி பராமரித்தேன்; MySQL வினவல்களில் பணியாற்றி, அம்சங்களைச் சோதித்து வெளியிட உதவினேன்.",
  "experience.bevywise.role": "தரவு பகுப்பாய்வு பயிற்சி மாணவர்",
  "experience.bevywise.description": "IoT மற்றும் வணிகத் தரவைப் பகுப்பாய்வு செய்து, Excel அறிக்கைகள் மற்றும் Power BI, Python, SQL, DAX மூலம் KPI டாஷ்போர்டுகளை உருவாக்கினேன்.",
  "about.eyebrow": "என்னைப் பற்றி",
  "about.titleA": "நோக்கத்துடன் குறியீடு.",
  "about.titleB": "பயனளிக்கும் தீர்வுகள்.",
  "about.lead": "சுத்தமான குறியீடு, நம்பகமான தரவு, பயனுள்ள அனுபவங்கள் மூலம் நடைமுறை சிக்கல்களைத் தீர்க்க விரும்புகிறேன்.",
  "about.description": "Java பின்தள அமைப்புகள், MySQL, REST API, முழுமையான இணையப் பயன்பாடுகள் மற்றும் தரவு பகுப்பாய்வு டாஷ்போர்டுகளில் அனுபவம் பெற்றுள்ளேன். ஒத்துழைப்புடன் பணியாற்றி, உங்கள் தேவைக்கேற்ற தீர்வை உருவாக்க உறுதியாக இருக்கிறேன்.",
  "about.statProjects": "பார்க்கக்கூடிய திட்டங்கள்",
  "about.statLive": "நேரடி திட்டங்கள்",
  "about.statLanguages": "தமிழ் & ஆங்கிலம்",
  "about.education": "கல்வி & அங்கீகாரங்கள்",
  "about.degree": "கணினி அறிவியல் மற்றும் பொறியியல் இளங்கலை",
  "about.university": "அண்ணா பல்கலைக்கழக மண்டல வளாகம், திருநெல்வேலி · 2022–2026",
  "about.achievementOne": "BlindCoder போட்டி வெற்றியாளர்",
  "about.achievementTwo": "Smart India Hackathon 2025 · குழுத் தலைவர்",
  "services.eyebrow": "நான் செய்யக்கூடியவை",
  "services.title": "பயனுள்ள, தரமான டிஜிட்டல் தீர்வுகள்.",
  "services.websites.title": "வணிக இணையதளங்கள்",
  "services.websites.description": "வேகமான, மொபைலுக்கு ஏற்ற இணையதளங்கள்—உங்கள் சேவைகளைத் தெளிவாக விளக்கி, வாடிக்கையாளர்கள் எளிதில் தொடர்புகொள்ள உதவும்.",
  "services.stores.title": "ஆன்லைன் கடைகள் & கருவிகள்",
  "services.stores.description": "பொருள் பட்டியல், சரக்கு, பில்லிங், ஆர்டர் மேலாண்மை மற்றும் நிர்வாக டாஷ்போர்டுகள்.",
  "services.backend.title": "பின்தளம் & இணைப்புகள்",
  "services.backend.description": "API, தரவுத்தள அம்சங்கள், WhatsApp அல்லது மின்னஞ்சல் விசாரணை போன்ற பயனுள்ள இணைப்புகள்.",
  "process.eyebrow": "எளிய செயல்வழி",
  "process.title": "முதல் செய்தியிலிருந்தே தெளிவு.",
  "process.stepOne.title": "உங்கள் தேவையைப் பகிருங்கள்",
  "process.stepOne.description": "உங்கள் யோசனை, வாடிக்கையாளர்கள், இலக்குகளை ஒரு சிறிய உரையாடலில் பகிருங்கள்.",
  "process.stepTwo.title": "திட்டத்தை உறுதிசெய்வோம்",
  "process.stepTwo.description": "வேலையைத் தொடங்கும் முன், செய்யவேண்டியவை, காலக்கெடு, செலவு ஆகியவற்றை உறுதிப்படுத்துவோம்.",
  "process.stepThree.title": "உருவாக்கி, சரிபார்த்து, வெளியிடுவோம்",
  "process.stepThree.description": "முன்னேற்றத்தைப் பாருங்கள், கருத்துகளைப் பகிருங்கள்; நீங்கள் திருப்தியடைந்ததும் வெளியிடுவோம்.",
  "contact.eyebrow": "தமிழ் அல்லது ஆங்கிலம் · உள்ளூர் அல்லது தொலைதூர சேவை",
  "contact.title": "உங்கள் திட்டத்தைப் பற்றி சொல்லுங்கள்.",
  "contact.description": "சில விவரங்களைப் பகிருங்கள்; திட்ட வரம்பு மற்றும் அடுத்த படிகள் குறித்து பேச நான் பதிலளிக்கிறேன்.",
  "contact.whatsapp": "WhatsApp-ல் செய்தி அனுப்புங்கள்",
  "contact.email": "மின்னஞ்சல் அனுப்புங்கள்",
  "contact.formName": "உங்கள் பெயர்",
  "contact.formEmail": "உங்கள் மின்னஞ்சல்",
  "contact.formService": "உங்களுக்கு என்ன தேவை?",
  "contact.formServicePrompt": "சேவையைத் தேர்ந்தெடுக்கவும் (விருப்பம்)",
  "contact.formWebsite": "வணிக இணையதளம்",
  "contact.formStore": "ஆன்லைன் கடை அல்லது வணிகக் கருவிகள்",
  "contact.formBackend": "பின்தளம் அல்லது API",
  "contact.formOther": "மற்றவை",
  "contact.formMessage": "உங்கள் திட்டத்தைப் பற்றி சொல்லுங்கள்",
  "contact.formSubmit": "திட்ட விவரங்களை WhatsApp-ல் அனுப்புங்கள்",
  "contact.formNote": "உங்கள் விவரங்களுடன் WhatsApp திறக்கும். செய்தியைச் சரிபார்த்து அனுப்புங்கள்.",
  "footer.email": "மின்னஞ்சல்",
  "footer.phone": "தொலைபேசி",
  "toast.copied": "மின்னஞ்சல் முகவரி நகலெடுக்கப்பட்டது"
};

const languageButtons = document.querySelectorAll(".language-button");
const localizedText = document.querySelectorAll("[data-i18n]");
const localizedAria = document.querySelectorAll("[data-i18n-aria]");
const localizedContent = document.querySelectorAll("[data-i18n-content]");
const whatsappLinks = document.querySelectorAll("[data-wa-link]");
const defaultPageTitle = document.title;

localizedText.forEach((element) => {
  element.dataset.defaultText = element.textContent.trim().replace(/\s+/g, " ");
});
localizedAria.forEach((element) => {
  element.dataset.defaultAria = element.getAttribute("aria-label") || "";
});
localizedContent.forEach((element) => {
  element.dataset.defaultContent = element.getAttribute("content") || "";
});

function setLanguage(language) {
  const isTamil = language === "ta";
  const dictionary = isTamil ? tamilTranslations : {};

  document.documentElement.lang = isTamil ? "ta" : "en";
  document.title = isTamil ? tamilTranslations["meta.title"] : defaultPageTitle;

  localizedText.forEach((element) => {
    element.textContent = dictionary[element.dataset.i18n] || element.dataset.defaultText;
  });
  localizedAria.forEach((element) => {
    element.setAttribute(
      "aria-label",
      dictionary[element.dataset.i18nAria] || element.dataset.defaultAria
    );
  });
  localizedContent.forEach((element) => {
    element.setAttribute(
      "content",
      dictionary[element.dataset.i18nContent] || element.dataset.defaultContent
    );
  });
  const whatsappPrompt = isTamil
    ? "வணக்கம் கிறிஸ்டோபர், எனக்கு ஒரு திட்ட யோசனை உள்ளது."
    : "Hi Christopher, I have a project idea.";
  whatsappLinks.forEach((link) => {
    link.href = `https://wa.me/918668141925?text=${encodeURIComponent(whatsappPrompt)}`;
  });
  languageButtons.forEach((button) => {
    const active = button.dataset.language === language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

setLanguage("en");

const projectForm = document.querySelector(".project-form");

projectForm?.addEventListener("submit", () => {
  const isTamil = document.documentElement.lang === "ta";
  const name = projectForm.querySelector("#project-name").value.trim();
  const email = projectForm.querySelector("#project-email").value.trim();
  const serviceField = projectForm.querySelector("#project-service");
  const service = serviceField.value
    ? serviceField.options[serviceField.selectedIndex].textContent
    : isTamil
      ? "குறிப்பிடப்படவில்லை"
      : "Not specified";
  const message = projectForm.querySelector("#project-message").value.trim();
  const details = isTamil
    ? [
        "வணக்கம் கிறிஸ்டோபர், ஒரு திட்டம் குறித்து பேச விரும்புகிறேன்.",
        `பெயர்: ${name}`,
        `மின்னஞ்சல்: ${email}`,
        `சேவை: ${service}`,
        `திட்டம்: ${message}`,
      ]
    : [
        "Hi Christopher, I’d like to discuss a project.",
        `Name: ${name}`,
        `Email: ${email}`,
        `Service: ${service}`,
        `Project: ${message}`,
      ];

  projectForm.querySelector('input[name="text"]').value = details.join("\n");
});
