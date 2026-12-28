// Site search: one ranked list for places, unions, people, offices, numbers and links.
// Choosing a result (or pressing Enter) goes to its section and points at the exact card.

const siteSearch = (() => {
    const data = TANGAIL_DATA;
    const { fold, find } = generateBotReply;
    const $ = selector => document.querySelector(selector);

    // ---------- Going to a result ----------
    // Far targets: jump to just before them, then glide the last part, so arriving is quick from anywhere
    function glideTo(element, block = "start") {
        const top = element.getBoundingClientRect().top;
        if (Math.abs(top) > innerHeight * 1.5) scrollBy({ top: top - Math.sign(top) * innerHeight * 0.9, behavior: "instant" });
        requestAnimationFrame(() => element.scrollIntoView({ block }));
    }
    function pointAt(element, { inModal = false } = {}) {
        if (!element) return;
        const block = element.offsetHeight > innerHeight * 0.8 ? "start" : "center";
        if (inModal) element.scrollIntoView({ block, behavior: "instant" });
        else glideTo(element, block);
        document.querySelectorAll(".is-found").forEach(old => old.classList.remove("is-found"));
        void element.offsetWidth; // restarts the highlight when the same result is chosen twice
        element.classList.add("is-found");
        setTimeout(() => element.classList.remove("is-found"), 4000);
    }
    const goSection = id => glideTo(document.getElementById(id));
    const card = (grid, id) => $(`${grid} > [onclick*="'${id}'"]`);

    // A details window opens over its own section, so closing it leaves the visitor in the right place
    function openOver(section, open) {
        document.getElementById(section).scrollIntoView({ behavior: "instant" });
        open();
    }
    function openUpazila(id, { list, index, place } = {}) {
        openOver("upazila", () => openUpazilaModal(id, Boolean(list)));
        if (list) pointAt(document.querySelectorAll(`#upazila-unions [data-list="${list}"] li`)[index], { inModal: true });
        if (place) pointAt([...document.querySelectorAll("#modal-content button, #modal-content a")].find(e => place.includes(e.textContent.trim())), { inModal: true });
    }
    function goSpot(id) {
        if (!card("#tourist-grid", id)) $(".tourist-filter-btn").click();
        pointAt(card("#tourist-grid", id));
    }
    function goBranch(id) {
        const search = $("#admin-search-input");
        if (search.value) search.value = "";
        showEveryBranch = true;
        $(".admin-tab-btn").click();
        pointAt(card("#admin-table-body", id));
    }

    // ---------- What can be found ----------
    // rank breaks ties between results that match equally well
    let index = null;
    function buildIndex() {
        const list = [];
        const add = (type, rank, title, sub, names, go, { more = "", item = null } = {}) =>
            list.push({ type, rank, title, sub, go, item, names: [...new Set(names.filter(Boolean).map(fold))], more: fold(more) });

        const section = (id, icon, title, names) => add(["সেগমেন্ট", "Section"], 10, title, [`${icon} এই অংশে যান`, `${icon} Go to this section`], [...title, ...names.split("|")], () => goSection(id));
        section("administration", "🏛️", ["জেলা প্রশাসন (ডিসি অফিস)", "District Administration (DC Office)"], "ডিসি|ডিসি অফিস|ডিসি অফিস টাঙ্গাইল|জেলা প্রশাসক|জেলা প্রশাসকের কার্যালয়|dc|dc office|deputy commissioner|office");
        section("emergency", "🚨", ["জরুরি সেবা", "Emergency Services"], "জরুরি|জরুরি নম্বর|হটলাইন|হেল্পলাইন|emergency|hotline|helpline|police|পুলিশ|থানা|হাসপাতাল|hospital");
        section("jobs", "💼", ["জব পোর্টাল", "Job Portal"], "চাকরি|চাকরির খবর|চাকুরি|জব|নিয়োগ|job|jobs|chakri|career|circular");
        section("media", "📣", ["সামাজিক যোগাযোগ মাধ্যম ও সংবাদ", "Social Media and News"], "সামাজিক মাধ্যম|ফেসবুক|ফেসবুক গ্রুপ|সংবাদ|খবর|পত্রিকা|নিউজ|facebook|social|social media|news|newspaper");
        section("tourist", "🕌", ["দর্শনীয় স্থান", "Tourist Places"], "ভ্রমণ|পর্যটন|ঘোরার জায়গা|জমিদার বাড়ি|tourist|tourism|places|tour|visit");
        section("upazila", "🗺️", ["১২টি উপজেলা", "12 Upazilas"], "উপজেলা|ইউনিয়ন|পৌরসভা|upazila|upazilas|union|unions|municipality");
        section("heritage", "🏅", ["ঐতিহ্য ও জিআই পণ্য", "Heritage and GI Products"], "জিআই|জিআই পণ্য|ঐতিহ্য|gi|gi product|heritage|মিষ্টি|sweet|sweets|misti");
        section("people", "🌟", ["বিখ্যাত ব্যক্তি", "Famous People"], "বিখ্যাত|সূর্যসন্তান|গুণীজন|famous|people|famous people|personalities");
        section("bot-section", "💬", ["অ্যাসিস্ট্যান্ট", "Assistant"], "বট|চ্যাট|সহকারী|এআই|bot|chat|ai|assistant");
        add(["সেগমেন্ট", "Section"], 10, ["শিক্ষা প্রতিষ্ঠান", "Educational Institutions"], ["🎓 সব প্রতিষ্ঠানের তালিকা", "🎓 The full list"],
            ["শিক্ষা", "শিক্ষা প্রতিষ্ঠান", "স্কুল", "কলেজ", "বিশ্ববিদ্যালয়", "education", "school", "college", "university"], () => openOver("education", openEducationModal));
        add(["জনশুমারি ২০২২", "Census 2022"], 5, ["জনসংখ্যা ও শিক্ষার হার", "Population and Literacy"], ["বিবিএস জনশুমারির তথ্য", "BBS census data"],
            ["জনসংখ্যা", "শুমারি", "জনশুমারি", "লোকসংখ্যা", "শিক্ষার হার", "মুসলিম", "হিন্দু", "নারী", "পুরুষ", "population", "census", "literacy", "demographics", "muslim", "hindu"], () => openOver("home", openDemographicsModal));
        add(["মানচিত্র", "Map"], 5, ["টাঙ্গাইল জেলার মানচিত্র ও সীমানা", "Map and Boundaries of Tangail"], ["আয়তন ৩,৪১৪.৩৫ বর্গ কিমি", "3,414.35 sq km"],
            ["ম্যাপ", "মানচিত্র", "সীমানা", "আয়তন", "নদী", "টাঙ্গাইল", "টাঙ্গাইল জেলা", "map", "boundary", "area", "river", "tangail", "tangail district"], () => openOver("home", openTangailMapModal));

        const HERITAGE_NAMES = {
            "tangail-sari": "শাড়ি|তাঁতের শাড়ি|টাঙ্গাইল শাড়ি|saree|sari|tangail saree",
            "porabari-chomchom": "চমচম|পোড়াবাড়ির চমচম|chomchom|chamcham|porabari chomchom",
            "modhupur-pineapple": "আনারস|pineapple|anaros|anarosh",
            "jamurkir-sondesh": "সন্দেশ|জামুর্কির সন্দেশ|sondesh|sandesh"
        };
        data.giAndHeritages.forEach(h => add(["ঐতিহ্য ও জিআই", "Heritage and GI"], 9, [h.title, h.enTitle], [h.tag, h.enTag],
            [h.title, h.enTitle, ...(HERITAGE_NAMES[h.id] || "").split("|")], () => pointAt(card("#heritage-grid", h.id)), { item: h, more: `${h.shortDesc} ${h.enShortDesc}` }));
        data.touristSpots.forEach(s => add(["দর্শনীয় স্থান", "Tourist Place"], 9, [s.name, s.enName], [s.location, s.enLocation],
            [s.name, s.enName], () => goSpot(s.id), { item: s, more: `${s.location} ${s.enLocation} ${s.category} ${s.enCategory} ${s.summary} ${s.enSummary}` }));
        data.upazilas.forEach(u => {
            const inUpazila = [`${u.name} উপজেলা`, `${u.enName} Upazila`];
            add(["উপজেলা", "Upazila"], 8, inUpazila, [`${u.area} • ${u.unions}`, `${u.enArea} • ${u.enUnions}`],
                [u.name, u.enName, ...inUpazila], () => openUpazila(u.id), { item: u, more: `${u.highlights} ${u.enHighlights}` });
            u.unionNames.forEach(([bn, en], i) => add(["ইউনিয়ন", "Union"], 7, [`${bn} ইউনিয়ন`, `${en} Union`], inUpazila,
                [bn, en, `${bn} ইউনিয়ন`, `${en} Union`, `${bn} ${u.name}`, `${en} ${u.enName}`], () => openUpazila(u.id, { list: "unions", index: i })));
            u.municipalityNames.forEach(([bn, en], i) => add(["পৌরসভা", "Municipality"], 4, [`${bn} পৌরসভা`, `${en} Municipality`], inUpazila,
                [`${bn} পৌরসভা`, `${en} Municipality`, `${en} Pourashava`, ...(bn === u.name ? [] : [bn, en])], () => openUpazila(u.id, { list: "municipalities", index: i })));
            u.attractions.filter(([, , target]) => ![...data.touristSpots, ...data.temples].some(p => p.id === target))
                .forEach(([bn, en]) => add(["আকর্ষণ", "Attraction"], 6, [bn, en], inUpazila, [bn, en], () => openUpazila(u.id, { place: [bn, en] })));
        });
        data.temples.forEach(t => {
            const home = data.upazilas.find(u => u.enName === t.enUpazila);
            const short = home.attractions.find(([, , target]) => target === t.id) || [];
            add(["মন্দির", "Temple"], 6, [t.name, t.enName], [t.location, t.enLocation], [t.name, t.enName, short[0], short[1]],
                () => openUpazila(home.id, { place: [t.name, t.enName, short[0], short[1]] }), { item: t });
        });
        data.famousSweets.forEach(s => add(["মিষ্টির দোকান", "Sweet Shop"], 6, [s.name, s.enName], [s.location, s.enLocation],
            [s.name, s.enName], () => openOver("heritage", () => openSweetModal(s.id)), { item: s, more: [s.speciality, s.enSpeciality, ...s.famousItems, ...(s.enFamousItems || [])].join(" ") }));
        data.famousPersonalities.forEach(p => add(["বিখ্যাত ব্যক্তি", "Famous Person"], 7, [p.name, p.enName], [p.years, p.enYears],
            [p.name, p.enName], () => pointAt(card("#personalities-list", p.id)), { item: p, more: `${p.desc} ${p.enDesc}` }));
        data.education.forEach((e, i) => add(["শিক্ষা প্রতিষ্ঠান", "Institution"], 6, [e.name, e.enName], [e.location, e.enLocation], [e.name, e.enName],
            () => { openOver("education", openEducationModal); pointAt(document.querySelectorAll("#modal-content article")[i], { inModal: true }); }, { item: e }));
        data.emergencyServices.forEach((group, g) => group.items.forEach((e, i) => add(["জরুরি সেবা", "Emergency"], 5, [e.title, e.enTitle], [`${e.number} • ${e.desc}`, `${e.number} • ${e.enDesc || e.desc}`],
            [e.title, e.enTitle, e.number, group.category, group.enCategory], () => pointAt($("#emergency-container").children[g].querySelectorAll("h4")[i].parentElement.parentElement), { more: `${e.desc} ${e.enDesc}` })));
        data.districtAdministration.branches.forEach(b => add(["ডিসি অফিসের শাখা", "DC Office Branch"], 5, [b.branch, b.enBranch], [`${b.room} • ${b.phone}`, `${b.enRoom} • ${b.phone}`],
            [b.branch, b.enBranch], () => goBranch(b.id), { item: b, more: `${b.officer} ${b.enOfficer} ${b.services} ${b.enServices} ${b.room} ${b.enRoom}` }));
        Object.values(data.mediaLinks).flat().forEach(m => add(["যোগাযোগ মাধ্যম", "Media"], 5, [m.name, m.enName], [m.note, m.enNote],
            [m.name, m.enName], () => pointAt($(`#media [href="${m.link}"]`))));
        data.clubs.forEach(c => add(["ক্লাব", "Club"], 7, [c.name, c.enName], [c.location, c.enLocation], [c.name, c.enName],
            () => { scrollToBot(); sendPresetPrompt(currentLang === "en" ? c.enName : c.name); }, { item: c, more: `${c.desc} ${c.enDesc}` }));
        return list;
    }

    // ---------- Matching ----------
    // English spellings of Bangla names vary (Korotia/Karatia, Silimpur/Shilimpur), so compare a simplified form
    const simple = text => /[a-z]/.test(text) ? text
        .replace(/ee|y/g, "i").replace(/oo|ou/g, "u").replace(/sh/g, "s").replace(/ph/g, "f").replace(/v/g, "bh").replace(/z/g, "j").replace(/o/g, "a").replace(/([a-z])\1+/g, "$1") : text;

    function distance(a, b, limit) {
        if (Math.abs(a.length - b.length) > limit) return limit + 1;
        let row = Array.from({ length: b.length + 1 }, (_, i) => i);
        for (let i = 1; i <= a.length; i++) {
            const next = [i];
            for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
            row = next;
        }
        return row[b.length];
    }

    function scoreName(name, query, words) {
        if (name === query) return 100;
        if (name.startsWith(`${query} `)) return 84;
        const nameWords = name.split(" ");
        if (name.startsWith(query)) return 80;
        if (words.every(word => nameWords.some(other => other === word))) return 76;
        if (words.every(word => nameWords.some(other => other.startsWith(word)))) return 70;
        if (/^[a-z ]{5,}$/.test(query) && simple(name) === simple(query)) return 74;
        if (name.length > 2 && ` ${query} `.includes(` ${name} `)) return 60;
        return query.length > 2 && name.includes(query) ? 50 : 0;
    }

    function search(text) {
        const query = fold(text);
        if (!query) return [];
        index ??= buildIndex();
        const words = query.split(" ");
        const known = new Map(find(text).map(({ item, score, whole }) => [item, (whole ? 85 : 60) + Math.min(10, score / 2)]));
        const rate = entry => {
            const best = Math.max(known.get(entry.item) || 0, ...entry.names.map(name => scoreName(name, query, words)));
            if (best) return best;
            if (query.length > 2 && words.every(word => entry.more.includes(word))) return 20;
            return 0;
        };
        let found = index.map(entry => ({ entry, score: rate(entry) }));
        if (!found.some(f => f.score >= 50) && query.length > 3) {
            const plain = simple(query);
            const limit = plain.length > 6 ? 2 : 1;
            found = found.map(({ entry, score }) => {
                const gap = Math.min(...entry.names.map(name => distance(simple(name), plain, limit)));
                return { entry, score: gap <= limit ? 48 - gap * 5 : score };
            });
        }
        return found.filter(f => f.score).sort((a, b) => b.score - a.score || b.entry.rank - a.entry.rank).map(f => f.entry);
    }
    return { search };
})();

