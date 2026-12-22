// Shared disclosure menu for the landing page and workspace.
(function () {
  const button = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu-panel");
  if (!button || !menu) return;
  const wrapper = button.closest(".menu-wrap");
  let open = false;
  function setOpen(value, restoreFocus = false) {
    open = value;
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", window.LetsI18n.t(open ? "Close menu" : "Open menu"));
    menu.inert = !open;
    wrapper.classList.toggle("is-open", open);
    if (restoreFocus) button.focus();
  }
  setOpen(false);
  button.addEventListener("click", () => setOpen(!open));
  document.addEventListener("click", (event) => {
    if (open && !wrapper.contains(event.target)) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (open && event.key === "Escape") {
      event.preventDefault();
      setOpen(false, true);
    }
  });
  wrapper.addEventListener("focusout", (event) => {
    if (open && event.relatedTarget && !wrapper.contains(event.relatedTarget)) setOpen(false);
  });
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
})();
