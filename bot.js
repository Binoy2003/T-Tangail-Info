// Built-in answers for the chat when the AI service is unavailable.
// One question gives one answer: every known name in the question is scored, the
// longest (most specific) match wins, and only the detail that was asked is returned.

const generateBotReply = (() => {
    const data = TANGAIL_DATA;

    // ---------- Text matching ----------
    // Removes spelling differences that people mix up (ি/ী, ু/ূ, ন/ণ, শ/ষ/স, ড/ড়, য/য়)
    function fold(text) {
        return String(text).toLowerCase().normalize("NFC")
            .replace(/[০-৯]/g, d => d.charCodeAt(0) - 0x09E6)
            .replace(/ব\u09BC/g, "র")
            .replace(/[\u09BC\u0981\u200c\u200d]/g, "")
            .replace(/ী/g, "ি").replace(/ূ/g, "ু").replace(/ণ/g, "ন").replace(/[শষ]/g, "স")
            .replace(/[^\u0980-\u09FFa-z0-9]+/g, " ")
            .trim();
    }

    const BN_ENDINGS = "র ের এর যের যে ে তে েতে য ই ও টি টা টির টার টিতে টাতে কে গুলো গুলি গুলোর গুলির রা দের সহ".split(" ").map(fold);
    const EN_ENDINGS = "s es er r e te ke ta ti tar tir gulo".split(" ");
    const ENDINGS = new Set([...BN_ENDINGS, ...EN_ENDINGS]);

    const sameWord = (word, wanted) =>
        word === wanted || (wanted.length > 1 && word.startsWith(wanted) && ENDINGS.has(word.slice(wanted.length)));

    // An alias matches when all of its words are in the question, in any order
    function matchAlias(alias, words) {
        const used = [];
        for (const wanted of alias) {
            const index = words.findIndex((word, i) => !used.includes(i) && sameWord(word, wanted));
            if (index < 0) return null;
            used.push(index);
        }
        return { used, score: alias.join("").length };
    }

    function bestAlias(aliases, words) {
        let best = null;
        for (const alias of aliases) {
            const match = matchAlias(alias, words);
            if (match && (!best || match.score > best.score)) best = match;
        }
        return best;
    }

    const aliasList = text => text.split("|").map(a => fold(a).split(" ").filter(Boolean)).filter(a => a.length);

    // ---------- What is being asked about it ----------
    const FACETS = Object.entries({
        howto: "কিভাবে যাব|কিভাবে যাবো|কিভাবে যাওয়া|কিভাবে যেতে|কেমনে যাব|কেমনে যাবো|যাতায়াত|যাওয়ার উপায়|যাবো কিভাবে|how go|how get|how reach|how travel|kivabe jabo|kibhabe jabo|kemne jabo|jabo kivabe|kivabe jawa|route",
        phone: "ফোন|নম্বর|নাম্বার|নাম্বর|মোবাইল|হটলাইন|যোগাযোগ|phone|number|contact|hotline|helpline|nambar|nombor|mobile",
        price: "দাম|মূল্য|কত টাকা|টিকেট|টিকিট|প্রবেশ ফি|ফি|ভাড়া|price|cost|ticket|fee|how much|dam|koto taka",
        time: "সময়সূচি|সময়|কখন|কয়টায়|কয়টা থেকে|খোলা|বন্ধ|open|opening|close|closed|hours|timing|kokhon|khola|kobe khola",
        area: "আয়তন|কত বড়|area|how big|ayoton",
        unions: "ইউনিয়ন|পৌরসভা|union|municipality|municipalities",
        founded: "কবে প্রতিষ্ঠিত|প্রতিষ্ঠিত|প্রতিষ্ঠাতা|প্রতিষ্ঠা|কত সালে|কোন সালে|কবে|নির্মাণ|নির্মিত|founded|established|built|founder|when|kobe|protistha",
        history: "ইতিহাস|history|itihas",
        website: "ওয়েবসাইট|website|web site",
        location: "কোথায়|কই|কোন জায়গায়|কোন উপজেলায়|অবস্থান|অবস্থিত|ঠিকানা|লোকেশন|ম্যাপ|মানচিত্র|where|location|located|address|map|kothay|kothai|koi"
    }).map(([id, words]) => ({ id, aliases: aliasList(words) }));

    // ---------- Known names ----------
    const UPAZILAS = {
        "tangail-sadar": "টাঙ্গাইল সদর|সদর উপজেলা|tangail sadar|sadar upazila",
        mirzapur: "মির্জাপুর|মির্যাপুর|mirzapur",
        modhupur: "মধুপুর|madhupur|modhupur",
        dhanbari: "ধনবাড়ী|dhanbari|dhonbari",
        gopalpur: "গোপালপুর|gopalpur",
        bhuapur: "ভূঞাপুর|ভূয়াপুর|ভুয়াপুর|ভূঁইয়াপুর|bhuapur|vuapur|bhuiyapur",
        ghatail: "ঘাটাইল|ghatail",
        kalihati: "কালিহাতী|kalihati",
        nagarpur: "নাগরপুর|nagarpur",
        delduar: "দেলদুয়ার|delduar",
        basail: "বাসাইল|basail",
        sakhipur: "সখীপুর|সখিপুর|sakhipur|shakhipur"
    };
    const SPOTS = {
        "mohera-zamindar-bari": "মহেরা|মহেরা জমিদার বাড়ি|মহেড়া|mohera|mahera",
        "dhanbari-nawab-palace": "ধনবাড়ী নবাব|নবাব বাড়ি|নওয়াব বাড়ি|নবাব মঞ্জিল|nawab bari|nawab palace|nawab manzil|dhanbari nawab",
        "201-gombuj-mosque": "২০১ গম্বুজ|২০১ গম্বুজ মসজিদ|গম্বুজ মসজিদ|201 dome|201 dome mosque|201 gombuj|dome mosque",
        "atiya-mosque": "আতিয়া|আতিয়া মসজিদ|১০ টাকার নোট|atiya|atia|atiya mosque|atia mosque",
        "korotia-zamindar-bari": "করটিয়া জমিদার|করটিয়া|karatia|korotia|korotia zamindar",
        "bangabandhu-bridge-resort": "যমুনা সেতু|যমুনা ব্রিজ|বঙ্গবন্ধু সেতু|যমুনা|jamuna bridge|jamuna|bangabandhu bridge",
        "pakutia-zamindar-bari": "পাকুটিয়া|পাকুটিয়া জমিদার|pakutia|pakutia zamindar",
        "basulia-chapra-beel": "বাসুলিয়া|চাপড়া বিল|মিনি কক্সবাজার|basulia|chapra beel",
        "modhupur-national-park": "জাতীয় উদ্যান|মধুপুর উদ্যান|মধুপুর গড়|মধুপুর বন|শালবন|national park|madhupur forest|sal forest"
    };
    const TEMPLES = {
        "boro-kali-bari": "বড় কালী বাড়ি|বড় কালীবাড়ি|কালীবাড়ি|কালী বাড়ি|boro kali bari|kali bari|kalibari",
        "baro-shibaloy-mandir": "বারো শিবালয়|শিবালয়|উপেন্দ্র সরোবর|baro shibaloy|shibaloy|upendra sarobar",
        "pakutia-radhagobinda-mandir": "পাকুটিয়া মন্দির|পাকুটিয়া রাধাগোবিন্দ|pakutia temple|pakutia mandir",
        "kumudini-mandir-complex": "কুমুদিনী মন্দির|নাটমন্দির|kumudini temple|kumudini mandir",
        "mohera-zamindar-temples": "মহেরা মন্দির|মহেরা জমিদার বাড়ি মন্দির|mohera temple|mohera mandir",
        "delduar-radhagobinda-mandir": "রাধাগোবিন্দ|দেলদুয়ার রাধাগোবিন্দ|দেলদুয়ার মন্দির|radhagobinda|delduar temple",
        "elenga-shib-mandir": "এলেঙ্গা মন্দির|এলেঙ্গা শিব মন্দির|শিব মন্দির|elenga temple|elenga shib mandir",
        "korotia-ramakrishna-ashram": "রামকৃষ্ণ|রামকৃষ্ণ সেবাশ্রম|রামকৃষ্ণ আশ্রম|ramakrishna|ramkrishna"
    };
    const SWEETS = {
        "porabari-chomchom-origin": "চমচম|পোড়াবাড়ি|পোড়াবাড়ির চমচম|chomchom|chamcham|porabari|porabarir chomchom",
        "joykali-mishtanna-bhandar": "জয়কালী|জয়কালী মিষ্টান্ন|joykali|joykali mishtanna|joykali sweets",
        "gopal-mishtanna-bhandar": "গোপাল|গোপাল মিষ্টান্ন|gopal|gopal mishtanna|gopal sweets",
        "phoni-mishtanna-bhandar": "ফনিন্দ্র|ফণীন্দ্র|ফনিন্দ্র মিষ্টান্ন|ফণী|ফনি|ফণী মিষ্টান্ন|phonindra|fonindra|phoni|foni|phani",
        "indutir-doi": "ইন্দুটির দই|ইন্দুটি|দই|ইনটু|ইনটুর দই|টিউব দই|indutir doi|induti|doi|yogurt|yoghurt|curd|intu",
        "karatia-dhoni-doi": "ধনী দই|ধনী দধি|ধনীর দই|ধনী মিষ্টান্ন|করটিয়া ধনী|করটিয়ার দই|করটিয়া দই|dhoni doi|dhoni|karatia doi|korotia doi",
        "gour-ghosh-doi": "গৌর ঘোষ|গৌড় ঘোষ|গৌর ঘোষের দই|গৌর ঘোষ দধি|পার্ক বাজারের দই|gour ghosh|gouro ghosh|gaur ghosh",
        "jamurkir-sondesh-sweet": "জামুর্কি|জামুর্কির সন্দেশ|সন্দেশ|jamurki|sondesh|sandesh"
    };
    const HERITAGE = {
        "tangail-sari": "শাড়ি|শাড়ী|তাঁত|তাঁতের শাড়ি|টাঙ্গাইল শাড়ি|পাথরাইল|বাজিতপুর|saree|sari|sharee|handloom|pathrail",
        "modhupur-pineapple": "আনারস|মধুপুরের আনারস|pineapple|anaros|anarosh|madhupur pineapple"
    };
    const SCHOOLS = [
        "মাভাবিপ্রবি|এমবিএসটিইউ|ভাসানী বিশ্ববিদ্যালয়|ভাসানী বিজ্ঞান প্রযুক্তি বিশ্ববিদ্যালয়|mbstu|bhashani university",
        "সা'দত কলেজ|সাদত কলেজ|করটিয়া কলেজ|saadat|sadat college|saadat college|karatia college|korotia college",
        "টাঙ্গাইল মেডিকেল|টাঙ্গাইল মেডিকেল কলেজ|মেডিকেল কলেজ|tangail medical|tangail medical college|medical college",
        "ক্যাডেট কলেজ|মির্জাপুর ক্যাডেট কলেজ|cadet college|cadet|mirzapur cadet college",
        "কুমুদিনী মেডিকেল|কুমুদিনী উইমেন্স মেডিকেল কলেজ|kumudini medical|kumudini medical college",
        "বিন্দুবাসিনী|বিন্দুবাসিনী বালক|বিন্দুবাসিনী বয়েজ|bindubashini|bindubasini|bindubashini boys",
        "বিন্দুবাসিনী বালিকা|বিন্দুবাসিনী গার্লস|bindubashini girls|bindubasini girls",
        "পলিটেকনিক|টাঙ্গাইল পলিটেকনিক|polytechnic|tangail polytechnic",
        "কুমুদিনী কলেজ|কুমুদিনী সরকারি কলেজ|কুমুদিনী মহিলা কলেজ|kumudini college|kumudini government college",
        "এম এম আলী কলেজ|মোহাম্মদ আলী কলেজ|কাগমারী কলেজ|mm ali college|m m ali college|mohammad ali college",
        "ভারতেশ্বরী|ভারতেশ্বরী হোমস|bharateswari|bharateswari homes|bharateshwari",
        "টেক্সটাইল কলেজ|টেক্সটাইল ইঞ্জিনিয়ারিং|টেক্সটাইল ইঞ্জিনিয়ারিং কলেজ|textile college|textile engineering",
        "সৃষ্টি|সৃষ্টি স্কুল|সৃষ্টি একাডেমিক|সৃষ্টি একাডেমিক স্কুল|সৃষ্টি একাডেমি|sristy|srishti|sristy academic school|sristy school"
    ];
    const PEOPLE = {
        bhashani: "ভাসানী|মওলানা ভাসানী|মাওলানা ভাসানী|আবদুল হামিদ খান|কাগমারী সম্মেলন|bhashani|bhasani|mawlana bhashani|maulana bhashani",
        "shamsul-huq": "শামসুল হক|shamsul huq|shamsul haque|shamsul hoque",
        "abu-sayeed-chowdhury": "আবু সাঈদ চৌধুরী|বিচারপতি আবু সাঈদ|abu sayeed|abu sayeed chowdhury|abu sayed chowdhury",
        "nawab-ali-chowdhury": "নওয়াব আলী|নবাব আলী|নওয়াব আলী চৌধুরী|নবাব আলী চৌধুরী|nawab ali|nawab ali chowdhury",
        "kader-siddique": "কাদের সিদ্দিকী|বঙ্গবীর|কাদেরিয়া|কাদেরিয়া বাহিনী|kader siddique|kader siddiqui|bangabir|kaderia",
        "mamunur-rashid": "মামুনুর রশীদ|mamunur rashid",
        manna: "মান্না|নায়ক মান্না|manna",
        "rp-saha": "রণদা|রণদা প্রসাদ|রণদা প্রসাদ সাহা|আর পি সাহা|আরপি সাহা|দানবীর|ranada|r p saha|rp saha|ranada prasad saha",
        "ibrahim-khan": "ইব্রাহীম খাঁ|ইব্রাহিম খান|প্রিন্সিপাল ইব্রাহীম|ibrahim khan|principal ibrahim"
    };
    const CLUBS = {
        "thunder-titans": "থান্ডার টাইটান|থান্ডার টাইটানস|থান্ডার টাইটান্স|থান্ডার টাইটেন|থান্ডার টাইটেনস|থান্ডার টাইটেন্স|থান্ডার|টাইটান|টাইটানস|টাইটান্স|thunder titans|thunder titan|thundertitans|thundertitan|thander titan|thander titans|thunder|titans|titan"
    };
    const BRANCHES = {
        "adc-general": "এডিসি সার্বিক|adc general|এডিসি জেনারেল",
        "adm-office": "এডিএম|অতিরিক্ত জেলা ম্যাজিস্ট্রেট|adm",
        "adc-revenue": "এডিসি রাজস্ব|adc revenue",
        "adc-education": "এডিসি শিক্ষা|adc education",
        "ddlg-office": "ডিডিএলজি|স্থানীয় সরকার|ddlg|local government",
        "ndc-nejarat": "নেজারত|এনডিসি|nejarat|ndc",
        "general-branch": "সাধারণ শাখা|general branch|general section",
        "e-service-frontdesk": "ই সেবা|ই সেবা কেন্দ্র|ফ্রন্ট ডেস্ক|e service|front desk",
        "record-room": "রেকর্ড রুম|খতিয়ান|পর্চা|খতিয়ান নকল|record room|khatian|porcha",
        "revenue-branch": "রাজস্ব শাখা|revenue branch|revenue section",
        "la-branch": "এলএ শাখা|ভূমি অধিগ্রহণ|ভূমি হুকুমদখল|হুকুমদখল|la branch|land acquisition",
        "establishment-branch": "সংস্থাপন|establishment section|establishment branch",
        "treasury-branch": "ট্রেজারি|স্ট্যাম্প|treasury|stamp",
        "judicial-munshikhana": "মুন্সিখানা|জেএম শাখা|munshikhana|jm branch",
        "disaster-relief": "ত্রাণ|ত্রাণ পুনর্বাসন|relief",
        "expatriate-cell": "প্রবাসী|প্রবাসী কল্যাণ|expatriate|probashi",
        "confidential-branch": "গোপনীয় শাখা|confidential"
    };

    const entities = [];
    const addAll = (type, items, names) => {
        for (const item of items) {
            if (names[item.id]) entities.push({ type, item, aliases: aliasList(names[item.id]) });
        }
    };
    addAll("spot", data.touristSpots, SPOTS);
    addAll("temple", data.temples, TEMPLES);
    addAll("sweet", data.famousSweets, SWEETS);
    addAll("heritage", data.giAndHeritages, HERITAGE);
    addAll("person", data.famousPersonalities, PEOPLE);
    addAll("club", data.clubs, CLUBS);
    addAll("branch", data.districtAdministration.branches, BRANCHES);
    addAll("upazila", data.upazilas, UPAZILAS);
    data.education.forEach((item, i) => {
        if (SCHOOLS[i]) entities.push({ type: "school", item, aliases: aliasList(SCHOOLS[i]) });
    });

    // ---------- General topics ----------
    const TOPICS = Object.entries({
        greeting: "হাই|হ্যালো|হেলো|সালাম|আসসালামু আলাইকুম|আসসালামুআলাইকুম|নমস্কার|আদাব|কেমন আছ|কেমন আছেন|কেমন আছো|শুভ সকাল|hi|hello|hey|salam|assalamu alaikum|kemon acho|kemon achen|how are you|good morning",
        thanks: "ধন্যবাদ|থ্যাংকস|থ্যাংক ইউ|thanks|thank you|dhonnobad",
        about: "তুমি কে|আপনি কে|তোমার নাম|আপনার নাম|কি করতে পার|কি কি পার|সরকারি ওয়েবসাইট|এই ওয়েবসাইট|who are you|your name|what can you do|this website|tumi ke|apni ke",
        muslim: "মুসলিম কত|মুসলমান কত|মুসলিম|মুসলমান|muslim",
        hindu: "হিন্দু|হিন্দু কত|hindu",
        christian: "খ্রিস্টান|খ্রিষ্টান|গারো|christian|garo",
        gender: "পুরুষ|নারী কত|ছেলে|মেয়ে|নারী পুরুষ|male|female|sex ratio",
        literacy: "শিক্ষার হার|সাক্ষরতা|সাক্ষরতার হার|literacy|literacy rate",
        density: "ঘনত্ব|জনসংখ্যার ঘনত্ব|density|population density",
        population: "জনসংখ্যা|লোকসংখ্যা|কত মানুষ|কত লোক|জনশুমারি|আদমশুমারি|শুমারি|population|census|how many people|jonosonkha",
        boundary: "সীমানা|চতুর্সীমা|উত্তরে|দক্ষিণে|পূর্বে|পশ্চিমে|boundary|boundaries|border|neighbouring|neighboring",
        rivers: "নদী|নদ নদী|river|nodi",
        gi: "জিআই|জিআই পণ্য|ভৌগোলিক নির্দেশক|gi|gi product|geographical indication",
        sweets: "মিষ্টি|মিষ্টির দোকান|মিষ্টান্ন|sweet|sweet shop|dessert|misti|mishti",
        temples: "মন্দির|temple|mandir|পূজা",
        mosques: "মসজিদ|mosque|masjid|mosjid",
        zamindar: "জমিদার বাড়ি|জমিদারবাড়ি|রাজবাড়ি|প্রাসাদ|zamindar|palace|jomidar bari|jamidar bari",
        spots: "দর্শনীয়|দর্শনীয় স্থান|পর্যটন|পর্যটন কেন্দ্র|বেড়ানোর জায়গা|বেড়াতে|ঘুরতে|ঘোরার জায়গা|দেখার জায়গা|দেখার কি আছে|কি দেখার আছে|tourist|tourist spot|tourism|places to visit|place to visit|visit|sightseeing|ghurar jayga|ghurte|dekhar jayga",
        upazilas: "উপজেলা|কয়টি উপজেলা|কতটি উপজেলা|উপজেলার নাম|upazila|upazilla|sub district",
        women: "নারী নির্যাতন|শিশু নির্যাতন|নারী শিশু|নারী হেল্পলাইন|women helpline|child abuse|women child",
        corruption: "দুর্নীতি|দুদক|corruption|acc",
        ambulance: "অ্যাম্বুলেন্স|এম্বুলেন্স|এ্যাম্বুলেন্স|ambulance",
        hospital: "হাসপাতাল|ডাক্তার|চিকিৎসা|স্বাস্থ্য|স্বাস্থ্যসেবা|হসপিটাল|hospital|doctor|health|clinic|haspatal",
        sp: "এসপি|পুলিশ সুপার|এসপি অফিস|sp|sp office|superintendent of police",
        kumudini: "কুমুদিনী|কুমুদিনী হাসপাতাল|kumudini|kumudini hospital",
        general: "জেনারেল হাসপাতাল|সদর হাসপাতাল|২৫০ শয্যা|general hospital|sadar hospital",
        police: "পুলিশ|থানা|ওসি|police|police station|thana",
        fire: "ফায়ার|ফায়ার সার্ভিস|আগুন|দমকল|fire|fire service|agun",
        power: "বিদ্যুৎ|পল্লী বিদ্যুৎ|কারেন্ট|electricity|power|bidyut|current",
        emergency: "জরুরি|জরুরি নম্বর|জরুরি সেবা|৯৯৯|emergency|999|joruri",
        info: "৩৩৩|সরকারি সেবা|333",
        dcoffice: "ডিসি|ডিসি অফিস|জেলা প্রশাসক|জেলা প্রশাসন|জেলা প্রশাসকের কার্যালয়|dc|dc office|deputy commissioner|district administration",
        land: "ভূমি অফিস|উপজেলা ভূমি অফিস|ভূমি|জমি|জমির কাগজ|এসিল্যান্ড|এসি ল্যান্ড|সহকারী কমিশনার ভূমি|তহশিল|পর্চা|ই পর্চা|খতিয়ান|মিউটেশন|নামজারি|খাজনা|ভূমি উন্নয়ন কর|মৌজা ম্যাপ|land|land office|upazila land office|acland|ac land|porcha|khatian|mutation|namjari|land tax|khajna|bhumi office|vumi office",
        uno: "ইউএনও|উপজেলা নির্বাহী|uno",
        social: "ফেসবুক|ফেসবুক গ্রুপ|ফেসবুক পেজ|সামাজিক যোগাযোগ|সামাজিক যোগাযোগ মাধ্যম|facebook|facebook group|facebook page|social media",
        news: "পত্রিকা|সংবাদপত্র|সংবাদ|খবর|আজকের খবর|নিউজ|নিউজ পোর্টাল|news|newspaper|news portal",
        jobs: "চাকরি|চাকুরি|জব|নিয়োগ|নিয়োগ বিজ্ঞপ্তি|job|jobs|career|recruitment|circular|chakri",
        schools: "শিক্ষা প্রতিষ্ঠান|কলেজ|স্কুল|বিশ্ববিদ্যালয়|বিদ্যালয়|মাদ্রাসা|school|college|university|educational institution|education",
        people: "বিখ্যাত ব্যক্তিরা|সূর্যসন্তান|সূর্য সন্তান|বিখ্যাত ব্যক্তি|বিখ্যাত মানুষ|কৃতি সন্তান|কৃতী সন্তান|গুণী|বরেণ্য|মুক্তিযোদ্ধা|famous people|famous person|notable people|personalities",
        famous: "কিসের জন্য বিখ্যাত|কেন বিখ্যাত|বিখ্যাত কি|বিখ্যাত|famous for|famous|bikkhato"
    }).map(([id, words]) => ({ id, aliases: aliasList(words) }));

    // Everyday places the site keeps no list of: point to a live map search
    const NEARBY = [
        ["হোটেল|আবাসিক হোটেল|রিসোর্ট|থাকার জায়গা|hotel|resort", "hotel", "হোটেল"],
        ["রেস্টুরেন্ট|রেস্তোরাঁ|খাবারের দোকান|restaurant", "restaurant", "রেস্টুরেন্ট"],
        ["ব্যাংক|bank", "bank", "ব্যাংক"],
        ["এটিএম|বুথ|atm", "ATM", "এটিএম"],
        ["ফার্মেসি|ওষুধ|ঔষধ|pharmacy|medicine", "pharmacy", "ফার্মেসি"],
        ["পেট্রোল পাম্প|তেলের পাম্প|petrol pump|fuel", "petrol pump", "পেট্রোল পাম্প"],
        ["ব্লাড ব্যাংক|রক্ত|blood|blood bank", "blood bank", "ব্লাড ব্যাংক"],
        ["বাস স্ট্যান্ড|বাসস্ট্যান্ড|bus stand|bus station|bus terminal", "bus stand", "বাসস্ট্যান্ড"],
        ["রেল স্টেশন|রেলস্টেশন|ট্রেন|railway station|train station|train", "railway station", "রেলস্টেশন"],
        ["পোস্ট অফিস|ডাকঘর|post office", "post office", "ডাকঘর"],
        ["পাসপোর্ট|পাসপোর্ট অফিস|passport|passport office", "passport office", "পাসপোর্ট অফিস"]
    ].map(([names, query, bn]) => ({ aliases: aliasList(names), query, bn }));

    const FILLER = aliasList("জেলা|জেলার|সম্পর্কে|সম্বন্ধে|বিষয়ে|নিয়ে|বলো|বলুন|বল|জানাও|জানতে|চাই|তথ্য|কিছু|কি|আমাকে|সব|district|about|tell|me|info|information|something|what|is|the|of|in|a|somporke|bolo|kichu|zila|jela|জেলাটি|পরিচিতি|বিস্তারিত|details");
    const DISTRICT = aliasList("টাঙ্গাইল|টাংগাইল|tangail");
    const PRONOUNS = aliasList("সেখানে|ওখানে|এখানে|সেটা|সেটি|ওটা|ওটি|এটা|এটি|তার|তাঁর|উনার|ওনার|there|it|its|that|him|his|her|shekhane|okhane|ota|eta|oita");
    const JOINERS = aliasList("আর|ও|এবং|নাকি|and|or|vs|ar|ebong");
    const BANGLISH = new Set("ki kii kothay kothai koi koto kobe kokhon kivabe kibhabe kemne kemon jabo jawa ase ache achhe er ar ta gulo bolo bolen dao den lagbe khabo pabo pawa jay kon konta keno ke amake ami tumi apni dam jaite jete doi misti chakri nambar somporke shomporke".split(" "));

    function answerInEnglish(question, words) {
        if (/[\u0980-\u09FF]/.test(question)) return false;
        return !words.some(word => BANGLISH.has(word));
    }

    // ---------- Answer building ----------
    const pick = (obj, key, en) => {
        const enKey = "en" + key[0].toUpperCase() + key.slice(1);
        return (en && obj[enKey]) || obj[key] || "";
    };
    const nameOf = (item, en) => pick(item, item.name ? "name" : "title", en);
    const lines = (...parts) => parts.flat().filter(Boolean).join("\n");
    const list = items => items.map(item => `• ${item}`);
    const mapLink = (query, en) =>
        `📍 [${en ? "Open in Google Maps" : "গুগল ম্যাপে দেখুন"}](https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)})`;
    const head = (icon, title) => `${icon} **${title}**\n`;
    const phoneRows = (title, en, type) => data.emergencyServices.flatMap(c => c.items)
        .filter(item => title.test(item.enTitle) && (!type || item.type === type))
        .map(item => `${pick(item, "title", en)}: **${item.number}**${type === "ambulance" ? ` (${pick(item, "desc", en)})` : ""}`);

    function mapQueryOf({ type, item }) {
        if (item.mapQuery) return item.mapQuery;
        if (type === "upazila") return `${item.enName} Upazila, Tangail`;
        if (item.id === "tangail-sari") return "Pathrail, Delduar, Tangail";
        if (item.id === "modhupur-pineapple") return "Madhupur, Tangail";
        return `${item.enName || item.enTitle}, Tangail`;
    }

    const NO_DETAIL = en => en
        ? "I don't have confirmed information about that detail. Here is what I know:"
        : "এই নির্দিষ্ট তথ্যটি আমার কাছে নিশ্চিতভাবে নেই। যা জানি:";

    // Each renderer returns the asked detail, or null when the data does not have it
    const RENDER = {
        spot(s, facet, en) {
            const text = {
                howto: pick(s, "howToGo", en),
                price: `${en ? "Entry fee" : "প্রবেশ ফি"}: ${pick(s, "entryFee", en)}`,
                time: `${en ? "Visiting time" : "খোলার সময়"}: ${pick(s, "time", en)}`,
                location: pick(s, "location", en),
                history: pick(s, "details", en),
                founded: pick(s, "details", en)
            };
            if (facet) return text[facet] || null;
            return lines(pick(s, "summary", en), "", list([
                `${en ? "Location" : "অবস্থান"}: ${pick(s, "location", en)}`, text.price, text.time,
                `${en ? "How to go" : "কীভাবে যাবেন"}: ${text.howto}`
            ]));
        },
        temple(t, facet, en) {
            const text = {
                location: pick(t, "location", en),
                howto: pick(t, "location", en),
                founded: pick(t, "established", en),
                history: lines(pick(t, "established", en), pick(t, "details", en))
            };
            if (facet) return text[facet] || null;
            return lines(pick(t, "significance", en), "", list([
                `${en ? "Location" : "অবস্থান"}: ${text.location}`, text.founded
            ]));
        },
        sweet(s, facet, en) {
            const text = {
                location: `${en ? "Where to find it" : "যেখানে পাবেন"}: ${pick(s, "location", en).startsWith(pick(s, "bestPlaces", en)) ? "" : pick(s, "bestPlaces", en) + ", "}${pick(s, "location", en)}`,
                price: `${en ? "Price" : "দাম"}: ${pick(s, "priceRange", en)}`,
                history: pick(s, "history", en),
                founded: pick(s, "history", en)
            };
            text.howto = text.location;
            text.phone = s.phone && `${en ? "Phone" : "ফোন"}: **${s.phone}**`;
            if (facet) return text[facet] || null;
            return lines(pick(s, "speciality", en), "", list([
                `${en ? "Popular items" : "জনপ্রিয় আইটেম"}: ${pick(s, "famousItems", en).join(", ")}`, text.price, text.location, text.phone
            ]));
        },
        heritage(h, facet, en) {
            const places = `${en ? "Best places" : "যেখানে পাবেন"}: ${pick(h, "bestPlaces", en).join(", ")}`;
            if (facet === "location" || facet === "howto") return places;
            if (facet === "history") return pick(h, "fullDesc", en);
            if (facet) return null;
            return lines(pick(h, "fullDesc", en), "", list([places]));
        },
        person(p, facet, en) {
            if (facet && facet !== "history") return null;
            return lines(`${pick(p, "title", en)} (${pick(p, "years", en)})`, "", pick(p, "desc", en));
        },
        school(s, facet, en) {
            const text = {
                location: pick(s, "location", en),
                founded: lines(pick(s, "established", en), pick(s, "highlights", en)),
                website: s.website && `${en ? "Official website" : "অফিসিয়াল ওয়েবসাইট"}: ${s.website}`
            };
            text.howto = text.location;
            text.history = text.founded;
            if (facet) return text[facet] || null;
            return lines(pick(s, "highlights", en), "", list([
                `${en ? "Type" : "ধরন"}: ${pick(s, "type", en)}`,
                `${en ? "Location" : "অবস্থান"}: ${text.location}`,
                `${en ? "Founded" : "প্রতিষ্ঠা"}: ${pick(s, "established", en)}`,
                text.website
            ].filter(Boolean)));
        },
        branch(b, facet, en) {
            const admin = data.districtAdministration;
            if (facet === "phone") return lines(`${en ? "Room" : "কক্ষ"}: ${pick(b, "room", en)}`, `${en ? "Phone" : "ফোন"}: **${b.phone}**`);
            const services = pick(b, "services", en);
            return lines(list([
                `${en ? "Room" : "কক্ষ"}: ${pick(b, "room", en)}`,
                `${en ? "Phone" : "ফোন"}: **${b.phone}**`,
                `${en ? "Address" : "ঠিকানা"}: ${pick(admin, "address", en)}`,
                services && `${en ? "Services" : "সেবা"}: ${Array.isArray(services) ? services.join(", ") : services}`
            ].filter(Boolean)));
        },
        club(c, facet, en) {
            const page = `👉 [${en ? "Visit the Facebook page" : "ফেসবুক পেজ দেখুন"}](${c.link})`;
            const place = `${en ? "Location" : "অবস্থান"}: ${pick(c, "location", en)}`;
            if (facet === "location" || facet === "howto") return lines(place, page);
            if (facet === "phone" || facet === "website") return lines(en ? "Contact the club through its Facebook page:" : "ক্লাবের সঙ্গে যোগাযোগ করুন ফেসবুক পেজে:", page);
            if (facet) return null;
            return lines(pick(c, "desc", en), "", list([
                place,
                `${en ? "Activities" : "কার্যক্রম"}: ${pick(c, "activities", en).join(", ")}`
            ]), "\n" + page);
        },
        upazila(u, facet, en) {
            const text = {
                area: `${en ? "Area" : "আয়তন"}: **${pick(u, "area", en)}**`,
                unions: lines(`**${pick(u, "unions", en)}**`, "", list([["municipalityNames", en ? "Municipality" : "পৌরসভা"], ["unionNames", en ? "Unions" : "ইউনিয়ন"]]
                    .filter(([key]) => u[key].length)
                    .map(([key, label]) => `${label}: ${u[key].map(names => names[en ? 1 : 0]).join(", ")}`))),
                phone: `${en ? "Police station" : "থানা"}: ${pick(u, "police", en)}`,
                location: en ? "An upazila of Tangail District, Dhaka Division." : "ঢাকা বিভাগের টাঙ্গাইল জেলার একটি উপজেলা।",
                history: pick(u, "desc", en)
            };
            text.howto = text.location;
            if (facet) return text[facet] || null;
            return lines(pick(u, "desc", en), "", list([
                text.area,
                `${en ? "Unions" : "ইউনিয়ন ও পৌরসভা"}: ${pick(u, "unions", en)}`,
                `${en ? "Highlights" : "প্রধান আকর্ষণ"}: ${pick(u, "highlights", en)}`,
                text.phone,
                `${en ? "Health" : "স্বাস্থ্যসেবা"}: ${pick(u, "hospital", en)}`
            ]));
        }
    };
    const ICONS = { spot: "🏛️", temple: "🛕", sweet: "🍬", heritage: "🏅", person: "🌟", school: "🎓", branch: "🏢", upazila: "🗺️", club: "⚡" };

    function describe(entity, facet, en) {
        const { type, item } = entity;
        const title = type === "branch" ? pick(item, "branch", en)
            : type === "upazila" ? (en ? `${item.enName} Upazila` : `${item.name} উপজেলা`)
            : nameOf(item, en);
        let body = RENDER[type](item, facet, en);
        if (!body) body = lines(NO_DETAIL(en), "", RENDER[type](item, null, en));
        const showMap = !["person", "branch", "club"].includes(type) && (!facet || facet === "location" || facet === "howto");
        return lines(head(ICONS[type], title), body, showMap && "\n" + mapLink(mapQueryOf(entity), en));
    }

    // A topic inside one upazila: "মির্জাপুর থানার নম্বর", "নাগরপুরের মন্দির"
    function upazilaTopic(u, topic, facet, en) {
        const title = en ? `${u.enName} Upazila` : `${u.name} উপজেলা`;
        const inUpazila = item => fold(`${item.upazila || ""} ${item.location}`).includes(fold(u.name));
        const found = items => items.filter(inUpazila).map(item => `**${nameOf(item, en)}** (${pick(item, "location", en)})`);
        const section = (label, rows) => rows.length ? lines(head("🗺️", `${title}: ${label}`), list(rows)) : null;
        switch (topic) {
            case "police": return lines(head("🚓", `${title}: ${en ? "police station" : "থানা"}`), pick(u, "police", en), en ? "Emergency: **999**" : "জরুরি প্রয়োজনে: **৯৯৯**");
            case "hospital": return lines(head("🏥", `${title}: ${en ? "health care" : "স্বাস্থ্যসেবা"}`), pick(u, "hospital", en), en ? "Doctor's advice, 24/7: **16263**" : "২৪ ঘণ্টা ডাক্তারের পরামর্শ: **১৬২৬৩**", "", mapLink(`hospital, ${u.enName}, Tangail`, en));
            case "general": case "kumudini": return topicAnswer(topic, facet, en);
            case "land": return lines(head("📜", en ? `${u.enName} Upazila Land Office` : `${u.name} উপজেলা ভূমি অফিস`), en ? "Website:" : "ওয়েবসাইট:", data.landOffices[u.id], "", list(data.landServices.map(s => `[${nameOf(s, en)}](${s.link})`)));
            case "uno": return lines(head("🏢", title), pick(u, "officers", en), "", mapLink(`${u.enName} Upazila Parishad, Tangail`, en));
            case "temples": return section(en ? "temples" : "মন্দির", found(data.temples));
            case "mosques": return section(en ? "mosques" : "মসজিদ", found(data.touristSpots.filter(s => /mosque/i.test(s.enName))));
            case "schools": return section(en ? "institutions" : "শিক্ষা প্রতিষ্ঠান", found(data.education));
            case "sweets": return section(en ? "sweets" : "মিষ্টি", found(data.famousSweets));
            case "spots": case "zamindar": case "famous":
                return lines(head("🏞️", `${title}: ${en ? "places to see" : "দর্শনীয় স্থান"}`), pick(u, "highlights", en), "", mapLink(`tourist attractions, ${u.enName}, Tangail`, en));
            case "upazilas": return describe({ type: "upazila", item: u }, facet, en);
            default: return null;
        }
    }

    function topicAnswer(topic, facet, en) {
        const d = data.demographics;
        const o = data.overview;
        const admin = data.districtAdministration;
        const census = en ? "Census 2022, BBS" : "জনশুমারি ২০২২, BBS";
        const religion = pattern => (d.religions || d.religion || []).find(r => pattern.test(r.enName || r.enTitle || ""));
        const religionAnswer = (pattern, icon) => {
            const r = religion(pattern);
            return r && lines(head(icon, pick(r, r.name ? "name" : "title", en)), `${pick(r, "count", en)} (**${pick(r, "percentage", en)}**)`, `(${census})`);
        };
        const names = items => list(items.map(item => `**${nameOf(item, en)}** (${pick(item, "location", en)})`));
        switch (topic) {
            case "greeting": return en
                ? "👋 Hello! I'm the T-Tangail Info assistant. Ask me about any place, upazila, sweet, institution, emergency number or job in Tangail."
                : "👋 আসসালামু আলাইকুম! আমি T-Tangail Info-র সহকারী। টাঙ্গাইলের যেকোনো জায়গা, উপজেলা, মিষ্টি, শিক্ষা প্রতিষ্ঠান, জরুরি নম্বর বা চাকরি নিয়ে প্রশ্ন করুন।";
            case "thanks": return en ? "You're welcome! 😊" : "আপনাকেও ধন্যবাদ! 😊 আর কিছু জানতে চাইলে লিখুন।";
            case "about": return en
                ? "🤖 I'm the assistant of **T-Tangail Info**, an information site about Tangail District. It is not a government website."
                : "🤖 আমি **T-Tangail Info**-র সহকারী। এটি টাঙ্গাইল জেলার তথ্যের ওয়েবসাইট, সরকারি ওয়েবসাইট নয়।";
            case "population": return lines(head("📊", en ? "Population of Tangail" : "টাঙ্গাইলের জনসংখ্যা"), `**${pick(d, "totalPopulation", en)}**${en ? "" : " জন"}`, list([
                `${en ? "Male" : "পুরুষ"}: ${pick(d.male, "count", en)} (${pick(d.male, "percentage", en)})`,
                `${en ? "Female" : "নারী"}: ${pick(d.female, "count", en)} (${pick(d.female, "percentage", en)})`]), `(${census})`);
            case "gender": return lines(head("👥", en ? "Male and female population" : "নারী ও পুরুষ"), list([
                `${en ? "Male" : "পুরুষ"}: ${pick(d.male, "count", en)} (**${pick(d.male, "percentage", en)}**)`,
                `${en ? "Female" : "নারী"}: ${pick(d.female, "count", en)} (**${pick(d.female, "percentage", en)}**)`]), `(${census})`);
            case "muslim": return religionAnswer(/muslim|islam/i, "🕌");
            case "hindu": return religionAnswer(/hindu/i, "🛕");
            case "christian": return religionAnswer(/christ/i, "⛪");
            case "literacy": return lines(head("🎓", en ? "Literacy rate" : "শিক্ষার হার"), `**${pick(o, "literacyRate", en)}**`, `(${census})`);
            case "density": {
                const value = pick(d, "density", en);
                return typeof value === "string" && value ? lines(head("📊", en ? "Population density" : "জনসংখ্যার ঘনত্ব"), `**${value}**`, `(${census})`) : topicAnswer("population", null, en);
            }
            case "boundary": return lines(head("🧭", en ? "Boundaries of Tangail" : "টাঙ্গাইলের চতুর্সীমা"), list(en
                ? ["North: Jamalpur", "South: Dhaka and Manikganj", "East: Mymensingh and Gazipur", "West: Jamuna River and Sirajganj"]
                : ["উত্তরে: জামালপুর", "দক্ষিণে: ঢাকা ও মানিকগঞ্জ", "পূর্বে: ময়মনসিংহ ও গাজীপুর", "পশ্চিমে: যমুনা নদী ও সিরাজগঞ্জ"]), "", mapLink("Tangail District", en));
            case "rivers": return lines(head("🌊", en ? "Rivers of Tangail" : "টাঙ্গাইলের নদী"), pick(o, "rivers", en).join(", "));
            case "gi": return lines(head("🏅", en ? "GI products of Tangail" : "টাঙ্গাইলের জিআই পণ্য"), list(data.giAndHeritages.map(h => nameOf(h, en))));
            case "sweets": return lines(head("🍬", en ? "Famous sweets of Tangail" : "টাঙ্গাইলের বিখ্যাত মিষ্টি"), names(data.famousSweets), "", mapLink("sweet shop, Tangail", en));
            case "temples": return lines(head("🛕", en ? "Temples of Tangail" : "টাঙ্গাইলের মন্দির"), names(data.temples));
            case "mosques": return lines(head("🕌", en ? "Historic mosques" : "ঐতিহাসিক মসজিদ"), names(data.touristSpots.filter(s => /mosque/i.test(s.enName))));
            case "zamindar": return lines(head("🏛️", en ? "Zamindar palaces" : "জমিদার বাড়ি"), names(data.touristSpots.filter(s => /palace/i.test(s.enName))));
            case "spots": return lines(head("🏞️", en ? "Places to visit in Tangail" : "টাঙ্গাইলের দর্শনীয় স্থান"), names(data.touristSpots));
            case "upazilas": return lines(head("🗺️", en ? "Tangail has 12 upazilas" : "টাঙ্গাইলে ১২টি উপজেলা"), data.upazilas.map(u => nameOf(u, en)).join(", "));
            case "women": return lines(head("🛡️", en ? "Women and child helpline" : "নারী ও শিশু সহায়তা"), list(phoneRows(/women/i, en)));
            case "corruption": return lines(head("☎️", en ? "Report corruption" : "দুর্নীতির অভিযোগ"), list(phoneRows(/corruption/i, en)));
            case "ambulance": return lines(head("🚑", en ? "Ambulance" : "অ্যাম্বুলেন্স"), list(phoneRows(/./, en, "ambulance")));
            case "hospital": return lines(head("🏥", en ? "Hospitals and health care" : "হাসপাতাল ও স্বাস্থ্যসেবা"), list(phoneRows(/shastho|hospital/i, en, "hospital")), "", mapLink("hospital, Tangail", en));
            case "police": return lines(head("🚓", en ? "Tangail police" : "টাঙ্গাইল পুলিশ"), list(phoneRows(/police (control|hotline|station)|superintendent/i, en)), en ? "Emergency: **999**" : "জরুরি প্রয়োজনে: **৯৯৯**");
            case "sp": return lines(head("🚓", en ? "Superintendent of Police" : "পুলিশ সুপার"), list(phoneRows(/superintendent/i, en)));
            case "kumudini": return lines(head("🏥", en ? "Kumudini Hospital" : "কুমুদিনী হাসপাতাল"), en ? "Mirzapur, Tangail" : "মির্জাপুর, টাঙ্গাইল", list(phoneRows(/kumudini/i, en)), "", mapLink("Kumudini Hospital, Mirzapur, Tangail", en));
            case "general": return lines(head("🏥", en ? "Tangail General Hospital" : "টাঙ্গাইল জেনারেল হাসপাতাল"), en ? "Contacts: https://hospital.tangail.gov.bd" : "যোগাযোগের তথ্য: https://hospital.tangail.gov.bd", "", mapLink("Tangail General Hospital", en));
            case "fire": return lines(head("🚒", en ? "Fire service" : "ফায়ার সার্ভিস"), list(phoneRows(/^fire/i, en)), en ? "Emergency: **999**" : "জরুরি প্রয়োজনে: **৯৯৯**");
            case "power": return lines(head("💡", en ? "Electricity" : "বিদ্যুৎ সেবা"), list(phoneRows(/bidyut/i, en)));
            case "emergency": return lines(head("🆘", en ? "Emergency numbers" : "জরুরি নম্বর"), list([...phoneRows(/national emergency/i, en), ...phoneRows(/^fire service hotline/i, en), ...phoneRows(/shastho|control room/i, en)]));
            case "info": return lines(head("ℹ️", en ? "Government information" : "সরকারি তথ্য ও সেবা"), list(phoneRows(/government information/i, en)));
            case "dcoffice":
                if (facet === "phone") return lines(head("🏛️", pick(admin, "title", en)), `${en ? "Phone" : "ফোন"}: **${admin.phone}**`, `${en ? "Email" : "ইমেইল"}: ${admin.email}`);
                return lines(head("🏛️", pick(admin, "title", en)), list([
                    `${en ? "Address" : "ঠিকানা"}: ${pick(admin, "address", en)}`,
                    `${en ? "Phone" : "ফোন"}: **${admin.phone}**`,
                    `${en ? "Email" : "ইমেইল"}: ${admin.email}`,
                    `${en ? "Current officers and notices" : "বর্তমান কর্মকর্তা ও নোটিশ"}: ${admin.website}`]), "", mapLink("DC Office, Tangail", en));
            case "land": return lines(head("📜", en ? "Upazila land offices and land services" : "উপজেলা ভূমি অফিস ও ভূমি সেবা"),
                list(data.landServices.map(s => `[${nameOf(s, en)}](${s.link}): ${pick(s, "note", en)}`)), "",
                en ? "**Land office websites:**" : "**ভূমি অফিসের ওয়েবসাইট:**", list(data.upazilas.map(u => `[${nameOf(u, en)}](${data.landOffices[u.id]})`)));
            case "uno": return en ? "🏢 Which upazila's UNO office do you need? Please write the upazila name too." : "🏢 কোন উপজেলার ইউএনও অফিস জানতে চান? উপজেলার নামসহ লিখুন।";
            case "social": return lines(head("👥", en ? "Tangail on Facebook" : "টাঙ্গাইলের ফেসবুক পেজ ও গ্রুপ"), list(data.mediaLinks.social.map(m => `[${nameOf(m, en)}](${m.link})`)));
            case "news": return lines(head("📰", en ? "Tangail news" : "টাঙ্গাইলের পত্রিকা ও নিউজ পোর্টাল"), list(data.mediaLinks.news.map(m => `[${nameOf(m, en)}](${m.link})`)));
            case "jobs": return lines(head("💼", en ? "Jobs in Tangail" : "টাঙ্গাইলের চাকরি"),
                en ? "The Jobs section of this page shows current openings. You can also look here:" : "এই পেজের জব পোর্টালে চলমান চাকরির তালিকা আছে। সরাসরি দেখতে পারেন:",
                list(data.jobsAndNotices.map(j => `[${pick(j, "title", en)}](${j.link})`)));
            case "schools": return lines(head("🎓", en ? "Educational institutions" : "টাঙ্গাইলের শিক্ষা প্রতিষ্ঠান"), names(data.education));
            case "people": return lines(head("🌟", en ? "Famous people of Tangail" : "টাঙ্গাইলের বিখ্যাত ব্যক্তি"), list(data.famousPersonalities.map(p => `**${nameOf(p, en)}**: ${pick(p, "title", en)}`)));
            case "famous": return lines(head("✨", en ? "What Tangail is famous for" : "টাঙ্গাইল যে জন্য বিখ্যাত"), list([...data.giAndHeritages.map(h => nameOf(h, en)), en ? "Zamindar palaces, Atiya Mosque and the 201 Dome Mosque" : "জমিদার বাড়ি, আতিয়া মসজিদ ও ২০১ গম্বুজ মসজিদ"]));
        }
        return null;
    }

    function districtAnswer(facet, en) {
        const o = data.overview;
        const title = pick(o, "title", en);
        if (facet === "howto") return lines(head("🚌", en ? "Getting to Tangail" : "টাঙ্গাইল যাওয়ার উপায়"), list(en
            ? ["Bus: direct buses leave from Mohakhali Bus Terminal, Dhaka.", "Train: trains towards the north-west stop at Tangail station."]
            : ["বাস: ঢাকার মহাখালী বাস টার্মিনাল থেকে সরাসরি বাস পাওয়া যায়।", "ট্রেন: উত্তরবঙ্গগামী ট্রেন টাঙ্গাইল স্টেশনে থামে।"]),
            en ? "Check current fares and times before you travel." : "ভাড়া ও সময় যাত্রার আগে জেনে নিন।", "", mapLink("Tangail, Bangladesh", en));
        if (facet === "area") return lines(head("📐", title), `${en ? "Area" : "আয়তন"}: **${pick(o, "area", en)}**`);
        if (facet === "unions") return lines(head("🗺️", title), en
            ? `${o.unionCount} unions and ${o.municipalityCount} municipalities`
            : `${toBn(o.unionCount)}টি ইউনিয়ন ও ${toBn(o.municipalityCount)}টি পৌরসভা`);
        if (facet === "founded") return lines(head("📅", title), pick(o, "established", en));
        if (facet === "phone") return topicAnswer("emergency", null, en);
        if (facet === "website") return lines(head("🌐", title), data.districtAdministration.website);
        if (facet === "location") return lines(head("📍", title), en ? "A district of Dhaka Division, Bangladesh." : "বাংলাদেশের ঢাকা বিভাগের একটি জেলা।", "", mapLink("Tangail District", en));
        return lines(head("🏛️", title), pick(o, "description", en), "", list([
            `${en ? "Established" : "প্রতিষ্ঠা"}: ${pick(o, "established", en)}`,
            `${en ? "Area" : "আয়তন"}: ${pick(o, "area", en)}`,
            `${en ? "Population" : "জনসংখ্যা"}: ${pick(o, "population", en)}`]));
    }
    const toBn = value => String(value).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);

    function unknownAnswer(question, en) {
        const link = `https://www.google.com/search?q=${encodeURIComponent(question.slice(0, 200))}`;
        return en
            ? `I don't have a confirmed answer to that, so I won't guess.\n\n🔎 [Search this on Google](${link})\n\nI can answer about Tangail's places, upazilas, sweets, institutions, notable people, emergency numbers and jobs.`
            : `এই প্রশ্নের নিশ্চিত উত্তর আমার কাছে নেই, তাই অনুমান করে বলছি না।\n\n🔎 [গুগলে খুঁজে দেখুন](${link})\n\nটাঙ্গাইলের জায়গা, উপজেলা, মিষ্টি, শিক্ষা প্রতিষ্ঠান, গুণী মানুষ, জরুরি নম্বর ও চাকরি নিয়ে আমি বলতে পারি।`;
    }

    // ---------- Main ----------
    let lastEntity = null; // used only when the question says "সেখানে", "তার", "it" and names nothing

    function reply(question) {
        const words = fold(question).split(" ").filter(Boolean);
        const en = answerInEnglish(question, words);
        const facet = FACETS
            .map((f, order) => ({ id: f.id, order, match: bestAlias(f.aliases, words) }))
            .filter(f => f.match)
            .sort((a, b) => b.match.used.length - a.match.used.length || a.order - b.order)[0]?.id || null;

        const named = entities
            .map(entity => ({ entity, match: bestAlias(entity.aliases, words) }))
            .filter(n => n.match)
            .sort((a, b) => b.match.score - a.match.score);
        const topicMatch = TOPICS
            .map(t => ({ id: t.id, match: bestAlias(t.aliases, words) }))
            .filter(t => t.match)
            .sort((a, b) => b.match.score - a.match.score);
        const smallTalk = ["greeting", "thanks"];
        const weak = ["famous", "info", ...smallTalk];
        const topic = (topicMatch.find(t => !weak.includes(t.id)) || topicMatch.find(t => !smallTalk.includes(t.id)) || topicMatch[0])?.id || null;

        // Two separate names joined with "আর / ও / and": answer each one under its own title
        if (named.length > 1 && bestAlias(JOINERS, words)) {
            const first = named[0];
            const second = named.find(n => (n.entity.type === "upazila") === (first.entity.type === "upazila")
                && !n.match.used.some(i => first.match.used.includes(i)));
            if (second) {
                lastEntity = null;
                return [first, second].sort((a, b) => a.match.used[0] - b.match.used[0])
                    .map(n => describe(n.entity, facet, en)).join("\n\n---\n\n");
            }
        }

        let entity = named[0]?.entity || null;
        // "মির্জাপুরের চমচম" is about the sweet, "মির্জাপুর থানা" is about the upazila
        if (entity?.type === "upazila") {
            const other = named.find(n => n.entity.type !== "upazila" && !n.match.used.some(i => named[0].match.used.includes(i)));
            if (other) entity = other.entity;
        }
        if (!entity && lastEntity && bestAlias(PRONOUNS, words) && (!topic || lastEntity.type === "upazila")) entity = lastEntity;

        if (entity) {
            lastEntity = entity;
            if (entity.type === "upazila" && topic) {
                const answer = upazilaTopic(entity.item, topic, facet, en);
                if (answer) return answer;
            }
            return describe(entity, facet, en);
        }

        const isDistrict = bestAlias(DISTRICT, words);
        if (topic && !(topic === "upazilas" && isDistrict && facet === "unions")) {
            const answer = topicAnswer(topic, facet, en);
            if (answer) return answer;
        }
        const near = NEARBY.map(n => ({ n, match: bestAlias(n.aliases, words) })).filter(x => x.match)
            .sort((a, b) => b.match.score - a.match.score)[0]?.n;
        if (near) {
            const place = en ? near.query : near.bn;
            return lines(head("📍", place), en ? "The site keeps no checked list of these. A live map search will show the nearest ones:" : "এর যাচাই করা তালিকা সাইটে নেই। কাছের জায়গা ম্যাপে সরাসরি দেখুন:", "", mapLink(`${near.query}, Tangail`, en));
        }
        const onlyDistrict = words.every(word => [...DISTRICT, ...FILLER].some(([w]) => sameWord(word, w)));
        if (isDistrict && (facet || onlyDistrict)) return districtAnswer(facet, en);
        return unknownAnswer(question, en);
    }
    reply.reset = () => { lastEntity = null; };
    // Shared with the site search (search.js)
    reply.fold = fold;
    reply.find = text => {
        const words = fold(text).split(" ").filter(Boolean);
        return entities.map(({ item, aliases }) => ({ item, match: bestAlias(aliases, words) })).filter(found => found.match)
            .map(({ item, match }) => ({ item, score: match.score, whole: match.used.length === words.length }));
    };
    return reply;
})();
