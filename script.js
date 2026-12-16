const translations = {
  sq: {
    navHome:"Ballina",navAbout:"Rreth nesh",navServices:"Shërbimet",navProjects:"Projektet",navContact:"Kontakti",getQuote:"Kërko ofertë",
    heroEyebrow:"PUNIM I KUJDESSHËM. DIZAJN I PËRJETSHËM.",heroTitle:"Mobilie që i japin<br><em>formë shtëpisë.</em>",heroText:"Kuzhina dhe mobilie të punuara sipas porosisë, të menduara për hapësirën dhe stilin tuaj.",exploreProjects:"Shiko projektet",discoverStory:"Zbulo historinë tonë",heroNote:"Dizajnuar me qëllim. Punuar me pasion.",
    introLabel:"KUSH JEMI NE",introEyebrow:"MË SHUMË SE MOBILIE",introTitle:"Mobilie të krijuara për <em>jetën tënde.</em>",introText:"Në VISION MOB, çdo projekt nis me kërkesat tuaja. Punojmë mobilie sipas porosisë, duke synuar që dizajni dhe funksionaliteti të përshtaten me hapësirën tuaj.",talkToUs:"Bisedo me ne",
    servicesEyebrow:"ÇFARË BËJMË",servicesTitle:"Mjeshtëri në çdo <em>detaj.</em>",servicesText:"Zgjidhje të menduara për shtëpi dhe ambiente biznesi.",service1:"Mobilie të personalizuara",service1Text:"Mobilie të realizuara sipas përmasave, stilit dhe kërkesave tuaja.",service2:"Kuzhina dhe enterier",service2Text:"Kuzhina të personalizuara për hapësira praktike dhe moderne.",service3:"Punime druri",service3Text:"Zgjidhje mobilimi për ambiente të ndryshme të shtëpisë.",
    projectsEyebrow:"PUNËT TONA",projectsTitle:"Ide të kthyera<br><em>në realitet.</em>",projectsText:"Çdo projekt fillon me një ide. Ja disa shembuj vizualë për frymëzim.",projectCategory1:"KUZHINË • DIZAJN MODERN",project1:"Ngrohtësi natyrale",projectCategory2:"ENTERIER • MINIMAL",project2:"Thjeshtësi elegante",projectCategory3:"MOBILIE • PERSONALIZIM",project3:"Harmoni në hapësirë",galleryNote:"Fotografitë janë ilustrime dhe duhet të zëvendësohen me fotografi reale të punimeve të VISION MOB.",
    quoteEyebrow:"GATI PËR HAPËSIRËN TËNDE TË RE?",quoteTitle:"Le ta krijojmë diçka<br><em>të veçantë.</em>",startProject:"Nis projektin tënd",contactEyebrow:"NA KONTAKTO",contactTitle:"Ideja jote fillon<br><em>këtu.</em>",contactText:"Na trego çfarë ke në mendje. Do të na pëlqente të dëgjonim për projektin tënd.",nameLabel:"Emri",phoneLabel:"Numri i telefonit (opsional)",messageLabel:"Na trego për projektin",sendMessage:"Vazhdo në WhatsApp",formNote:"Pas dërgimit hapet WhatsApp-i me mesazhin tuaj të gatshëm.",footerText:"Punuar me kujdes. Krijuar për të zgjatur.",backTop:"Kthehu lart ↑"
  },
  en: {
    navHome:"Home",navAbout:"About",navServices:"Services",navProjects:"Projects",navContact:"Contact",getQuote:"Request a quote",
    heroEyebrow:"THOUGHTFUL CRAFT. TIMELESS DESIGN.",heroTitle:"Furniture that gives<br><em>your home character.</em>",heroText:"Custom kitchens and furniture, thoughtfully made to suit your space and style.",exploreProjects:"Explore projects",discoverStory:"Discover our story",heroNote:"Designed with purpose. Made with care.",
    introLabel:"WHO WE ARE",introEyebrow:"MORE THAN FURNITURE",introTitle:"Furniture made for <em>your life.</em>",introText:"At VISION MOB, every project starts with your needs. We create made-to-order furniture, with design and functionality tailored to your space.",talkToUs:"Talk to us",
    servicesEyebrow:"WHAT WE DO",servicesTitle:"Craftsmanship in every <em>detail.</em>",servicesText:"Thoughtful furniture solutions for homes and business spaces.",service1:"Custom furniture",service1Text:"Furniture made to match your measurements, style and needs.",service2:"Kitchens and interiors",service2Text:"Custom kitchens designed for practical, modern spaces.",service3:"Woodwork",service3Text:"Furniture solutions for different areas of your home.",
    projectsEyebrow:"OUR WORK",projectsTitle:"Ideas brought<br><em>to life.</em>",projectsText:"Every project starts with an idea. Explore these visual examples for inspiration.",projectCategory1:"KITCHEN • MODERN DESIGN",project1:"Natural warmth",projectCategory2:"INTERIOR • MINIMAL",project2:"Elegant simplicity",projectCategory3:"FURNITURE • CUSTOM",project3:"Harmony in space",galleryNote:"These are illustrative images and should be replaced with real VISION MOB project photos.",
    quoteEyebrow:"READY FOR A NEW SPACE?",quoteTitle:"Let's create something<br><em>special.</em>",startProject:"Start your project",contactEyebrow:"GET IN TOUCH",contactTitle:"Your idea starts<br><em>here.</em>",contactText:"Tell us what you have in mind. We'd love to hear about your project.",nameLabel:"Your name",phoneLabel:"Phone number (optional)",messageLabel:"Tell us about your project",sendMessage:"Continue to WhatsApp",formNote:"WhatsApp will open with your message ready to send.",footerText:"Crafted with care. Made to last.",backTop:"Back to top ↑"
  }
};
let currentLang = "sq";
const langButton = document.getElementById("langSwitch");
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  langButton.textContent = lang === "sq" ? "EN" : "SQ";
  document.getElementById("menuToggle").setAttribute("aria-label", lang === "sq" ? "Hap menynë" : "Open menu");
}
langButton.addEventListener("click", () => setLanguage(currentLang === "sq" ? "en" : "sq"));

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
function closeMenu(){nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");document.body.classList.remove("menu-open");menuToggle.textContent="☰";}
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.textContent = isOpen ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => { if(window.innerWidth > 760) closeMenu(); });
document.getElementById("year").textContent = new Date().getFullYear();

// Send the enquiry through WhatsApp; no database or server is required.
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const businessPhone = "38345302914";
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();
  const greeting = currentLang === "sq" ? "Përshëndetje VISION MOB!" : "Hello VISION MOB!";
  const text = encodeURIComponent(`${greeting}\n${currentLang === "sq" ? "Emri" : "Name"}: ${name}\n${currentLang === "sq" ? "Telefoni" : "Phone"}: ${phone || (currentLang === "sq" ? "Nuk është dhënë" : "Not provided")}\n${currentLang === "sq" ? "Kërkesa" : "Enquiry"}: ${message}`);
  window.open(`https://wa.me/${businessPhone}?text=${text}`, "_blank", "noopener,noreferrer");
});

// Subtle entrance animation, with a reduced-motion fallback in CSS.
const revealTargets = document.querySelectorAll(".intro-label,.intro-main,.intro-photo,.section-heading,.service-card,.projects-top,.project,.quote-band,.contact-intro,.business-contact,.contact-form");
revealTargets.forEach(el => el.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    });
  }, {threshold:0.12});
  revealTargets.forEach(el => observer.observe(el));
} else revealTargets.forEach(el => el.classList.add("is-visible"));
