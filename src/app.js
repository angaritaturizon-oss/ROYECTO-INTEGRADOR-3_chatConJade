const routes = {
  "/home": "home",
  "/chat": "chat",
  "/about": "about",
};

const sections = document.querySelectorAll("main > section");
const links = document.querySelectorAll("nav a, #home a");

function showCurrentView() {
  const currentPath = window.location.pathname;
  const sectionId = routes[currentPath] ?? "home";

  for (const section of sections) {
    section.hidden = section.id !== sectionId;
  }
}

for (const link of links) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    const nextPath = link.getAttribute("href");

    if (nextPath !== window.location.pathname) {
      window.history.pushState(null, "", nextPath);
    }

    showCurrentView();
  });
}

window.addEventListener("popstate", showCurrentView);

if (window.location.pathname === "/") {
  window.history.replaceState(null, "", "/home");
}

showCurrentView();