// ---------- Search box ----------
let searchResults = [];
let searchActive = 0;

function setupSearch() {
    const input = document.getElementById("global-search-input");
    const dropdown = document.getElementById("search-results-dropdown");
    const clearBtn = document.getElementById("clear-search-btn");

    const update = () => {
        const query = input.value.trim();
        clearBtn.classList.toggle("hidden", !query);
        if (!query) return closeSearch();
        searchResults = siteSearch.search(query);
        searchActive = 0;
        renderSearchResults();
    };
    input.addEventListener("input", update);
    input.addEventListener("focus", update);
    input.addEventListener("keydown", event => {
        if (event.isComposing) return;
        if (event.key === "Escape") return closeSearch();
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        const shown = Math.min(searchResults.length, 8);
        if (!shown) return;
        event.preventDefault();
        searchActive = (searchActive + (event.key === "ArrowDown" ? 1 : shown - 1)) % shown;
        renderSearchResults();
        dropdown.children[searchActive].scrollIntoView({ block: "nearest", behavior: "instant" });
    });
    document.getElementById("global-search-form").addEventListener("submit", event => {
        event.preventDefault();
        if (!input.value.trim()) return input.focus();
        searchResults = siteSearch.search(input.value);
        if (searchResults.length) handleSearchSelect(Math.min(searchActive, searchResults.length - 1));
        else renderSearchResults();
    });
    clearBtn.addEventListener("click", () => {
        input.value = "";
        update();
        input.focus();
    });
    document.addEventListener("click", event => {
        if (!event.target.closest("#global-search-form")) closeSearch();
    });
}

