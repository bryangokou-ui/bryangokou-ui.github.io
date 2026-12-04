/**
 * Configuration centralisée des liens externes du portfolio.
 * Remplacez les chaînes vides par vos URL réelles après création du dépôt GitHub
 * ou mise à jour de votre profil LinkedIn.
 */
const SITE_CONFIG = {
  githubRepoUrl: "https://github.com/bryangokou-ui/HealthData-Pipeline",
  linkedinUrl: "",
};

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  applyExternalLinks(SITE_CONFIG);
  updateFooterYear();
});

function initMobileMenu() {
  const toggleButton = document.querySelector(".menu-toggle");
  const nav = document.getElementById("navigation-principale");
  if (!toggleButton || !nav) return;

  toggleButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggleButton.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggleButton.setAttribute("aria-expanded", "false");
    });
  });
}

function applyExternalLinks(config) {
  const githubContainer = document.getElementById("github-link-container");
  const githubStatus = document.getElementById("github-status-text");

  if (config.githubRepoUrl && githubContainer && githubStatus) {
    githubStatus.textContent = "Code source, données fictives et tests disponibles";
    githubContainer.innerHTML = "";
    const link = document.createElement("a");
    link.className = "btn btn-primary";
    link.href = config.githubRepoUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Voir le dépôt sur GitHub";
    githubContainer.appendChild(link);
  }

  const linkedinCard = document.getElementById("linkedin-card");
  if (config.linkedinUrl && linkedinCard) {
    const anchor = document.createElement("a");
    anchor.className = "card contact-card";
    anchor.href = config.linkedinUrl;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.innerHTML = `
      <span class="contact-label">LinkedIn</span>
      <span class="contact-value">Profil LinkedIn</span>
      <span class="contact-hint">Consulter le profil</span>
    `;
    linkedinCard.replaceWith(anchor);
  }
}

function updateFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
