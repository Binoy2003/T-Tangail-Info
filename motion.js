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
            entries.filter(entry => entry.isIntersecting && entry.target.classList.contains("m-wait")).forEach(({ target }, order) => {
                target.classList.remove("m-wait");
                const heading = target.classList.contains("m-head");
                const section = target.closest("section")?.id;
                const place = [...target.parentElement.children].indexOf(target);
                // Turning something taller than the screen would look distorted, so it only rises
                const delay = Math.min(order, 7) * (phone ? 45 : 70);
                const from = heading ? "rotateX(-50deg) translateY(24px)"
                    : target.offsetHeight > innerHeight ? "translateY(40px)"
                    : ENTRANCES[section]?.(place) || "translateY(40px)";
                target.animate(
                    [{ opacity: 0, transform: `perspective(1000px) ${from}` }, { opacity: 1, transform: "perspective(1000px)" }],
                    { duration: phone ? 600 : 850, delay, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" }
                );
                // The section's logo pops up together with its title
                if (target.matches('[data-i18n$="_title"], .m-head h2')) {
                    target.closest("section").querySelector(".m-token > *")?.animate(
                        [{ opacity: 0, transform: "translateZ(8px) scale(0.3) rotate(-25deg)" }, { opacity: 1, transform: "translateZ(8px)" }],
                        { duration: 700, delay, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)", fill: "backwards" }
                    );
                }
                // A flash of light passes over the glass as the card lands
                if (!heading && target.parentElement.matches(GRIDS)) {
                    target.animate({ opacity: [0, 1, 0] }, { duration: 900, delay: delay + 150, easing: "ease-in-out", pseudoElement: "::after" });
                }
            });
        }, { rootMargin: "0px 0px -6% 0px" });

        // Once something is fully below the screen again it waits, so scrolling back down replays its entrance
        const leaving = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, boundingClientRect, target }) => {
            if (!isIntersecting && boundingClientRect.top >= innerHeight) target.classList.add("m-wait");
        }));

        // Only what is still below the screen waits; anything already visible is left alone
        const watch = element => {
            if (element.getBoundingClientRect().top >= innerHeight) element.classList.add("m-wait");
            observer.observe(element);
            leaving.observe(element);
        };
        document.querySelectorAll('section[id]:not(#home) [data-i18n^="sec_"]').forEach(text => {
            if (text.closest(".edu-banner")) return;
            const heading = text.closest(".inline-flex") || text;
            heading.classList.add("m-head");
            if (getComputedStyle(heading).textAlign === "center") heading.classList.add("m-center");
            watch(heading);
        });
        document.querySelectorAll(`${SINGLES}, ${PANELS}`).forEach(watch);
        document.querySelectorAll(GRIDS).forEach(grid => {
            [...grid.children].forEach(watch);
            // Filters, language changes and the job list redraw the cards
            new MutationObserver(changes => changes.forEach(change => {
                change.addedNodes.forEach(node => { if (node.nodeType === 1) watch(node); });
                change.removedNodes.forEach(node => {
                    if (node.nodeType !== 1) return;
                    observer.unobserve(node);
                    leaving.unobserve(node);
                });
            })).observe(grid, { childList: true });
        });
    }

    // A glass token and two soft lights sit behind each section and move at their own speed
    const TOKENS = {
        heritage: "gi.webp", upazila: "tangail-land.webp", people: "crown.webp",
        tourist: "tangail-art.webp", emergency: "siren.webp", administration: "bangladesh-seal.webp",
        jobs: "jobs.webp", media: "social.webp", "bot-section": "assistant.webp"
    };
    function setupDepth() {
        document.querySelectorAll("section[id]").forEach(section => {
            const layer = document.createElement("div");
            layer.className = "m-depth";
            layer.setAttribute("aria-hidden", "true");
            const token = TOKENS[section.id];
            layer.innerHTML = `<i class="m-light"></i><i class="m-light m-light-2"></i>${!token ? ""
                : `<b class="m-token"><img src="images/logos/${token}" alt="" width="40" height="40" decoding="async"></b>`}`;
            section.prepend(layer);
            section.classList.add("m-section");
        });
    }

    // Browsers without scroll-driven animations (older iPhones, Firefox) get the same depth from here.
    // Only sections on screen are moved, once per frame.
    function setupDepthFallback() {
        if (CSS.supports("animation-timeline: view()")) return;
        const bar = document.querySelector(".m-progress");
        const shown = new Set();
        let frame = 0;
        const move = () => {
            frame = 0;
            const page = document.documentElement;
            const places = [...shown].map(layer => [layer, layer.getBoundingClientRect()]);
            const done = scrollY / Math.max(1, page.scrollHeight - innerHeight);
            places.forEach(([layer, box]) => {
                const p = Math.min(1, Math.max(0, (innerHeight - box.top) / (innerHeight + box.height)));
                const [one, two, token] = layer.children;
                one.style.transform = `translate3d(${p * 80}px, ${144 - p * 288}px, 0)`;
                two.style.transform = `translate3d(${p * -80}px, ${p * 256 - 128}px, 0)`;
                if (token) token.style.transform = `perspective(500px) translateY(${26 - p * 40}px) rotateY(${p * 107 - 75}deg) rotateX(${35 - p * 51}deg) scale(${0.7 + p * 0.3})`;
            });
            if (bar) bar.style.transform = `scaleX(${done})`;
        };
        const ask = () => { frame ||= requestAnimationFrame(move); };
        const observer = new IntersectionObserver(entries => {
            entries.forEach(({ isIntersecting, target }) => shown[isIntersecting ? "add" : "delete"](target));
            ask();
        });
        document.querySelectorAll(".m-depth").forEach(layer => observer.observe(layer));
        addEventListener("scroll", ask, { passive: true });
        addEventListener("resize", ask, { passive: true });
    }

    // Cards lean toward the mouse, or toward a finger while it presses, with a light following it
    function setupTilt() {
        const cards = `#home .glass-stat-card, ${SINGLES}, ${GRIDS.split(", ").map(grid => `${grid} > *`).join(", ")}`;
        let active = null, frame = 0, point = null;
        const release = () => {
            cancelAnimationFrame(frame);
            frame = 0;
            active?.classList.remove("m-tilt");
            active = null;
        };
        const lean = () => {
            frame = 0;
            if (!active?.isConnected) return release();
            const box = active.getBoundingClientRect();
            const x = Math.min(1, Math.max(0, (point.x - box.left) / box.width));
            const y = Math.min(1, Math.max(0, (point.y - box.top) / box.height));
            const most = calm ? 0 : Math.min(9, 2600 / Math.max(box.width, box.height));
            active.style.setProperty("--m-rx", `${((0.5 - y) * most).toFixed(2)}deg`);
            active.style.setProperty("--m-ry", `${((x - 0.5) * most).toFixed(2)}deg`);
            active.style.setProperty("--m-x", `${(x * 100).toFixed(1)}%`);
            active.style.setProperty("--m-y", `${(y * 100).toFixed(1)}%`);
            active.classList.add("m-tilt");
        };
        const follow = event => {
            const card = event.target.closest?.(cards) || null;
            if (card !== active) {
                release();
                active = card;
            }
            if (!card) return;
            point = { x: event.clientX, y: event.clientY };
            frame ||= requestAnimationFrame(lean);
        };
        addEventListener("pointermove", event => { if (event.pointerType === "mouse") follow(event); }, { passive: true });
        addEventListener("pointerdown", event => { if (event.pointerType !== "mouse") follow(event); }, { passive: true });
        ["pointerup", "pointercancel"].forEach(type => addEventListener(type, event => { if (event.pointerType !== "mouse") release(); }, { passive: true }));
        document.documentElement.addEventListener("pointerleave", release);
    }

    // The header shows how far down the page is and which section is on screen
    function setupHeader() {
        const bar = document.createElement("div");
        bar.className = "m-progress";
        bar.setAttribute("aria-hidden", "true");
        document.querySelector("header").append(bar);
        const links = [...document.querySelectorAll(".nav-link, .mobile-link")];
        const observer = new IntersectionObserver(entries => entries.filter(entry => entry.isIntersecting).forEach(({ target }) => {
            links.forEach(link => {
                if (link.getAttribute("href") === `#${target.id}`) link.setAttribute("aria-current", "true");
                else link.removeAttribute("aria-current");
            });
        }), { rootMargin: "-45% 0px -54% 0px" });
        document.querySelectorAll("section[id]").forEach(section => observer.observe(section));
    }

    // The four headline numbers count up once, in the digits of the current language
    function setupCounters() {
        const bangla = "০১২৩৪৫৬৭৮৯";
        const observer = new IntersectionObserver(entries => entries.filter(entry => entry.isIntersecting).forEach(({ target }) => {
            observer.unobserve(target);
            const full = target.textContent;
            const isBangla = /[০-৯]/.test(full);
            const plain = full.replace(/[০-৯]/g, digit => bangla.indexOf(digit));
            const found = plain.match(/[\d,.]*\d/);
            if (!found) return;
            const places = (found[0].split(".")[1] || "").length;
            const goal = parseFloat(found[0].replace(/,/g, ""));
            const started = performance.now();
            let shown = full;
            const step = now => {
                if (target.textContent !== shown) return; // the language changed meanwhile
                const part = Math.min(1, (now - started) / 1200);
                if (part === 1) { target.textContent = full; return; }
                const value = (goal * (1 - (1 - part) ** 3)).toFixed(places).replace(/\B(?=(\d{3})+$)/g, found[0].includes(",") ? "," : "");
                const text = plain.replace(found[0], value);
                shown = isBangla ? text.replace(/\d/g, digit => bangla[digit]) : text;
                target.textContent = shown;
                requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        }), { threshold: 0.6 });
        document.querySelectorAll('.hero-stats [data-i18n$="_num"]').forEach(number => observer.observe(number));
    }

    // Moving bands and doodles rest while they are off screen
    function setupPauses() {
        const observer = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => target.classList.toggle("is-off", !isIntersecting)));
        document.querySelectorAll(".band, #home").forEach(element => observer.observe(element));
    }

    document.addEventListener("DOMContentLoaded", () => {
        setupDepth();
        setupTilt();
        if (!("IntersectionObserver" in window)) return;
        setupHeader();
        if (calm) return;
        setupDepthFallback();
        setupEntrances();
        setupCounters();
        setupPauses();
    });
})();
