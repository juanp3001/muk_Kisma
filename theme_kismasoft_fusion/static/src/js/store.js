/** @odoo-module **/
document.addEventListener("DOMContentLoaded", () => {
    const root = document.querySelector("#kisma-store");
    if (!root) return;
    const products = [...root.querySelectorAll(".ks-product")];
    const cart = new Map();
    const escape = (v) => String(v).replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
    const money = (n) => "$" + n.toFixed(2);
    const data = (p) => ({ name: p.dataset.ksName, price: Number(p.dataset.ksPrice) });
    function send(message) { window.open("https://wa.me/?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer"); }
    function render() {
        const lines = root.querySelector("#ks-cart-lines");
        const entries = [...cart.entries()].filter(([, qty]) => qty > 0);
        const total = entries.reduce((sum, [p, qty]) => sum + data(p).price * qty, 0);
        lines.innerHTML = entries.length ? entries.map(([p, qty]) => {
            const item = data(p);
            return '<p>' + escape(item.name) + ' × ' + qty + ' — ' + money(item.price * qty) +
                ' <button type="button" class="btn btn-sm btn-outline-secondary ks-remove" data-name="' + escape(item.name) + '">Quitar uno</button></p>';
        }).join("") : "Agrega productos para preparar tu cotización.";
        root.querySelector("#ks-cart-total").textContent = money(total);
        root.querySelector("#ks-cart-whatsapp").disabled = total === 0;
        const selected = products.filter((p) => p.querySelector(".ks-compare").checked).map(data);
        const comparison = root.querySelector("#ks-comparison");
        comparison.textContent = selected.length < 2 ? "Selecciona dos o más productos." :
            selected.map((p) => p.name + " — " + money(p.price)).join(" | ") +
            ". Diferencia: " + money(Math.max(...selected.map((p) => p.price)) - Math.min(...selected.map((p) => p.price)));
    }
    root.addEventListener("change", (event) => { if (event.target.matches(".ks-compare")) render(); });
    root.addEventListener("click", (event) => {
        const add = event.target.closest(".ks-add");
        if (add) { const p = add.closest(".ks-product"); cart.set(p, (cart.get(p) || 0) + 1); render(); return; }
        const individual = event.target.closest(".ks-whatsapp");
        if (individual) { const p = data(individual.closest(".ks-product")); send("Hola Kismasoft, deseo cotizar " + p.name + " (precio demostrativo " + money(p.price) + ")."); return; }
        const remove = event.target.closest(".ks-remove");
        if (remove) { const p = products.find((x) => x.dataset.ksName === remove.dataset.name); if (p) cart.set(p, Math.max(0, (cart.get(p) || 0) - 1)); render(); return; }
        if (event.target.closest("#ks-cart-whatsapp")) {
            const entries = [...cart.entries()].filter(([, qty]) => qty > 0);
            if (!entries.length) return;
            send("Hola Kismasoft, deseo cotizar:\n" + entries.map(([p, qty]) => data(p).name + " × " + qty + " — " + money(data(p).price * qty)).join("\n") + "\nValores demostrativos, favor confirmar disponibilidad y precio.");
        }
    });
    render();
});