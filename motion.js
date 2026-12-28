// Motion for the page: 3D section entrances, scroll depth, and glass tilt on cards.
// Scrolling itself stays native. Visitors who prefer less motion get a still page.
(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = matchMedia("(max-width: 767px)").matches;

    // How each section's cards arrive: start transform, given the card's place in its group
    const ENTRANCES = {
        heritage: i => `rotateY(${i % 2 ? 38 : -38}deg) translateY(30px) scale(0.92)`,
        upazila: () => "rotateX(-32deg) translateY(50px) scale(0.94)",
        tourist: () => "translateZ(-260px) rotateX(14deg) translateY(40px)",
        emergency: i => `rotateY(${i % 2 ? -18 : 18}deg) translateX(${i % 2 ? 40 : -40}px)`,
        administration: () => "rotateX(18deg) translateY(50px) scale(0.96)",
        education: () => "rotateX(-40deg) translateY(40px) scale(0.92)",
        people: i => `rotateY(${i % 2 ? 30 : -30}deg) translateZ(-120px)`,
        jobs: () => "rotateX(28deg) translateY(50px) scale(0.94)",
        media: i => `rotateZ(${i % 2 ? 4 : -4}deg) translateZ(-200px) translateY(24px)`,
        "bot-section": () => "rotateX(16deg) translateY(60px) scale(0.95)"
    };
    const GRIDS = "#heritage-grid, #upazila-grid, #tourist-grid, #emergency-container, #personalities-list, #jobs-grid, #media-social, #media-news";
    const SINGLES = '#administration [role="button"][onclick^="openDCOfficeModal"], .edu-banner';
    const PANELS = "#administration .rounded-3xl.overflow-hidden, #bot-section .rounded-3xl";

    function setupEntrances() {
        const observer = new IntersectionObserver(entries => {
            entries.filter(entry => entry.isIntersecting).forEach(({ target }, order) => {
                observer.unobserve(target);
                target.classList.remove("m-wait");
                const heading = target.classList.contains("m-head");
                const section = target.closest("section")?.id;
                const place = [...target.parentElement.children].indexOf(target);
                // Turning something taller than the screen would look distorted, so it only rises
                const from = heading ? "rotateX(-50deg) translateY(24px)"
                    : target.offsetHeight > innerHeight ? "translateY(40px)"
                    : ENTRANCES[section]?.(place) || "translateY(40px)";
                target.animate(
                    [{ opacity: 0, transform: `perspective(1000px) ${from}` }, { opacity: 1, transform: "perspective(1000px)" }],
                    { duration: phone ? 600 : 800, delay: Math.min(order, 7) * (phone ? 50 : 70), easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" }
                );
            });
        }, { rootMargin: "0px 0px -6% 0px" });

        // Only what is still below the screen waits; anything already visible is left alone
        const watch = element => {
            if (element.getBoundingClientRect().top < innerHeight) return;
            element.classList.add("m-wait");
            observer.observe(element);
        };
        document.querySelectorAll('section[id]:not(#home) [data-i18n^="sec_"]').forEach(text => {
            if (text.closest(".edu-banner")) return;
            const heading = text.closest(".inline-flex") || text;
            heading.classList.add("m-head");
            watch(heading);
        });
        document.querySelectorAll(`${SINGLES}, ${PANELS}`).forEach(watch);
        document.querySelectorAll(GRIDS).forEach(grid => {
            [...grid.children].forEach(watch);
            // Filters, language changes and the job list redraw the cards
            new MutationObserver(changes => changes.forEach(change => change.addedNodes.forEach(node => {
                if (node.nodeType === 1) watch(node);
            }))).observe(grid, { childList: true });
        });
    }

    // A glass token and two soft lights sit behind each section and move at their own speed
    const TOKENS = {
        heritage: "🥻", upazila: "🗺️", tourist: "🕌", emergency: "🚑", administration: "🏛️",
        people: "🌟", jobs: "💼", media: "📰", "bot-section": "🤖"
    };
    function setupDepth() {
        document.querySelectorAll("section[id]").forEach(section => {
            const layer = document.createElement("div");
            layer.className = "m-depth";
            layer.setAttribute("aria-hidden", "true");
            const token = TOKENS[section.id];
            layer.innerHTML = `<i class="m-light"></i><i class="m-light m-light-2"></i>${token ? `<b class="m-token"><span>${token}</span></b>` : ""}`;
            section.prepend(layer);
            section.classList.add("m-section");
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        setupDepth();
        if (calm || !("IntersectionObserver" in window)) return;
        setupEntrances();
    });
})();
