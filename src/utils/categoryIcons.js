// utils/categoryIcons.js
const CATEGORY_ICONS = {
  "DEVELOPPEMENT MOBILE": "phone-portrait-outline",
  "MISES EN SITUATION": "people-outline",
  "CAO DAO 3D": "cube-outline",
  "AUDIOVISUEL": "videocam-outline",
  "BASES DE DONNEES": "server-outline",
  "SITES WEB": "globe-outline",
  "FORMATEURS": "school-outline",
  "COMMERCIAL": "briefcase-outline",
  "PEDAGOGIE": "book-outline",
  "GESTION DE PROJETS": "clipboard-outline",
  "CURSUS": "ribbon-outline",
  "PAO": "newspaper-outline",
  "WINDOWS SERVER": "logo-windows",
  "GENIE LOGICIEL": "construct-outline",
  "PROGRAMMATION": "code-slash-outline",
  "VIRTUALISATION": "layers-outline",
  ".NET": "code-outline",
  "CLOUD COMPUTING": "cloud-outline",
  "TESTS APPLICATIONS": "bug-outline",
  "METHODES AGILES": "repeat-outline",
  "ADMINISTRATEURS SYSTEMES RESEAUX": "terminal-outline",
  "JEE": "cafe-outline",
  "INTELLIGENCE ARTIFICIELLE": "sparkles-outline",
  "DEVELOPPEMENT PERSONNEL": "leaf-outline",
  "CYBERSECURITE": "shield-checkmark-outline",
  "BUREAUTIQUE": "document-text-outline",
  "MARKETING ET COMMUNICATION": "megaphone-outline",
  "MANAGEMENT": "people-circle-outline",
  "DEVOPS": "infinite-outline",
  "LINUX": "logo-tux",
  "SYSTEMES DECISIONNELS": "bar-chart-outline",
  "PHP": "code-working-outline",
  "E MARKETING": "trending-up-outline",
  "ARCHITECTE IT": "grid-outline",
  "DESIGN ET AUDIOVISUEL": "color-palette-outline",
  "INGENIERIE ET MODELISATION": "shapes-outline",
  "CONCEPTEURS ET DEVELOPPEURS": "laptop-outline",
  "AUTRES METIERS": "apps-outline",
  "RESEAUX": "git-network-outline",
  "COMPTABILITE": "calculator-outline",
  "OPENSOURCE": "lock-open-outline",
  "PYTHON": "logo-python",
  "NO CODE LOW CODE": "extension-puzzle-outline",
};

const DEFAULT_ICON = "school-outline";

const normalize = (label) => label.trim().toUpperCase();

export function getCategoryIcon(category = "") {
  return CATEGORY_ICONS[category.trim().toUpperCase()] ?? DEFAULT_ICON;
}