function closeSearch() {
    document.getElementById("search-results-dropdown").classList.add("hidden");
    document.getElementById("global-search-input").setAttribute("aria-expanded", "false");
}

// Popular searches go straight to the best match
function quickSearch(term) {
    searchResults = siteSearch.search(term);
    if (searchResults.length) handleSearchSelect(0);
}

function handleSearchSelect(position) {
    const result = searchResults[position];
    if (!result) return;
    document.getElementById("global-search-input").blur(); // puts the phone keyboard away
    closeSearch();
    result.go();
}

function askBotFromSearch() {
    const question = document.getElementById("global-search-input").value;
    closeSearch();
    scrollToBot();
    sendPresetPrompt(question);
}

function renderSearchResults() {
    const dropdown = document.getElementById("search-results-dropdown");
    const lang = currentLang === "en" ? 1 : 0;
    document.getElementById("global-search-input").setAttribute("aria-expanded", "true");
    dropdown.classList.remove("hidden");
    dropdown.innerHTML = searchResults.length ? searchResults.slice(0, 8).map((result, i) => `
        <button type="button" onclick="handleSearchSelect(${i})" class="w-full min-h-[56px] px-3.5 py-2.5 text-left transition flex items-center justify-between gap-3 group ${i === searchActive ? "bg-emerald-50 dark:bg-slate-800" : "hover:bg-slate-50 dark:hover:bg-slate-800/80"}">
            <span class="min-w-0">
                <span class="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 rounded mr-1">${result.type[lang]}</span>
                <span class="font-semibold text-sm text-slate-900 dark:text-white">${result.title[lang] || result.title[0]}</span>
                <span class="block text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">${result.sub[lang] || result.sub[0] || ""}</span>
            </span>
            <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform shrink-0"></i>
        </button>`).join("") : `
        <div class="p-5 text-center text-slate-600 dark:text-slate-300 text-sm">
            <p class="mb-3">${lang ? "Nothing on the site matches this. Try another spelling, or ask the assistant." : "সাইটে এমন কিছু পাওয়া যায়নি। অন্য বানানে লিখুন, অথবা অ্যাসিস্ট্যান্টকে জিজ্ঞেস করুন।"}</p>
            <button type="button" onclick="askBotFromSearch()" class="min-h-[44px] px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold">${lang ? "Ask the assistant" : "অ্যাসিস্ট্যান্টকে জিজ্ঞেস করুন"}</button>
        </div>`;
    lucide.createIcons();
}
