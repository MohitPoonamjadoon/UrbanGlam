// Create the button element
const button = document.createElement("div");

// Set the text content of the button
button.setAttribute("class", "toggle-dark");
button.style.zIndex = "10";
button.style.border = "none";
button.style.width = "32px";
button.style.height = "32px";
button.style.cursor = "pointer";
button.style.borderRadius = "50%";
button.style.padding = "4px";
button.style.backgroundColor = "transparent";
button.style.transition = "all 0.3s ease";
button.style.display = "flex";
button.style.alignItems = "center";
button.style.justifyContent = "center";

// Use SVG icon that can change color with CSS
let icon = document.createElement("div");
icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`;
icon.style.display = "flex";
icon.style.alignItems = "center";
icon.style.justifyContent = "center";
button.appendChild(icon);

// Try to append to search bar, fallback to body
const searchBar = document.querySelector(".search.right") || document.querySelector(".search");
if (searchBar) {
  searchBar.appendChild(button);
} else {
  // Fallback: append to body with fixed positioning
  button.style.position = "fixed";
  button.style.top = "15px";
  button.style.right = "20px";
  button.style.backgroundColor = "rgba(200, 200, 200, 0.3)";
  button.style.boxShadow = "0 2px 8px rgba(0,0,0,0.15)";
  document.body.appendChild(button);
}

// Function to update icon color and favicon based on mode
function updateToggleIcon() {
  const isDark = document.body.classList.contains("dark-mode");
  const toggleBtn = document.querySelector(".toggle-dark");
  if (toggleBtn) {
    toggleBtn.style.color = isDark ? "#ffffff" : "#000000";
  }
  // Update favicon based on dark/light mode
  const favicon = document.getElementById("favicon");
  if (favicon) {
    const currentHref = favicon.href;
    const newFavicon = isDark ? "favicon_ug_white.png" : "favicon_ug.png";
    // Replace the filename while keeping the path
    favicon.href = currentHref.replace(/favicon_ug(_white)?\.png/, newFavicon);
  }
  
  // Update header logo if exists (for dark mode visibility) - pink color
  const headerLogos = document.querySelectorAll('.big-home1 img, .small-home1 img');
  headerLogos.forEach(logo => {
    if (isDark) {
      logo.style.filter = 'brightness(0) saturate(100%) invert(23%) sepia(99%) saturate(7404%) hue-rotate(322deg) brightness(91%) contrast(101%)';
    } else {
      logo.style.filter = 'none';
    }
  });
}

let darkmode = localStorage.getItem("darkmode") || false;
if (darkmode == "true") setDarkMode();

// Initial icon color update
updateToggleIcon();

document
  .querySelector(".toggle-dark")
  .addEventListener("click", toggleDarkMode);

function setDarkMode() {
  document.body.classList.add("dark-mode");
  updateToggleIcon();
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  let isDarkMode = document.body.classList.contains("dark-mode");
  localStorage.setItem("darkmode", isDarkMode);
  updateToggleIcon();
}
