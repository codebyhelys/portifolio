const reveals = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    reveals.forEach((el) => observer.observe(el));
} else {
    reveals.forEach((el) => el.classList.add("is-visible"));
}

const toggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu");
const links = Array.from(menu.querySelectorAll("a"));

function setMenu(open) {
    menu.classList.toggle("aberto", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

toggle.addEventListener("click", () => {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
});

links.forEach((link) => link.addEventListener("click", () => setMenu(false)));

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        setMenu(false);
    }
});

if ("IntersectionObserver" in window) {
    const porId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const secoes = Array.from(porId.keys())
        .map((id) => document.getElementById(id))
        .filter(Boolean);

    const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            links.forEach((a) => {
                a.classList.remove("ativo");
                a.removeAttribute("aria-current");
            });
            const ativo = porId.get(entry.target.id);
            if (ativo) {
                ativo.classList.add("ativo");
                ativo.setAttribute("aria-current", "true");
            }
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    secoes.forEach((secao) => spy.observe(secao));
}
