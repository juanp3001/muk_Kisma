/** @odoo-module **/
document.addEventListener("DOMContentLoaded", () => {
    const root = document.querySelector("#ks-assistant");
    if (!root) return;
    const panel = root.querySelector("#ks-assistant-panel");
    const hello = root.querySelector("#ks-assistant-hello");
    const trigger = root.querySelector(".ks-assistant-trigger");
    function setOpen(open) {
        panel.hidden = !open;
        hello.hidden = open;
        trigger.setAttribute("aria-expanded", String(open));
    }
    trigger.addEventListener("click", () => setOpen(panel.hidden));
    root.querySelector(".ks-assistant-close").addEventListener("click", () => setOpen(false));
    root.querySelectorAll("[data-kisma-answer]").forEach((button) => button.addEventListener("click", () => {
        root.querySelector(".ks-assistant-answer").textContent = button.dataset.kismaAnswer;
    }));
});