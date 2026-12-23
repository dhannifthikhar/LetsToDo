const routes = {
  dashboard: "dashboard.html",
  task: "my_tasks.html",
  completed: "completed_tasks.html",
  settings: "settings.html",
  help: "help.html",
  profile: "profile.html",
  support: "support_us.html",
};

Object.keys(VIEWS).forEach((key) => {
  const link = document.querySelector(`.menu-popover a[href="${routes[key]}"]`);

  if (!link || !P[key]) return;

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  const path = document.createElementNS(ns, "path");

  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("nav-icon");

  path.setAttribute("d", P[key]);
  svg.appendChild(path);
  link.querySelector("span")?.prepend(svg);
});
