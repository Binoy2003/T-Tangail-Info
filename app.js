// T-Tangail Info Main Application Logic - 100% Bilingual (BN / EN)

let currentLang = localStorage.getItem("tangailbot_lang") || "bn";
let currentTouristCategory = 'all';

// ==========================================
// 1. COMPREHENSIVE BILINGUAL TRANSLATION DICTIONARY
// ==========================================
const TRANSLATIONS = {
    bn: {
        top_badge: "ঐতিহ্য",
        top_slogan: "নদী, চর, খাল, বিল, গজারির বন — টাঙ্গাইলের শাড়ি, তার গরবের ধন।",
        top_location: "ঢাকা বিভাগ, বাংলাদেশ",
        top_emergency: "জরুরি ৯৯৯",
        brand_name: 'T-Tangail<span class="text-emerald-600 dark:text-emerald-400"> Info</span>',
        footer_brand_name: 'T-Tangail<span class="text-emerald-400"> Info</span>',
        float_btn_text: "T-Tangail Info",
        logo_sub: "ঐতিহ্য ও তথ্যের পোর্টাল",
        nav_home: "হোম",
        nav_heritage: "ঐতিহ্য ও জিআই",
        nav_sweets: "মিষ্টান্ন ও চমচম",
        nav_upazila: "উপজেলা",
        nav_admin: "জেলা প্রশাসন",
        mobile_nav_admin: "🏛️ জেলা প্রশাসন (ডিসি অফিস)",
        admin_more: "সব শাখা দেখুন",
        sec_admin_tag: "প্রশাসনিক বাতায়ন ও নাগরিক সেবা",
        sec_admin_title: "জেলা প্রশাসন টাঙ্গাইল • জেলা প্রশাসকের কার্যালয় (DC Office)",
        sec_admin_desc: "জেলা প্রশাসকের কার্যালয়ের ১৮টি শাখার কক্ষ নম্বর, দায়িত্বপ্রাপ্ত পদ, ফোন ও নাগরিক সেবা। শাখা, পদবি বা কক্ষ নম্বর লিখে খুঁজুন।",
        admin_sheet_badge: 'ডিসি অফিস ডিরেক্টরি',
        admin_sheet_sub: "১৮টি সক্রিয় শাখা • কক্ষ নম্বর • কর্মকর্তা ও কর্মচারী তালিকা",
        admin_print_btn: "প্রিন্ট / ভিউ",
        admin_portal_btn: "অফিসিয়াল পোর্টাল",
        admin_banner_pill: "সরকারি বাতায়ন ও নাগরিক সেবা",
        admin_banner_branches: "১৮টি সক্রিয় শাখা",
        admin_banner_title: "জেলা প্রশাসকের কার্যালয়, টাঙ্গাইল (DC Office)",
        admin_banner_sub: "কোর্ট রোড, টাঙ্গাইল সদর • সকল শাখার কক্ষ নম্বর, দায়িত্বপ্রাপ্ত কর্মকর্তা, কর্মচারীবৃন্দ ও নাগরিক সেবার পূর্ণাঙ্গ ডিজিটাল তথ্যভান্ডার",
        admin_banner_btn: "ডিসি অফিসের সব তথ্য দেখুন",
        admin_search_placeholder: "শাখা, কর্মকর্তা, কর্মচারী পদবি বা কক্ষ নম্বর লিখে খুঁজুন...",
        admin_tab_all: "সবগুলো শাখা (All)",
        admin_tab_lead: "শীর্ষ নেতৃত্ব",
        admin_tab_revenue: "রাজস্ব ও এল.এ",
        admin_tab_general: "সাধারণ ও সেবা",
        admin_tab_ict: "শিক্ষা ও ই-সেবা",
        admin_tab_localgov: "স্থানীয় সরকার",
        th_room: "কক্ষ নম্বর",
        th_branch: "শাখা / বিভাগ",
        th_officer: "দায়িত্বপ্রাপ্ত কর্মকর্তা ও পদবি",
        th_contact: "যোগাযোগ নম্বর",
        th_staff: "কর্মচারীবৃন্দ ও সেবাসমূহ",
        th_action: "অ্যাকশন",
        admin_table_hint: "💡 যেকোনো শাখায় ক্লিক করে পূর্ণাঙ্গ কর্মচারী ও সেবার তালিকা দেখুন",
        nav_tourist: "দর্শনীয় স্থান",
        nav_emergency: "জরুরি সেবা",
        nav_education: "শিক্ষা",
        nav_jobs: "জব পোর্টাল",
        nav_bot_btn: "অ্যাসিস্ট্যান্ট",
        mobile_nav_home: "🏠 হোম",
        mobile_nav_heritage: "🍬 ঐতিহ্য ও জিআই পণ্য",
        mobile_nav_sweets: "🍯 মিষ্টান্ন ও চমচমের দোকান",
        mobile_nav_upazila: "🗺️ ১২টি উপজেলা",
        mobile_nav_tourist: "🕌 দর্শনীয় স্থান",
        mobile_nav_emergency: "☎️ জরুরি সেবা ডিরেক্টরি",
        mobile_nav_education: "🎓 শিক্ষা প্রতিষ্ঠান",
        mobile_nav_jobs: "💼 জব ও নোটিশ",
        mobile_nav_media: "📰 সামাজিক মাধ্যম ও পত্রিকা",
        mobile_nav_emergency_call: "জরুরি সেবা কল (৯৯৯)",
        hero_pill: 'টাঙ্গাইল জেলার ডিজিটাল তথ্য বাতায়ন',
        hero_title: 'ঐতিহ্যের টাঙ্গাইল জেলার সকল তথ্য<br>এখন <span class="gradient-text-green">T-Tangail Info</span>-তে এক ক্লিকে!',
        hero_subtitle: "১২টি উপজেলা, দর্শনীয় স্থান, জিআই পণ্য, শিক্ষা প্রতিষ্ঠান, চাকরির খবর, জেলা প্রশাসন ও জরুরি সেবা। টাঙ্গাইলের দরকারি তথ্য বাংলা ও ইংরেজিতে, এক জায়গায়।",
        search_placeholder: "যেকোনো তথ্য খুঁজুন (যেমন: চমচম, মহেরা জমিদার বাড়ি, অ্যাম্বুলেন্স, সদর উপজেলা)...",
        search_popular_label: "জনপ্রিয় অনুসন্ধান:",
        chip_chomchom: "🍬 পোড়াবাড়ির চমচম",
        chip_joykali: "🏪 জয়কালী মিষ্টান্ন",
        chip_tube_doi: "🥛 ইন্দুটির দই",
        chip_bridge: "🌉 যমুনা সেতু",
        chip_mohera: "🏛️ মহেরা জমিদার বাড়ি",
        chip_mosque_201: "🕌 ২০১ গম্বুজ মসজিদ",
        chip_saree: "🥻 তাঁতের শাড়ি",
        chip_ambulance: "🚑 অ্যাম্বুলেন্স",
        stat_upazilas_num: "১২টি",
        stat_upazilas_label: "ঐতিহাসিক উপজেলা",
        stat_upazilas_sub: "সব উপজেলার তালিকা ও তথ্য",
        stat_pop_num: "৪০ লক্ষ+",
        stat_pop_label: "জনসংখ্যা (শুমারি ২০২২)",
        stat_pop_sub: "ধর্ম, নারী-পুরুষ ও শিক্ষা তথ্য",
        stat_area_num: "৩,৪১৪",
        stat_area_label: "বর্গ কিমি আয়তন",
        stat_area_sub: "টাঙ্গাইলের সম্পূর্ণ মানচিত্র",
        stat_gi_num: "৪টি পণ্য",
        stat_gi_label: "স্বীকৃত জিআই সনদপ্রাপ্ত",
        stat_gi_sub: "৪টি পণ্যের বিশেষ পরিচয়",
        stat_click_badge: "ক্লিক করুন",
        stat_popup_upazilas: "🗺️ ১২টি উপজেলার তালিকা ও তথ্য দেখতে ক্লিক করুন",
        stat_popup_pop: "📊 বিবিএস শুমারি: ধর্ম, নারী-পুরুষ ও শিক্ষার পূর্ণাঙ্গ ডেটা",
        stat_popup_area: "🧭 টাঙ্গাইলের সম্পূর্ণ স্যাটেলাইট ও ভৌগোলিক মানচিত্র",
        stat_popup_gi: "🏆 শাড়ি, চমচম, আনারস ও সন্দেশ — ৪টি জিআই সনদ তথ্য",
        sec_heritage_tag: "গৌরব ও স্বকীয়তা",
        sec_heritage_title: "টাঙ্গাইলের ৪টি স্বীকৃত জিআই (GI) পণ্য",
        sec_heritage_desc: "ভৌগোলিক নির্দেশক (জিআই) স্বীকৃতি পাওয়া টাঙ্গাইল শাড়ি, পোড়াবাড়ির চমচম, মধুপুরের আনারস ও জামুর্কির সন্দেশের পরিচিতি। কার্ডে ক্লিক করলে ইতিহাস, কোথায় পাবেন আর মিষ্টির দোকানের ম্যাপ দেখা যাবে।",
        gi_sweet_modal_title: "পোড়াবাড়ির আসল চমচম ও ঐতিহ্যবাহী মিষ্টান্ন নির্দেশিকা",
        gi_sweet_tab_shops: "🏬 দোকানসমূহ ও লাইভ ম্যাপ",
        gi_sweet_tab_history: "📜 জিআই মিষ্টির ইতিহাস",
        gi_sweet_tab_maps: "📍 সকল ম্যাপ ডিরেক্টরি",
        sec_sweets_tag: "মিষ্টির স্বর্গরাজ্য • টাঙ্গাইল",
        sec_sweets_title: "টাঙ্গাইলের ঐতিহ্যবাহী মিষ্টান্ন ও বিখ্যাত চমচমের দোকান",
        sec_sweets_desc: "পোড়াবাড়ির আসল চমচম, জয়কালী, গোপাল, ফণী মিষ্টান্ন ভান্ডার এবং ইন্দুটির দইয়ের নির্ভরযোগ্য তথ্য ও গাইড।",
        sec_upazila_tag: "উপজেলা পরিচিতি",
        sec_upazila_title: "টাঙ্গাইল জেলার ১২টি উপজেলা নির্দেশিকা",
        sec_upazila_desc: "টাঙ্গাইলের ১২টি উপজেলার আয়তন, ইউনিয়ন, পৌরসভা ও দর্শনীয় স্থান। যেকোনো উপজেলায় ক্লিক করলে বিস্তারিত তথ্য ও ম্যাপ খুলবে।",
        upazila_filter_placeholder: "উপজেলার নাম দিয়ে ফিল্টার করুন...",
        sec_tourist_tag: "পর্যটন ও ভ্রমণ গাইড",
        sec_tourist_title: "টাঙ্গাইলের সেরা দর্শনীয় ও প্রত্নতাত্ত্বিক স্থান",
        sec_tourist_desc: "জমিদার বাড়ি, ঐতিহাসিক মসজিদ, যমুনা সেতু, বিল ও শালবন। ধরন বেছে নিন, তারপর ছবিতে ক্লিক করে পরিচিতি, যাতায়াত ও ম্যাপ দেখুন।",
        filter_tourist_all: "সবগুলো",
        filter_tourist_arch: "জমিদার বাড়ি ও প্রত্নতত্ত্ব",
        filter_tourist_mosque: "ঐতিহাসিক মসজিদ",
        filter_tourist_nature: "প্রকৃতি ও উদ্যান",
        sec_emergency_tag: "সার্বক্ষণিক জরুরি সেবা",
        sec_emergency_title: "জরুরি যোগাযোগ ও স্বাস্থ্যসেবা হটলাইন",
        sec_emergency_desc: "জাতীয় হেল্পলাইন, হাসপাতাল, অ্যাম্বুলেন্স, পুলিশ, ফায়ার সার্ভিস ও বিদ্যুৎ সেবার নম্বর। কল বোতামে চাপ দিলেই ফোন যাবে, পাশের বোতামে নম্বর কপি হবে। জরুরি প্রয়োজনে ৯৯৯।",
        sec_edu_title: "টাঙ্গাইলের শিক্ষা প্রতিষ্ঠান",
        sec_edu_desc: "বিশ্ববিদ্যালয়, মেডিকেল কলেজ, কলেজ ও স্কুলের পরিচিতি এক জায়গায়। দেখতে ক্লিক করুন।",
        sec_persons_title: "টাঙ্গাইলের বিখ্যাত ব্যক্তি",
        sec_persons_desc: "রাজনীতি, মুক্তিযুদ্ধ, সমাজসেবা, শিক্ষা, সাহিত্য ও অভিনয়ে টাঙ্গাইলের মুখ উজ্জ্বল করা মানুষেরা। নামে ক্লিক করে জীবন ও অবদান পড়ুন।",
        sec_media_tag: "গুরুত্বপূর্ণ যোগাযোগ মাধ্যম",
        sec_media_title: "সামাজিক যোগাযোগ মাধ্যম",
        sec_media_desc: "টাঙ্গাইলের ফেসবুক পেজ, গ্রুপ, স্থানীয় পত্রিকা ও নিউজ পোর্টাল। নামে ক্লিক করলে সরাসরি সেই পেজ বা সাইট খুলবে।",
        media_social_title: "ফেসবুক পেজ ও গ্রুপ",
        media_news_title: "পত্রিকা ও নিউজ পোর্টাল",
        sec_jobs_tag: "ক্যারিয়ার ও বিজ্ঞপ্তি",
        sec_jobs_title: "টাঙ্গাইল জব পোর্টাল",
        jobs_tab_tangail: "টাঙ্গাইলের চাকরি",
        jobs_tab_gov: "সারা দেশের সরকারি চাকরি",
        jobs_more: "আরও দেখুন",
        sec_jobs_desc: "টাঙ্গাইলের চলমান চাকরি ও সারা দেশের সরকারি নিয়োগ। তালিকা নিজে থেকেই হালনাগাদ হয়, মেয়াদ শেষ হলে বাদ যায়। আবেদনের আগে মূল বিজ্ঞপ্তি দেখে নিন।",
        sec_bot_tag: "AI সহকারী",
        sec_bot_title: "T-Tangail Info-কে যে কোনো প্রশ্ন করুন",
        sec_bot_desc: "টাঙ্গাইল বা অন্য যেকোনো বিষয়ে বাংলা বা ইংরেজিতে প্রশ্ন লিখুন। ম্যাপের লোকেশন আর ওয়েবসাইটের লিংকও চাইতে পারেন।",
        chat_header_title: "T-Tangail Info AI",
        chat_header_status: "AI সহকারী • ইন্টারনেট থেকেও তথ্য খোঁজে",
        chat_welcome_title: "আসসালামু আলাইকুম! 👋",
        chat_welcome_msg: "আমি <strong>T-Tangail Info</strong>। টাঙ্গাইলের স্থান, খাবার, উপজেলা, জরুরি সেবা বা অন্য যেকোনো বিষয়ে আমাকে প্রশ্ন করতে পারেন।",
        chat_welcome_sub: "নিচে দেওয়া যেকোনো প্রশ্নে ক্লিক করে সরাসরি উত্তর দেখতে পারেন:",
        chat_input_placeholder: "যেকোনো প্রশ্ন লিখুন...",
        chat_note: "AI ভুল করতে পারে, গুরুত্বপূর্ণ তথ্য যাচাই করে নিন। ব্যক্তিগত তথ্য লিখবেন না।",
        bot_chip_chomchom: "🍬 চমচমের ইতিহাস ও সেরা দোকান",
        bot_chip_joykali: "🏪 জয়কালী ও গোপাল মিষ্টান্ন",
        bot_chip_tube_doi: "🥛 ইন্দুটির দই",
        bot_chip_bridge: "🌉 যমুনা সেতু ও যমুনা নদী",
        bot_chip_mohera: "🏛️ মহেরা জমিদার বাড়ি",
        bot_chip_saree: "🥻 তাঁতের শাড়ির ইতিহাস",
        bot_chip_mosque_201: "🕌 ২০১ গম্বুজ মসজিদ",
        bot_chip_upazilas: "🗺️ ১২টি উপজেলা",
        bot_chip_emergency: "🚑 জরুরি অ্যাম্বুলেন্স",
        footer_desc: 'টাঙ্গাইল জেলার ইতিহাস, ঐতিহ্য, পর্যটন ও নাগরিক সেবার তথ্য সবার কাছে সহজে পৌঁছে দেওয়ার একটি উন্মুক্ত উদ্যোগ।',
        footer_links_title: "গুরুত্বপূর্ণ লিংক",
        footer_link_admin: "জেলা প্রশাসন টাঙ্গাইল",
        footer_link_mbstu: "মাওলানা ভাসানী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়",
        footer_link_gov: "জাতীয় তথ্য বাতায়ন",
        footer_link_999: "জাতীয় জরুরি সেবা (৯৯৯)",
        footer_contact_title: "যোগাযোগ ও ফিডব্যাক",
        footer_contact_desc: "নতুন তথ্য সংযোজন বা সংশোধনের জন্য যোগাযোগ করুন:",
        footer_version: 'ভার্সন ১.১.০ • টাঙ্গাইল, বাংলাদেশ',
        footer_copy: "© ২০২৬ T-Tangail Info. সর্বস্বত্ব সংরক্ষিত।",
        footer_disclaimer: 'এটি সরকারি ওয়েবসাইট নয়। গুরুত্বপূর্ণ তথ্য ব্যবহারের আগে অফিসিয়াল উৎস থেকে যাচাই করুন।'
    },
    en: {
        top_badge: "Heritage",
        top_slogan: "Rivers, chars, canals, wetlands, and sal forests — Tangail's saree, its proudest treasure.",
        top_location: "Dhaka Division, Bangladesh",
        top_emergency: "Emergency 999",
        brand_name: 'T-Tangail<span class="text-emerald-600 dark:text-emerald-400"> Info</span>',
        footer_brand_name: 'T-Tangail<span class="text-emerald-400"> Info</span>',
        float_btn_text: "T-Tangail Info",
        logo_sub: "Heritage & Information Portal",
        nav_home: "Home",
        nav_heritage: "Heritage & GI",
        nav_sweets: "Sweets & Chomchom",
        nav_upazila: "Upazilas",
        nav_admin: "District Admin",
        mobile_nav_admin: "🏛️ District Administration (DC Office)",
        admin_more: "Show all branches",
        sec_admin_tag: "Civic Services & District Administration",
        sec_admin_title: "District Administration Tangail • DC Office Directory",
        sec_admin_desc: "Room numbers, responsible officers, phone numbers and citizen services for the 18 branches of the DC Office. Search by branch, designation or room number.",
        admin_sheet_badge: 'DC Office Directory',
        admin_sheet_sub: "18 Active Branches • Room Numbers • Officers & Staff",
        admin_print_btn: "Print / View",
        admin_portal_btn: "Official Portal",
        admin_banner_pill: "Government Portal & Civic Services",
        admin_banner_branches: "18 Active Branches",
        admin_banner_title: "Office of the Deputy Commissioner, Tangail (DC Office)",
        admin_banner_sub: "Court Road, Tangail Sadar • Comprehensive directory of all branch rooms, officers, staff roster & citizen services",
        admin_banner_btn: "View All DC Office Info",
        admin_search_placeholder: "Search by branch, officer, staff designation or room number...",
        admin_tab_all: "All Branches (All)",
        admin_tab_lead: "Leadership",
        admin_tab_revenue: "Revenue & LA",
        admin_tab_general: "General & Admin",
        admin_tab_ict: "Education & ICT",
        admin_tab_localgov: "Local Gov",
        th_room: "Room No",
        th_branch: "Branch & Section",
        th_officer: "Designated Officer & Designation",
        th_contact: "Contact Numbers",
        th_staff: "Staff & Core Services",
        th_action: "Action",
        admin_table_hint: "💡 Click on any branch to view full staff and services directory",
        nav_tourist: "Tourist Spots",
        nav_emergency: "Emergency",
        nav_education: "Education",
        nav_jobs: "Job Portal",
        nav_bot_btn: "Assistant",
        mobile_nav_home: "🏠 Home",
        mobile_nav_heritage: "🍬 Heritage & GI Products",
        mobile_nav_sweets: "🍯 Sweets & Chomchom Shops",
        mobile_nav_upazila: "🗺️ 12 Upazilas",
        mobile_nav_tourist: "🕌 Tourist Attractions",
        mobile_nav_emergency: "☎️ Emergency Directory",
        mobile_nav_education: "🎓 Educational Institutions",
        mobile_nav_jobs: "💼 Jobs & Notices",
        mobile_nav_media: "📰 Social Media & News",
        mobile_nav_emergency_call: "Emergency Call (999)",
        hero_pill: 'The Digital Information Portal of Tangail District',
        hero_title: 'All Information of Historic Tangail District<br>Now in <span class="gradient-text-green">T-Tangail Info</span> in One Click!',
        hero_subtitle: "12 upazilas, tourist attractions, GI products, education, job news, district administration and emergency services. Essential information about Tangail in Bangla and English, all in one place.",
        search_placeholder: "Search anything (e.g., Chomchom, Mohera Zamindar Bari, Ambulance, Sadar Upazila)...",
        search_popular_label: "Popular Searches:",
        chip_chomchom: "🍬 Porabari Chomchom",
        chip_joykali: "🏪 Joykali Sweets",
        chip_tube_doi: "🥛 Indutir Doi",
        chip_bridge: "🌉 Jamuna Bridge",
        chip_mohera: "🏛️ Mohera Zamindar Bari",
        chip_mosque_201: "🕌 201 Dome Mosque",
        chip_saree: "🥻 Handloom Saree",
        chip_ambulance: "🚑 Ambulance Hotline",
        stat_upazilas_num: "12",
        stat_upazilas_label: "Historic Upazilas",
        stat_upazilas_sub: "Full directory & profiles",
        stat_pop_num: "4.0M+",
        stat_pop_label: "Population (Census 2022)",
        stat_pop_sub: "Gender, Religion & Literacy",
        stat_area_num: "3,414",
        stat_area_label: "Square Kilometers",
        stat_area_sub: "Full Tangail district map",
        stat_gi_num: "4 Items",
        stat_gi_label: "Recognized GI Products",
        stat_gi_sub: "Official GI certificates",
        stat_click_badge: "Click Here",
        stat_popup_upazilas: "🗺️ Click to view all 12 Upazilas directory & details",
        stat_popup_pop: "📊 Click to view Census 2022 demographics, religion & literacy",
        stat_popup_area: "🧭 Click to view full Tangail district satellite map",
        stat_popup_gi: "🏆 Click to view 4 recognized GI certified products",
        sec_heritage_tag: "Pride & Authenticity",
        sec_heritage_title: "Tangail\'s 4 Recognized GI Products",
        sec_heritage_desc: "Meet Tangail's Geographical Indication (GI) products: Tangail Saree, Porabari Chomchom, Madhupur Pineapple and Jamurki Sondesh. Select a card for its history, where to buy it and sweet shop maps.",
        gi_sweet_modal_title: "Porabari Chomchom & Traditional Sweetmeats Directory",
        gi_sweet_tab_shops: "🏬 Famous Shops & Live Maps",
        gi_sweet_tab_history: "📜 GI Sweet History",
        gi_sweet_tab_maps: "📍 All Maps Directory",
        sec_sweets_tag: "Sweet Paradise • Tangail",
        sec_sweets_title: "Tangail\'s Traditional Confectioneries & Famous Chomchom Shops",
        sec_sweets_desc: "Reliable guide to authentic Porabari Chomchom, Joykali, Gopal, Phani Confectionery, and Indutir Doi.",
        sec_upazila_tag: "Upazila Directory",
        sec_upazila_title: "Tangail District 12 Upazilas Guide",
        sec_upazila_desc: "Area, unions, municipalities and attractions of all 12 upazilas. Select an upazila to open its details and map.",
        upazila_filter_placeholder: "Filter by upazila name...",
        sec_tourist_tag: "Tourism & Travel Guide",
        sec_tourist_title: "Tangail\'s Top Tourist Attractions & Heritage Sites",
        sec_tourist_desc: "Zamindar palaces, historic mosques, Jamuna Bridge, wetlands and Sal forest. Pick a category, then select a place for its story, directions and map.",
        filter_tourist_all: "All",
        filter_tourist_arch: "Palaces & Archaeology",
        filter_tourist_mosque: "Historic Mosques",
        filter_tourist_nature: "Nature & Sal Forests",
        sec_emergency_tag: "24/7 Emergency Services",
        sec_emergency_title: "Emergency Contacts & Health Hotlines",
        sec_emergency_desc: "National helplines, hospitals, ambulances, police, fire service and electricity. Tap the call button to dial or the one beside it to copy the number. In an emergency, dial 999.",
        sec_edu_title: "Educational Institutions of Tangail",
        sec_edu_desc: "Universities, medical colleges, colleges and schools in one place. Select to explore.",
        sec_persons_title: "Famous People of Tangail",
        sec_persons_desc: "People who made Tangail proud in politics, the Liberation War, philanthropy, education, literature and acting. Select a name to read about their life and work.",
        sec_media_tag: "Important Media",
        sec_media_title: "Social Media",
        sec_media_desc: "Tangail's Facebook pages, groups, local newspapers and news portals. Select a name to open its page or site.",
        media_social_title: "Facebook pages and groups",
        media_news_title: "Newspapers and news portals",
        sec_jobs_tag: "Career & Notices",
        sec_jobs_title: "Tangail Job Portal",
        jobs_tab_tangail: "Jobs in Tangail",
        jobs_tab_gov: "Government jobs nationwide",
        jobs_more: "Show more",
        sec_jobs_desc: "Current jobs in Tangail and government recruitment nationwide. The list updates itself and drops expired posts. Check the original circular before applying.",
        sec_bot_tag: "AI assistant",
        sec_bot_title: "Ask Anything to T-Tangail Info AI",
        sec_bot_desc: "Ask about Tangail or anything else, in Bangla or English. You can also ask for map locations and website links.",
        chat_header_title: "T-Tangail Info AI",
        chat_header_status: "AI assistant • Can also search the web",
        chat_welcome_title: "Welcome! 👋",
        chat_welcome_msg: "I am <strong>T-Tangail Info</strong>. Ask me about Tangail's places, food, upazilas and emergency services, or about anything else.",
        chat_welcome_sub: "Click any suggested prompt below or type your own question:",
        chat_input_placeholder: "Ask any question...",
        chat_note: "AI can make mistakes, so check important facts. Don't enter personal information.",
        bot_chip_chomchom: "🍬 Porabari Chomchom History",
        bot_chip_joykali: "🏪 Joykali & Gopal Confectioneries",
        bot_chip_tube_doi: "🥛 Indutir Doi",
        bot_chip_bridge: "🌉 Jamuna Bridge & River",
        bot_chip_mohera: "🏛️ Mohera Zamindar Bari",
        bot_chip_saree: "🥻 Handloom Saree History",
        bot_chip_mosque_201: "🕌 201 Dome Mosque",
        bot_chip_upazilas: "🗺️ 12 Upazilas Directory",
        bot_chip_emergency: "🚑 Emergency Ambulance",
        footer_desc: 'An open initiative to make the history, heritage, tourism and civic service information of Tangail District easy for everyone to find.',
        footer_links_title: "Essential Links",
        footer_link_admin: "District Administration Tangail",
        footer_link_mbstu: "Mawlana Bhashani Science & Tech University",
        footer_link_gov: "National Web Portal",
        footer_link_999: "National Emergency Service (999)",
        footer_contact_title: "Contact & Feedback",
        footer_contact_desc: "For inquiries, additions, or information updates:",
        footer_version: 'Version 1.1.0 • Tangail, Bangladesh',
        footer_copy: "© 2026 T-Tangail Info. All rights reserved.",
        footer_disclaimer: 'This is not a government website. Please verify important information with official sources.'
    }
};

// ==========================================
// 2. LIFECYCLE & INITIALIZATION
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLanguage();
    setupSearch();
    setupChatBot();
    setupMobileMenu();
    setupModalClosing();
    setupChatButton();
    loadJobs();
    lucide.createIcons();
});

// ==========================================
// 3. LANGUAGE SWITCHER (BILINGUAL BN / EN)
// ==========================================
function initLanguage() {
    applyLanguage(currentLang);
}

function toggleLanguage() {
    currentLang = (currentLang === "bn") ? "en" : "bn";
    localStorage.setItem("tangailbot_lang", currentLang);
    applyLanguage(currentLang);
    showToast(currentLang === "bn" ? "ভাষা পরিবর্তন: বাংলা" : "Language switched to English");
}

function applyLanguage(lang) {
    const isEn = (lang === "en");
    document.documentElement.lang = lang;
    document.title = isEn
        ? "T-Tangail Info | Tangail District Information Portal"
        : "T-Tangail Info | টাঙ্গাইল জেলার ডিজিটাল তথ্য বাতায়ন";

    // Toggle button label
    const btnText = document.getElementById("lang-btn-text");
    if (btnText) {
        btnText.innerText = isEn ? "বাং" : "EN";
    }

    const langToggleBtn = document.getElementById("lang-toggle-btn");
    if (langToggleBtn) {
        langToggleBtn.setAttribute("title", isEn ? "বাংলা ভাষায় দেখুন" : "Switch to English");
    }

    // Apply translations to data-i18n elements
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            el.innerHTML = TRANSLATIONS[lang][key];
        }
    });

    // Apply translations to placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            el.placeholder = TRANSLATIONS[lang][key];
        }
    });

    // Re-render all dynamic data cards with current language
    renderAllSections();
    lucide.createIcons();
}

// ==========================================
// 4. THEME TOGGLE (DARK / LIGHT MODE)
// ==========================================
function initTheme() {
    const themeToggleBtn = document.getElementById("theme-toggle");
    const moonIcon = document.getElementById("theme-icon-moon");
    const sunIcon = document.getElementById("theme-icon-sun");

    const savedTheme = localStorage.getItem("tangailbot_theme") || "light";
    if (savedTheme === "dark") {
        document.documentElement.classList.add("dark");
        moonIcon?.classList.remove("hidden");
        sunIcon?.classList.add("hidden");
    } else {
        document.documentElement.classList.remove("dark");
        moonIcon?.classList.add("hidden");
        sunIcon?.classList.remove("hidden");
    }

    themeToggleBtn?.addEventListener("click", () => {
        const isDark = document.documentElement.classList.toggle("dark");
        localStorage.setItem("tangailbot_theme", isDark ? "dark" : "light");
        if (isDark) {
            moonIcon?.classList.remove("hidden");
            sunIcon?.classList.add("hidden");
        } else {
            moonIcon?.classList.add("hidden");
            sunIcon?.classList.remove("hidden");
        }
    });
}

// Several renderers ask for icons in a row; scan the page once for all of them
if (window.lucide) {
    const drawIcons = window.lucide.createIcons;
    let queued = false;
    window.lucide = {
        ...window.lucide,
        createIcons() {
            if (queued) return;
            queued = true;
            queueMicrotask(() => {
                queued = false;
                drawIcons();
            });
        }
    };
} else {
    window.lucide = { createIcons() {} };
}

// ==========================================
// 5. RENDER SECTIONS FROM DATA.JS
// ==========================================
function renderAllSections() {
    renderHeritage();
    renderUpazilas();
    renderTouristSpots(currentTouristCategory || 'all');
    renderEmergency();
    renderAdministration();
    renderPersonalities();
    renderJobs();
    renderMediaLinks();
}

// 1. Heritage Cards (4 Recognized GI Products)
function renderHeritage() {
    const container = document.getElementById("heritage-grid");
    if (!container || !TANGAIL_DATA.giAndHeritages) return;
    const isEn = (currentLang === "en");

    container.innerHTML = TANGAIL_DATA.giAndHeritages.map(item => {
        const title = isEn ? (item.enTitle || item.title) : item.title;
        const tag = isEn ? (item.enTag || item.tag) : item.tag;
        const desc = isEn ? (item.enShortDesc || item.shortDesc) : item.shortDesc;
        const places = isEn ? (item.enBestPlaces || item.bestPlaces) : item.bestPlaces;
        const labelPlaces = isEn ? "Famous Sources & Markets:" : "বিখ্যাত প্রাপ্তিস্থান:";
        
        const isSweet = (item.id === "porabari-chomchom" || item.id === "jamurkir-sondesh");
        const btnText = isSweet 
            ? (item.id === "porabari-chomchom" 
                ? (isEn ? "🍬 7 Famous Shops & Google Maps →" : "🍬 ৭টি বিখ্যাত মিষ্টির দোকান ও গুগল ম্যাপ →")
                : (isEn ? "🍯 Sondesh Shops & Google Maps →" : "🍯 সন্দেশের দোকানসমূহ ও গুগল ম্যাপ →"))
            : (isEn ? "History & Full Details →" : "বিস্তারিত ইতিহাস ও তথ্য →");

        const sweetPill = isSweet ? `
            <div class="mb-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-800">
                <i data-lucide="store" class="w-3 h-3 text-amber-600"></i>
                <span>${item.id === "porabari-chomchom" ? (isEn ? "7 Famous Shops & Live GPS" : "৭টি বিখ্যাত দোকান ও গুগল ম্যাপ") : (isEn ? "Mirzapur Modak Heritage & Map" : "মির্জাপুর মোদক মিষ্টি ও ম্যাপ")}</span>
            </div>
        ` : '';

        return `
            <div onclick="openHeritageModal('${item.id}')" role="button" tabindex="0" class="bg-slate-50 dark:bg-slate-800/60 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between hover:shadow-xl hover:border-amber-500/60 transition-all duration-300 group cursor-pointer">
                <div>
                    <div class="relative h-40 sm:h-44 rounded-2xl overflow-hidden mb-4 bg-slate-200 dark:bg-slate-700">
                        <img src="${item.image}" alt="${title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">
                        <span class="absolute top-3 left-3 px-2.5 py-1 text-xs font-bold rounded-lg border backdrop-blur-md ${item.badgeColor}">
                            ${tag}
                        </span>
                    </div>
                    ${sweetPill}
                    <h3 class="font-bold text-lg text-slate-900 dark:text-white mb-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">${title}</h3>
                    <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">${desc}</p>
                </div>
                <div class="pt-3 border-t border-slate-200 dark:border-slate-700">
                    <span class="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block mb-1">${labelPlaces}</span>
                    <div class="flex flex-wrap gap-1 mb-3">
                        ${places.map(p => `<span class="text-[11px] bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700 font-medium">${p}</span>`).join('')}
                    </div>
                    <button onclick="event.stopPropagation(); openHeritageModal('${item.id}')" class="w-full py-2.5 ${isSweet ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-md' : 'bg-white dark:bg-slate-900 hover:bg-emerald-50 dark:hover:bg-slate-800 text-emerald-700 dark:text-emerald-400 border border-slate-200 dark:border-slate-700 hover:border-emerald-500'} font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 min-h-[40px]">
                        <span>${btnText}</span>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// 2. Famous Sweets & Sweetmeat Shops
function renderSweets() {
    const container = document.getElementById("sweets-grid");
    if (!container || !TANGAIL_DATA.famousSweets) return;
    const isEn = (currentLang === "en");

    container.innerHTML = TANGAIL_DATA.famousSweets.map(shop => {
        const name = isEn ? (shop.enName || shop.name) : shop.name;
        const shopType = isEn ? (shop.enShopType || shop.shopType) : shop.shopType;
        const location = isEn ? (shop.enLocation || shop.location) : shop.location;
        const speciality = isEn ? (shop.enSpeciality || shop.speciality) : shop.speciality;
        const items = isEn ? (shop.enFamousItems || shop.famousItems) : shop.famousItems;
        const price = isEn ? (shop.enPriceRange || shop.priceRange) : shop.priceRange;
        const labelItems = isEn ? "Famous Items:" : "বিখ্যাত আইটেম:";
        const labelPrice = isEn ? "Price Range:" : "দাম / মূল্য পরিসর:";
        const btnDetails = isEn ? "Shop & Sweet Details" : "দোকান ও মিষ্টির বিবরণ";
        const mapTitle = isEn ? "Location on Google Maps" : "গুগল ম্যাপে লোকেশন";

        return `
            <div class="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all flex flex-col group">
                <div class="relative h-48 bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <img src="${shop.image}" alt="${name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
                    <div class="absolute bottom-3 left-4 right-4">
                        <span class="text-[11px] font-bold uppercase tracking-wider bg-amber-500 text-white px-2.5 py-0.5 rounded-full backdrop-blur shadow-sm">
                            ${shopType}
                        </span>
                        <h3 class="font-bold text-lg text-white mt-1 leading-snug">${name}</h3>
                    </div>
                </div>

                <div class="p-5 flex-1 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-2.5">
                            <i data-lucide="map-pin" class="w-3.5 h-3.5 text-amber-500 shrink-0"></i>
                            <span class="font-medium">${location}</span>
                        </div>

                        <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3 line-clamp-3">
                            ${speciality}
                        </p>

                        <div class="mb-3">
                            <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">${labelItems}</span>
                            <div class="flex flex-wrap gap-1">
                                ${items.map(item => `
                                    <span class="text-[11px] bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 font-medium px-2 py-0.5 rounded border border-amber-200 dark:border-amber-900/60">
                                        ${item}
                                    </span>
                                `).join('')}
                            </div>
                        </div>

                        <div class="text-[11px] bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 mb-4 flex items-center justify-between">
                            <span class="text-slate-400">${labelPrice}</span>
                            <span class="font-bold text-amber-700 dark:text-amber-400 font-mono">${price}</span>
                        </div>
                    </div>

                    <div class="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                        <button onclick="openSweetModal('${shop.id}')" class="flex-1 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-semibold rounded-xl transition text-center shadow-sm">
                            ${btnDetails}
                        </button>
                        <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.mapQuery)}" target="_blank" class="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition" title="${mapTitle}">
                            <i data-lucide="navigation" class="w-4 h-4"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    lucide.createIcons();
}

// 3. 12 Upazilas Directory
function renderUpazilas(filterText = '') {
    const container = document.getElementById("upazila-grid");
    if (!container || !TANGAIL_DATA.upazilas) return;
    const isEn = (currentLang === "en");

    const filtered = TANGAIL_DATA.upazilas.filter(u => 
        u.name.toLowerCase().includes(filterText.toLowerCase()) || 
        u.enName.toLowerCase().includes(filterText.toLowerCase()) ||
        (u.enHighlights && u.enHighlights.toLowerCase().includes(filterText.toLowerCase())) ||
        (u.highlights && u.highlights.toLowerCase().includes(filterText.toLowerCase()))
    );

    if (filtered.length === 0) {
        container.innerHTML = `<div class="col-span-full py-8 text-center text-slate-400">${isEn ? "No upazila found." : "কোনো উপজেলা খুঁজে পাওয়া যায়নি।"}</div>`;
        return;
    }

    container.innerHTML = filtered.map(u => {
        const name = isEn ? u.enName : u.name;
        const subName = isEn ? u.name : u.enName;
        const area = isEn ? (u.enArea || u.area) : u.area;
        const unions = isEn ? (u.enUnions || u.unions) : u.unions;
        const highlights = isEn ? (u.enHighlights || u.highlights) : u.highlights;
        const btnText = isEn ? "Details & Map" : "বিস্তারিত ও ম্যাপ";

        return `
            <div onclick="openUpazilaModal('${u.id}')" role="button" tabindex="0" class="glass-tile card-hover cursor-pointer rounded-2xl p-3 sm:p-5 flex flex-col justify-between">
                <div>
                    <div class="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between mb-3">
                        <div>
                            <h3 class="font-bold text-base sm:text-lg text-slate-900 dark:text-white">${name}</h3>
                            <span class="text-xs text-slate-400">${subName}</span>
                        </div>
                        <span class="text-xs bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                            ${area}
                        </span>
                    </div>
                    <div class="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 mb-3 sm:mb-4">
                        <button onclick="event.stopPropagation(); openUpazilaModal('${u.id}', true)" class="flex items-start sm:items-center gap-1.5 w-full min-h-[36px] py-1 text-left font-semibold hover:text-emerald-700 dark:hover:text-emerald-300"><i data-lucide="layers" class="w-3.5 h-3.5 mt-0.5 sm:mt-0 shrink-0 text-emerald-600"></i> <span class="underline decoration-dotted underline-offset-4">${unions}</span></button>
                        <p class="hidden sm:flex items-start gap-1.5"><i data-lucide="sparkles" class="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5"></i> <span class="line-clamp-2">${highlights}</span></p>
                    </div>
                </div>
                <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                    <button onclick="event.stopPropagation(); openUpazilaModal('${u.id}')" class="flex-1 min-h-[40px] bg-white/70 dark:bg-slate-800/70 hover:bg-emerald-600 hover:text-white text-slate-700 dark:text-slate-200 font-medium text-xs rounded-lg transition text-center">
                        ${btnText}
                    </button>
                </div>
            </div>
        `;
    }).join('');

    lucide.createIcons();
}

// Upazila Filter Input Listener
document.getElementById("upazila-filter-input")?.addEventListener("input", (e) => {
    renderUpazilas(e.target.value);
});

// 4. Tourist Spots
function renderTouristSpots(category = 'all') {
    const container = document.getElementById("tourist-grid");
    if (!container || !TANGAIL_DATA.touristSpots) return;
    const isEn = (currentLang === "en");

    let spots = TANGAIL_DATA.touristSpots;
    if (category !== 'all') {
        spots = spots.filter(s => s.category.includes(category) || (s.enCategory && s.enCategory.toLowerCase().includes(category.toLowerCase())));
    }

    container.innerHTML = spots.map((s, idx) => {
        const isDC = (s.id === 'dc-office-tangail' || s.isDCOffice);
        const name = isEn ? (s.enName || s.name) : s.name;
        const cat = isEn ? (s.enCategory || s.category) : s.category;
        const location = isEn ? (s.enLocation || s.location) : s.location;
        const summary = isEn ? (s.enSummary || s.summary) : s.summary;
        const btnText = isEn ? "Details" : "বিস্তারিত";
        const mapTitle = isEn ? "View on Google Maps" : "গুগল ম্যাপে দেখুন";
        const serialBadge = isDC ? (isEn ? "🏛️ DC Office" : "🏛️ ডিসি অফিস") : `#${String(idx + 1).padStart(2, '0')}`;
        const cardAction = isDC ? "openDCOfficeModal()" : `openTouristModal('${s.id}')`;
        const btnAction = isDC ? "openDCOfficeModal()" : `openTouristModal('${s.id}')`;

        return `
            <div onclick="${cardAction}" role="button" tabindex="0" class="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border ${isDC ? 'border-emerald-500/80 dark:border-emerald-600/80 ring-1 ring-emerald-500/20' : 'border-slate-200/90 dark:border-slate-800 hover:border-emerald-500/60'} shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group cursor-pointer active:scale-[0.98] select-none touch-manipulation">
                <div class="relative h-28 sm:h-32 bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <img src="${s.image}" alt="${name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" decoding="async" onerror="this.onerror=null; this.src='images/mohera_palace.jpg';">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"></div>
                    
                    <!-- Serial Badge & Category Tag -->
                    <div class="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                        <span class="px-2 py-0.5 rounded-md text-[11px] font-black bg-slate-900/80 text-emerald-400 border border-emerald-500/40 backdrop-blur-md shadow-xs">
                            ${serialBadge}
                        </span>
                        <span class="hidden sm:inline text-[11px] font-bold uppercase tracking-wider bg-emerald-600/95 text-white px-2 py-0.5 rounded shadow-xs backdrop-blur-sm">
                            ${cat}
                        </span>
                    </div>

                    <div class="absolute bottom-2.5 left-3 right-3">
                        <h3 class="font-bold text-sm text-white leading-snug line-clamp-2 drop-shadow-sm">${name}</h3>
                    </div>
                </div>

                <div class="p-3 flex-1 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 mb-1.5">
                            <i data-lucide="map-pin" class="w-3 h-3 text-emerald-600 shrink-0"></i>
                            <span class="line-clamp-1">${location}</span>
                        </div>
                        <p class="hidden sm:block text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-2.5 line-clamp-2">
                            ${summary}
                        </p>
                    </div>

                    <div class="flex items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                        <button onclick="event.stopPropagation(); ${btnAction}" class="flex-1 py-2 ${isDC ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700' : 'bg-emerald-600 hover:bg-emerald-700'} text-white text-xs font-bold rounded-xl transition text-center shadow-xs flex items-center justify-center gap-1 min-h-[38px] active:scale-95 touch-manipulation">
                            <span>${btnText}</span>
                        </button>
                        <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.mapQuery)}" target="_blank" onclick="event.stopPropagation()" class="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0 min-h-[38px] min-w-[38px] flex items-center justify-center active:scale-95 touch-manipulation" title="${mapTitle}">
                            <i data-lucide="navigation" class="w-3.5 h-3.5"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    lucide.createIcons();
}

function filterTouristSpots(category) {
    currentTouristCategory = category;
    document.querySelectorAll(".tourist-filter-btn").forEach(btn => {
        btn.classList.remove("bg-emerald-600", "text-white");
        btn.classList.add("bg-slate-100", "dark:bg-slate-800", "text-slate-700", "dark:text-slate-300");
    });
    if (window.event && window.event.currentTarget) {
        window.event.currentTarget.classList.remove("bg-slate-100", "dark:bg-slate-800", "text-slate-700", "dark:text-slate-300");
        window.event.currentTarget.classList.add("bg-emerald-600", "text-white");
    }
    renderTouristSpots(category);
}


// 6. Emergency Services Directory
function renderEmergency() {
    const container = document.getElementById("emergency-container");
    if (!container || !TANGAIL_DATA.emergencyServices) return;
    const isEn = (currentLang === "en");

    container.innerHTML = TANGAIL_DATA.emergencyServices.map(cat => {
        const catTitle = isEn ? (cat.enCategory || cat.category) : cat.category;
        const copyTitle = isEn ? "Copy Number" : "নম্বর কপি করুন";
        const callTitle = isEn ? "Call directly" : "সরাসরি কল করুন";
        const callText = isEn ? "Call" : "কল";
        const siteTitle = isEn ? "Website" : "ওয়েবসাইট";

        return `
            <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
                <h3 class="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                    <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                    <span>${catTitle}</span>
                </h3>
                <div class="${cat.compact ? "space-y-2" : "space-y-3"}">
                    ${cat.items.map(item => {
                        const title = isEn ? (item.enTitle || item.title) : item.title;
                        const desc = isEn ? (item.enDesc || item.desc) : item.desc;

                        return `
                            <div class="flex items-center justify-between ${cat.compact ? "px-3 py-1.5" : "p-3"} rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition">
                                <div class="pr-3">
                                    <h4 class="font-semibold text-xs sm:text-sm text-slate-900 dark:text-white leading-tight">${title}</h4>
                                    ${cat.compact
                                        ? `<p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5"><span class="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">${item.number}</span> • ${desc}</p>`
                                        : `<p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${desc}</p>
                                    <span class="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-1 inline-block">${item.number}</span>`}
                                </div>
                                <div class="flex items-center gap-1.5 shrink-0">
                                    <button onclick="copyToClipboard('${item.number}')" title="${copyTitle}" class="p-2 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-200 hover:text-emerald-600 transition">
                                        <i data-lucide="copy" class="w-4 h-4"></i>
                                    </button>
                                    <a ${item.link ? `href="${item.link}" target="_blank" rel="noopener noreferrer" title="${siteTitle}"` : `href="tel:${item.tel || item.number}" title="${callTitle}"`} class="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs flex items-center gap-1 shadow-sm transition">
                                        <i data-lucide="${item.link ? "external-link" : "phone"}" class="w-4 h-4"></i>
                                        <span class="hidden sm:inline">${item.link ? siteTitle : callText}</span>
                                    </a>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }).join('');

    lucide.createIcons();
}

// 7. Education Institutions
function educationCard(edu, isEn) {
    const name = isEn ? (edu.enName || edu.name) : edu.name;
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((edu.enName || edu.name) + ", Tangail")}`;
    return `
        <article class="glass-tile p-4 rounded-2xl flex flex-col">
            <div class="flex items-start justify-between gap-2 mb-1">
                <h3 class="font-bold text-sm sm:text-base text-slate-900 dark:text-white">${name}</h3>
                <span class="text-[11px] font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded-full shrink-0">${isEn ? (edu.enEstablished || edu.established) : edu.established}</span>
            </div>
            <p class="text-xs text-slate-500 dark:text-slate-400 mb-2">${isEn ? (edu.enType || edu.type) : edu.type} • ${isEn ? (edu.enLocation || edu.location) : edu.location}</p>
            <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3 flex-1">${isEn ? (edu.enHighlights || edu.highlights) : edu.highlights}</p>
            <div class="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <a href="${mapUrl}" target="_blank" rel="noopener" class="inline-flex items-center gap-1 py-1 hover:underline"><i data-lucide="map-pin" class="w-3.5 h-3.5"></i> ${isEn ? "Map" : "ম্যাপ"}</a>
                ${edu.website ? `<a href="${edu.website}" target="_blank" rel="noopener" class="inline-flex items-center gap-1 py-1 hover:underline"><i data-lucide="external-link" class="w-3.5 h-3.5"></i> ${isEn ? "Website" : "ওয়েবসাইট"}</a>` : ""}
            </div>
        </article>`;
}

function openEducationModal() {
    const isEn = (currentLang === "en");
    document.getElementById("modal-content").innerHTML = `
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white pr-12 mb-5">${isEn ? "Educational Institutions of Tangail" : "টাঙ্গাইলের শিক্ষা প্রতিষ্ঠান"}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${TANGAIL_DATA.education.map(edu => educationCard(edu, isEn)).join("")}
        </div>`;
    showDetailModal({ wide: true });
}

function showDetailModal({ wide = false } = {}) {
    const box = document.getElementById("detail-modal-box");
    box.classList.toggle("max-w-4xl", wide);
    box.classList.toggle("max-w-2xl", !wide);
    document.getElementById("detail-modal").classList.remove("hidden");
    document.getElementById("chat-widget-btn")?.classList.add("hidden");
    box.scrollTop = 0;
    lucide.createIcons();
}

// 8. Famous Personalities
function personPhoto(p, name) {
    // Faces sit at different heights in the originals
    const top = { "shamsul-huq": 45, "nawab-ali-chowdhury": 0 }[p.id] ?? 12;
    return `<img src="${p.image}" alt="${name}" class="w-full h-full object-cover" style="object-position: 50% ${top}%" loading="lazy" decoding="async">`;
}

function renderPersonalities() {
    const container = document.getElementById("personalities-list");
    if (!container || !TANGAIL_DATA.famousPersonalities) return;
    const isEn = (currentLang === "en");

    container.innerHTML = TANGAIL_DATA.famousPersonalities.map(p => {
        const name = isEn ? p.enName : p.name;
        return `
            <div onclick="openPersonModal('${p.id}')" role="button" tabindex="0" class="glass-tile card-hover cursor-pointer rounded-2xl p-3 sm:p-5 flex flex-col">
                <div class="flex items-center gap-3 sm:mb-3">
                    <div class="w-16 h-16 rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800 shrink-0">${personPhoto(p, name)}</div>
                    <div class="min-w-0">
                        <h3 class="font-bold text-sm leading-snug text-slate-900 dark:text-white">${name}</h3>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${isEn ? p.enYears : p.years}</p>
                        <p class="sm:hidden text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-0.5">${isEn ? p.enTitle : p.title}</p>
                    </div>
                </div>
                <p class="hidden sm:block text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">${isEn ? p.enTitle : p.title}</p>
                <p class="hidden text-xs text-slate-600 dark:text-slate-300 leading-relaxed sm:line-clamp-2 mb-4 flex-1">${isEn ? p.enDesc : p.desc}</p>
                <button onclick="event.stopPropagation(); openPersonModal('${p.id}')" class="hidden sm:block w-full min-h-[40px] bg-white/70 dark:bg-slate-800/70 hover:bg-emerald-600 hover:text-white text-slate-700 dark:text-slate-200 font-medium text-xs rounded-lg transition text-center">${isEn ? "Details" : "বিস্তারিত জানুন"}</button>
            </div>`;
    }).join("");
}

function openPersonModal(id) {
    const p = TANGAIL_DATA.famousPersonalities.find(item => item.id === id);
    if (!p) return;
    const isEn = (currentLang === "en");
    const name = isEn ? p.enName : p.name;
    const credit = isEn ? p.credit.replace("পাবলিক ডোমেইন", "Public domain").replace("সংগৃহীত", "Collected") : p.credit;
    document.getElementById("modal-content").innerHTML = `
        <div class="flex flex-col sm:flex-row gap-5">
            <figure class="sm:w-56 shrink-0">
                <img src="${p.image}" alt="${name}" class="w-full max-h-80 object-contain rounded-2xl">
                <figcaption class="text-[11px] text-slate-500 dark:text-slate-400 mt-2">${isEn ? "Photo" : "ছবি"}: ${p.creditLink ? `<a href="${p.creditLink}" target="_blank" rel="noopener" class="underline">${credit}</a>` : credit}</figcaption>
            </figure>
            <div class="sm:pr-10">
                <h2 class="text-2xl font-bold text-slate-900 dark:text-white">${name}</h2>
                <p class="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mt-1 mb-3">${isEn ? p.enTitle : p.title} • ${isEn ? p.enYears : p.years}</p>
                <p class="text-base text-slate-700 dark:text-slate-200 leading-relaxed">${isEn ? p.enDesc : p.desc}</p>
            </div>
        </div>`;
    showDetailModal();
}

// 9. Jobs & Notices
// Live openings come from api/jobs.mjs; the last good list is kept for offline visits
const JOBS_API = location.hostname.endsWith(".vercel.app")
    ? "/api/jobs"
    : "https://t-tangail-info.vercel.app/api/jobs";
const JOBS_CACHE_KEY = "tangail_jobs";
let jobsFeed = null;
let jobsState = "loading"; // loading | ready | failed
let jobsTab = "tangail";
let jobsShown = 8;

function openJobs(jobs) {
    const now = Date.now();
    return (jobs || []).filter(job => new Date(job.deadline).getTime() > now);
}

async function loadJobs() {
    try {
        jobsFeed = JSON.parse(localStorage.getItem(JOBS_CACHE_KEY));
        if (jobsFeed) jobsState = "ready";
    } catch { /* no saved list */ }
    renderJobs();
    try {
        const response = await fetch(JOBS_API, { signal: AbortSignal.timeout(20000) });
        if (!response.ok) throw new Error("HTTP " + response.status);
        jobsFeed = await response.json();
        jobsState = "ready";
        try { localStorage.setItem(JOBS_CACHE_KEY, JSON.stringify(jobsFeed)); } catch { /* storage full or blocked */ }
    } catch (error) {
        console.warn("Job list unavailable:", error.message);
        if (!jobsFeed) jobsState = "failed";
    }
    renderJobs();
}

function setJobsTab(tab) {
    jobsTab = tab;
    jobsShown = 8;
    renderJobs();
}

function showMoreJobs() {
    jobsShown += 8;
    renderJobs();
}

function renderJobs() {
    const container = document.getElementById("jobs-grid");
    if (!container) return;
    const isEn = (currentLang === "en");
    const formatDate = (value, options) => new Date(value).toLocaleDateString(isEn ? "en-GB" : "bn-BD", { timeZone: "Asia/Dhaka", ...options });
    const lists = { tangail: openJobs(jobsFeed?.tangail), government: openJobs(jobsFeed?.government) };
    const jobs = lists[jobsTab];

    document.querySelectorAll("[data-jobs-tab]").forEach(button => {
        const active = button.dataset.jobsTab === jobsTab;
        button.setAttribute("aria-pressed", active);
        button.querySelector("[data-count]").textContent = jobsState === "ready"
            ? `(${lists[button.dataset.jobsTab].length.toLocaleString(isEn ? "en" : "bn")})` : "";
    });
    document.getElementById("jobs-updated").textContent = jobsFeed
        ? `${isEn ? "Updated" : "হালনাগাদ"}: ${formatDate(jobsFeed.updated, { day: "numeric", month: "long", hour: "numeric", minute: "2-digit" })}` : "";
    document.getElementById("jobs-more").classList.toggle("hidden", jobsState !== "ready" || jobs.length <= jobsShown);

    if (jobsState === "loading") {
        container.innerHTML = `<div class="glass-tile rounded-2xl h-44 motion-safe:animate-pulse"></div>`.repeat(4);
    } else if (!jobs.length) {
        container.innerHTML = `
            <p class="col-span-full text-sm text-slate-600 dark:text-slate-300">${jobsState === "failed"
                ? (isEn ? "The live list could not be loaded. See the official job pages:" : "এই মুহূর্তে তালিকা আনা যাচ্ছে না। সরাসরি এই পেজগুলোতে দেখুন:")
                : (isEn ? "No open jobs in this list right now. You can also check:" : "এই তালিকায় এখন কোনো চলমান চাকরি নেই। এখানেও দেখতে পারেন:")}</p>
            ${TANGAIL_DATA.jobsAndNotices.map(j => `
                <a href="${j.link}" target="_blank" rel="noopener" class="glass-tile card-hover p-5 rounded-2xl font-bold text-sm text-slate-900 dark:text-white flex items-center justify-between gap-2">
                    ${isEn ? j.enTitle : j.title} <i data-lucide="arrow-up-right" class="w-4 h-4 text-emerald-600 shrink-0"></i>
                </a>`).join("")}`;
    } else {
        container.innerHTML = jobs.slice(0, jobsShown).map(job => `
            <a href="${escapeHTML(job.link)}" target="_blank" rel="noopener" class="glass-tile card-hover p-5 rounded-2xl flex flex-col">
                <h3 class="font-bold text-sm text-slate-900 dark:text-white mb-1 line-clamp-2">${escapeHTML(isEn ? job.title : (job.titleBn || job.title))}</h3>
                <p class="text-xs text-slate-600 dark:text-slate-300">${escapeHTML(isEn ? job.company : (job.companyBn || job.company))}</p>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-3 flex-1 line-clamp-2">${escapeHTML(job.location || (isEn ? "See the circular for the workplace" : "কর্মস্থল বিজ্ঞপ্তিতে দেখুন"))}</p>
                <span class="pt-3 border-t border-slate-200/70 dark:border-slate-700/70 flex items-center justify-between gap-2 text-xs">
                    <span class="text-slate-600 dark:text-slate-300">${isEn ? "Deadline" : "শেষ তারিখ"}: ${formatDate(job.deadline, { day: "numeric", month: "short", year: "numeric" })}</span>
                    <i data-lucide="arrow-up-right" class="w-4 h-4 text-emerald-600 shrink-0"></i>
                </span>
            </a>`).join("");
    }
    lucide.createIcons();
}

function renderMediaLinks() {
    const isEn = (currentLang === "en");
    Object.entries(TANGAIL_DATA.mediaLinks).forEach(([group, links]) => {
        const container = document.getElementById(`media-${group}`);
        if (!container) return;
        container.innerHTML = links.map(m => `
            <a href="${m.link}" target="_blank" rel="noopener" class="glass-tile card-hover p-3 sm:p-4 rounded-2xl flex items-center gap-2.5 sm:gap-3">
                <i data-lucide="${m.icon}" class="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600 dark:text-emerald-400 shrink-0"></i>
                <span class="flex-1 min-w-0">
                    <span class="block font-bold text-sm leading-snug text-slate-900 dark:text-white">${isEn ? m.enName : m.name}</span>
                    <span class="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">${isEn ? m.enNote : m.note}</span>
                </span>
                <i data-lucide="arrow-up-right" class="hidden sm:block w-4 h-4 text-slate-400 shrink-0"></i>
            </a>`).join("");
    });
    lucide.createIcons();
}

// ==========================================
// 6. GLOBAL UNIFIED SEARCH & AUTOCOMPLETE
// ==========================================
function setupSearch() {
    const input = document.getElementById("global-search-input");
    const dropdown = document.getElementById("search-results-dropdown");
    const clearBtn = document.getElementById("clear-search-btn");

    if (!input || !dropdown) return;

    input.addEventListener("input", (e) => {
        const query = e.target.value.trim().toLowerCase();
        if (query.length === 0) {
            dropdown.classList.add("hidden");
            clearBtn?.classList.add("hidden");
            return;
        }

        clearBtn?.classList.remove("hidden");
        const results = executeSearch(query);
        renderSearchResults(results, dropdown);
    });

    clearBtn?.addEventListener("click", () => {
        input.value = "";
        dropdown.classList.add("hidden");
        clearBtn.classList.add("hidden");
        input.focus();
    });

    document.addEventListener("click", (e) => {
        if (!input.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.classList.add("hidden");
        }
    });
}

function quickSearch(term) {
    const input = document.getElementById("global-search-input");
    if (!input) return;
    input.value = term;
    input.dispatchEvent(new Event('input'));
    input.focus();
}

function executeSearch(query) {
    const exact = findMatches(query);
    const words = query.split(/\s+/).filter(Boolean);
    if (exact.length > 0 || words.length < 2) return exact;

    // No phrase match: keep items that match every word separately
    const perWord = words.map(word => findMatches(word));
    return perWord[0].filter(item =>
        perWord.every(list => list.some(other => other.type === item.type && other.title === item.title))
    );
}

function findMatches(query) {
    const results = [];
    const isEn = (currentLang === "en");

    // Search Upazilas
    TANGAIL_DATA.upazilas.forEach(u => {
        if (
            u.name.toLowerCase().includes(query) || 
            u.enName.toLowerCase().includes(query) || 
            u.unionNames.some(names => names.some(name => name.toLowerCase().includes(query))) ||
            (u.highlights && u.highlights.toLowerCase().includes(query)) ||
            (u.enHighlights && u.enHighlights.toLowerCase().includes(query))
        ) {
            results.push({
                type: isEn ? "Upazila" : "উপজেলা",
                title: isEn ? u.enName : u.name,
                subtitle: (isEn ? u.name : u.enName) + " • " + (isEn ? u.enArea : u.area),
                action: () => openUpazilaModal(u.id)
            });
        }
    });

    // Search Tourist Spots
    TANGAIL_DATA.touristSpots.forEach(s => {
        if (
            s.name.toLowerCase().includes(query) || 
            (s.enName && s.enName.toLowerCase().includes(query)) ||
            s.location.toLowerCase().includes(query) || 
            (s.enLocation && s.enLocation.toLowerCase().includes(query)) ||
            s.category.toLowerCase().includes(query) || 
            (s.enCategory && s.enCategory.toLowerCase().includes(query)) ||
            s.summary.toLowerCase().includes(query) ||
            (s.enSummary && s.enSummary.toLowerCase().includes(query))
        ) {
            results.push({
                type: isEn ? "Tourist Spot" : "দর্শনীয় স্থান",
                title: isEn ? (s.enName || s.name) : s.name,
                subtitle: (isEn ? (s.enLocation || s.location) : s.location) + " (" + (isEn ? (s.enCategory || s.category) : s.category) + ")",
                action: () => openTouristModal(s.id)
            });
        }
    });

    // Search Heritage & GI
    TANGAIL_DATA.giAndHeritages.forEach(h => {
        if (
            h.title.toLowerCase().includes(query) || 
            (h.enTitle && h.enTitle.toLowerCase().includes(query)) ||
            h.shortDesc.toLowerCase().includes(query) || 
            (h.enShortDesc && h.enShortDesc.toLowerCase().includes(query)) ||
            h.tag.toLowerCase().includes(query) ||
            (h.enTag && h.enTag.toLowerCase().includes(query))
        ) {
            results.push({
                type: isEn ? "Heritage & GI" : "ঐতিহ্য ও জিআই",
                title: isEn ? (h.enTitle || h.title) : h.title,
                subtitle: isEn ? (h.enTag || h.tag) : h.tag,
                action: () => openHeritageModal(h.id)
            });
        }
    });

    // Search Sweets & Confectioneries
    if (TANGAIL_DATA.famousSweets) {
        TANGAIL_DATA.famousSweets.forEach(shop => {
            if (
                shop.name.toLowerCase().includes(query) || 
                (shop.enName && shop.enName.toLowerCase().includes(query)) ||
                shop.location.toLowerCase().includes(query) || 
                (shop.enLocation && shop.enLocation.toLowerCase().includes(query)) ||
                shop.speciality.toLowerCase().includes(query) || 
                (shop.enSpeciality && shop.enSpeciality.toLowerCase().includes(query)) ||
                shop.famousItems.some(i => i.toLowerCase().includes(query)) ||
                (shop.enFamousItems && shop.enFamousItems.some(i => i.toLowerCase().includes(query)))
            ) {
                results.push({
                    type: isEn ? "Sweet & Chomchom" : "মিষ্টান্ন ও চমচম",
                    title: isEn ? (shop.enName || shop.name) : shop.name,
                    subtitle: (isEn ? (shop.enLocation || shop.location) : shop.location) + " • " + (isEn ? (shop.enPriceRange || shop.priceRange) : shop.priceRange),
                    action: () => openSweetModal(shop.id)
                });
            }
        });
    }


    // Search Emergency
    TANGAIL_DATA.emergencyServices.forEach(cat => {
        cat.items.forEach(item => {
            if (
                item.title.toLowerCase().includes(query) || 
                (item.enTitle && item.enTitle.toLowerCase().includes(query)) ||
                item.number.includes(query) || 
                item.desc.toLowerCase().includes(query) ||
                (item.enDesc && item.enDesc.toLowerCase().includes(query))
            ) {
                results.push({
                    type: isEn ? "Emergency Service" : "জরুরি সেবা",
                    title: isEn ? (item.enTitle || item.title) : item.title,
                    subtitle: item.number + " (" + (isEn ? (item.enDesc || item.desc) : item.desc) + ")",
                    action: () => {
                        if (item.link) window.open(item.link, "_blank", "noopener");
                        else window.location.href = `tel:${item.tel || item.number}`;
                    }
                });
            }
        });
    });

    // Search social media and news links
    Object.values(TANGAIL_DATA.mediaLinks).flat().forEach(m => {
        if ([m.name, m.enName, m.note, m.enNote].some(text => text.toLowerCase().includes(query))) {
            results.push({
                type: isEn ? "Media" : "যোগাযোগ মাধ্যম",
                title: isEn ? m.enName : m.name,
                subtitle: isEn ? m.enNote : m.note,
                action: () => window.open(m.link, "_blank", "noopener")
            });
        }
    });

    // Demographics Match
    if (query.includes("জনসংখ্যা") || query.includes("শুমারি") || query.includes("ছেলে") || query.includes("মেয়ে") || query.includes("হিন্দু") || query.includes("মুসলিম") || query.includes("শিক্ষার হার") || query.includes("census") || query.includes("population") || query.includes("demographic")) {
        results.push({
            type: isEn ? "Census 2022" : "জনশুমারি ২০২২",
            title: isEn ? "Tangail District Census & Demographics (BBS)" : "টাঙ্গাইল জেলা সম্পূর্ণ জনমিতি ও পরিসংখ্যান (BBS)",
            subtitle: isEn ? "4,037,016 People • Male 48.40% • Female 51.59% • Muslim 88.22% • Hindu 10.75%" : "৪০,৩৭,০১৬ জন • ছেলে ৪৮.৪০% • মেয়ে ৫১.৫৯% • মুসলিম ৮৮.২২% • হিন্দু ১০.৭৫%",
            action: () => openDemographicsModal()
        });
    }

    // Map & Boundaries Match
    if (query.includes("ম্যাপ") || query.includes("মানচিত্র") || query.includes("map") || query.includes("সীমানা") || query.includes("boundary") || query.includes("আয়তন") || query.includes("area") || query.includes("river")) {
        results.push({
            type: isEn ? "District Map" : "মানচিত্র ও সীমানা",
            title: isEn ? "Full Geographic Map & Boundaries of Tangail" : "টাঙ্গাইল জেলার সম্পূর্ণ মানচিত্র ও ভৌগোলিক চতুর্সীমা",
            subtitle: isEn ? "Interactive Google Maps • 3,414.35 sq km • Jamuna River" : "ইন্টারেক্টিভ গুগল ম্যাপ • ৩,৪১৪.৩৫ বর্গ কিমি • যমুনা নদী ও নদী বিধৌত জনপদ",
            action: () => openTangailMapModal()
        });
    }

    return results;
}

function renderSearchResults(results, dropdown) {
    const isEn = (currentLang === "en");
    if (results.length === 0) {
        dropdown.innerHTML = `
            <div class="p-6 text-center text-slate-500 dark:text-slate-400 text-sm">
                <i data-lucide="search-x" class="w-8 h-8 mx-auto mb-2 opacity-50"></i>
                <p>${isEn ? "No information found. Try different keywords or ask T-Tangail Info below." : "কোনো তথ্য পাওয়া যায়নি। অন্য শব্দ লিখে চেষ্টা করুন বা নিচে T-Tangail Infoকে প্রশ্ন করুন।"}</p>
            </div>
        `;
        dropdown.classList.remove("hidden");
        lucide.createIcons();
        return;
    }

    dropdown.innerHTML = results.slice(0, 8).map((item, index) => `
        <div onclick="handleSearchSelect(${index})" class="p-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/80 cursor-pointer transition flex items-center justify-between group">
            <div>
                <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded mr-1">
                    ${item.type}
                </span>
                <span class="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 transition">${item.title}</span>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${item.subtitle}</p>
            </div>
            <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all"></i>
        </div>
    `).join('');

    dropdown.classList.remove("hidden");
    window._lastSearchResults = results;
    lucide.createIcons();
}

function handleSearchSelect(index) {
    const item = window._lastSearchResults[index];
    if (item && item.action) {
        document.getElementById("search-results-dropdown").classList.add("hidden");
        item.action();
    }
}

// ==========================================
// 7. T-TANGAIL INFO CHAT ENGINE (100% BILINGUAL)
// ==========================================
function sendSmartPrompt(promptBn, promptEn) {
    const text = (currentLang === "en") ? promptEn : promptBn;
    sendPresetPrompt(text);
}

function sendPresetPrompt(promptText) {
    const input = document.getElementById("chat-input");
    if (!input) return;
    input.value = promptText;
    document.getElementById("chat-form").dispatchEvent(new Event('submit'));
}



function appendUserMessage(text) {
    const chatContainer = document.getElementById("chat-messages");
    if (!chatContainer) return;

    const div = document.createElement("div");
    div.className = "flex items-start justify-end gap-2";
    div.innerHTML = `
        <div class="bg-emerald-600 text-white rounded-2xl rounded-tr-sm p-3.5 text-sm max-w-[85%] shadow-sm">
            <p>${escapeHTML(text)}</p>
        </div>
        <div class="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs shrink-0 font-bold">
            👤
        </div>
    `;
    chatContainer.appendChild(div);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function showTypingIndicator() {
    const chatContainer = document.getElementById("chat-messages");
    if (!chatContainer) return;
    const isEn = (currentLang === "en");

    const div = document.createElement("div");
    div.id = "typing-indicator";
    div.className = "flex items-center gap-3";
    div.innerHTML = `
        <div class="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 flex items-center justify-center text-sm shrink-0">
            🤖
        </div>
        <div class="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-3 text-xs text-slate-400 flex items-center gap-1.5 shadow-sm">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-bounce"></span>
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]"></span>
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]"></span>
            <span class="ml-1">${isEn ? "Generating answer..." : "উত্তর তৈরি হচ্ছে..."}</span>
        </div>
    `;
    chatContainer.appendChild(div);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function removeTypingIndicator() {
    const el = document.getElementById("typing-indicator");
    if (el) el.remove();
}

function clearChatHistory() {
    resetChat();
    const chatContainer = document.getElementById("chat-messages");
    if (!chatContainer) return;
    const isEn = (currentLang === "en");

    chatContainer.innerHTML = `
        <div class="flex items-start gap-3">
            <div class="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 flex items-center justify-center text-sm shrink-0">
                🤖
            </div>
            <div class="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl rounded-tl-sm p-4 text-sm text-slate-800 dark:text-slate-100 shadow-sm max-w-[85%]">
                <p class="font-semibold text-emerald-700 dark:text-emerald-400 mb-1">${isEn ? "Chat history reset!" : "চ্যাট হিস্ট্রি রিসেট করা হয়েছে!"}</p>
                <p>${isEn ? "You can ask any new question." : "নতুন করে যেকোনো প্রশ্ন করতে পারেন।"}</p>
            </div>
        </div>
    `;
}

function scrollToBot() {
    const botSec = document.getElementById("bot-section");
    if (botSec) {
        botSec.scrollIntoView({ behavior: "smooth" });
        const input = document.getElementById("chat-input");
        if (input) setTimeout(() => input.focus(), 500);
    }
}

// ==========================================
// 8. MODAL SYSTEM (BILINGUAL STATS & DETAILS)
// ==========================================

// CARD 1: 12 UPAZILAS OVERVIEW MODAL
function openUpazilasOverviewModal() {
    const isEn = (currentLang === "en");
    const modalContent = document.getElementById("modal-content");
    if (!modalContent) return;

    modalContent.innerHTML = `
        <div class="mb-5">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-2">
                <i data-lucide="map" class="w-3.5 h-3.5"></i>
                <span>${isEn ? "12 Upazilas Directory" : "উপজেলা পরিচিতি নির্দেশিকা"}</span>
            </div>
            <h2 class="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                ${isEn ? "12 Administrative Upazilas of Tangail" : "টাঙ্গাইল জেলার ১২টি উপজেলা"}
            </h2>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">
                ${isEn 
                    ? "Total Area: 3,414.35 sq km • 11 Municipalities & 120 Unions across Tangail District" 
                    : "মোট আয়তন: ৩,৪১৪.৩৫ বর্গ কিমি • ১১টি পৌরসভা ও ১২০টি ইউনিয়ন নিয়ে গঠিত ঐতিহাসিক টাঙ্গাইল"}
            </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 max-h-[60vh] overflow-y-auto pr-1">
            ${TANGAIL_DATA.upazilas.map((u, i) => `
                <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500/60 hover:shadow-md transition flex flex-col justify-between group">
                    <div>
                        <div class="flex items-start justify-between gap-2 mb-1.5">
                            <div>
                                <span class="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 font-mono">#${i + 1}</span>
                                <h3 class="font-bold text-base text-slate-900 dark:text-white leading-tight">${isEn ? u.enName : u.name}</h3>
                                <span class="text-[11px] text-slate-400">${isEn ? u.name : u.enName}</span>
                            </div>
                            <span class="text-[11px] font-semibold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700 shrink-0">
                                ${isEn ? (u.enArea || u.area) : u.area}
                            </span>
                        </div>
                        <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3 line-clamp-2">
                            ${isEn ? (u.enHighlights || u.highlights) : u.highlights}
                        </p>
                    </div>
                    <div class="pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
                        <span class="text-[11px] text-slate-400">${isEn ? (u.enUnions || u.unions) : u.unions}</span>
                        <button onclick="openUpazilaModal('${u.id}')" class="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs flex items-center gap-1 transition shadow-sm">
                            <span>${isEn ? "View Profile" : "বিস্তারিত দেখুন"}</span>
                            <i data-lucide="arrow-right" class="w-3 h-3"></i>
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>

        <div class="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <button onclick="sendPresetPrompt('${isEn ? "Tell me about the 12 upazilas of Tangail" : "টাঙ্গাইল জেলার ১২টি উপজেলার নাম ও পরিচিতি বলো"}'); closeDetailModal(); scrollToBot();" class="w-full sm:flex-1 py-3 sm:py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs rounded-xl text-center shadow-md transition flex items-center justify-center gap-1.5 min-h-[44px]">
                <i data-lucide="bot" class="w-4 h-4"></i> ${isEn ? "Ask AI Assistant About Upazilas" : "বটকে উপজেলা নিয়ে প্রশ্ন করুন"}
            </button>
            <button onclick="closeDetailModal()" class="w-full sm:w-auto px-6 py-3 sm:py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl transition min-h-[44px]">
                ${isEn ? "Close" : "বন্ধ করুন"}
            </button>
        </div>
    `;

    document.getElementById("detail-modal").classList.remove("hidden");
    document.getElementById("chat-widget-btn")?.classList.add("hidden");
    lucide.createIcons();
}

// CARD 2: DEMOGRAPHICS (CENSUS 2022) MODAL
function openDemographicsModal() {
    const d = TANGAIL_DATA.demographics;
    if (!d) return;
    const isEn = (currentLang === "en");
    const modalContent = document.getElementById("modal-content");

    modalContent.innerHTML = `
        <div class="mb-5">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 dark:bg-teal-950/80 text-teal-800 dark:text-teal-300 text-xs font-bold uppercase tracking-wider mb-2">
                <i data-lucide="bar-chart-2" class="w-3.5 h-3.5"></i>
                <span>${isEn ? "BBS Population & Housing Census 2022" : (d.source + " • " + d.censusYear)}</span>
            </div>
            <h2 class="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                ${isEn ? (d.enTitle || "Tangail District Census 2022 & Demographics") : d.title}
            </h2>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">
                ${isEn 
                    ? `Total Population: <strong class="text-teal-600 dark:text-teal-400 font-bold">4,037,016</strong> • Households: ${d.enHouseholdCount || "982,510"} • Density: ${d.enDensity || "1,182 / sq km"}` 
                    : `মোট জনসংখ্যা: <strong class="text-teal-600 dark:text-teal-400 font-bold">${d.totalPopulation} জন</strong> • পরিবার: ${d.householdCount} • ঘনত্ব: ${d.density}`}
            </p>
        </div>

        <!-- Gender Distribution -->
        <div class="mb-5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
            <div class="flex items-center justify-between mb-2">
                <span class="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <i data-lucide="users" class="w-4 h-4 text-teal-500"></i> ${isEn ? "Gender Distribution" : "লিঙ্গভিত্তিক জনসংখ্যা বন্টন"}
                </span>
                <span class="text-[11px] text-slate-500 dark:text-slate-400 font-medium">${isEn ? (d.enSexRatio || "Sex Ratio: 93.8 males per 100 females") : d.sexRatio}</span>
            </div>

            <div class="h-4 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden flex mb-3 shadow-inner">
                <div class="bg-gradient-to-r from-blue-500 to-cyan-500 h-full transition-all duration-1000" style="width: ${d.male.percentNum}%" title="${isEn ? 'Male ' + d.male.percentage : 'ছেলে ' + d.male.percentage}"></div>
                <div class="bg-gradient-to-r from-rose-500 to-pink-500 h-full transition-all duration-1000" style="width: ${d.female.percentNum}%" title="${isEn ? 'Female ' + d.female.percentage : 'মেয়ে ' + d.female.percentage}"></div>
            </div>

            <div class="grid grid-cols-3 gap-2 text-center text-xs">
                <div class="p-2.5 rounded-xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200/70 dark:border-blue-900/60">
                    <span class="text-[11px] text-blue-700 dark:text-blue-300 font-semibold block">${isEn ? (d.male.enName || "👨 Boys / Men") : "👨 ছেলে / পুরুষ"}</span>
                    <span class="text-base font-extrabold text-blue-900 dark:text-blue-200 block mt-0.5">${d.male.percentage}</span>
                    <span class="text-[11px] text-slate-500 dark:text-slate-400 font-mono">${isEn ? (d.male.enCount || "1,953,800") : d.male.count}</span>
                </div>

                <div class="p-2.5 rounded-xl bg-pink-50/80 dark:bg-pink-950/40 border border-pink-200/70 dark:border-pink-900/60">
                    <span class="text-[11px] text-pink-700 dark:text-pink-300 font-semibold block">${isEn ? (d.female.enName || "👩 Girls / Women") : "👩 মেয়ে / নারী"}</span>
                    <span class="text-base font-extrabold text-pink-900 dark:text-pink-200 block mt-0.5">${d.female.percentage}</span>
                    <span class="text-[11px] text-slate-500 dark:text-slate-400 font-mono">${isEn ? (d.female.enCount || "2,083,016") : d.female.count}</span>
                </div>

                <div class="p-2.5 rounded-xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-200/70 dark:border-purple-900/60">
                    <span class="text-[11px] text-purple-700 dark:text-purple-300 font-semibold block">${isEn ? (d.transgender.enName || "⚧️ Third Gender") : "⚧️ তৃতীয় লিঙ্গ"}</span>
                    <span class="text-base font-extrabold text-purple-900 dark:text-purple-200 block mt-0.5">${d.transgender.percentage}</span>
                    <span class="text-[11px] text-slate-500 dark:text-slate-400 font-mono">${isEn ? (d.transgender.enCount || "200") : d.transgender.count}</span>
                </div>
            </div>
        </div>

        <!-- Literacy Rate -->
        <div class="mb-5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
            <div class="flex items-center justify-between mb-3">
                <span class="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <i data-lucide="graduation-cap" class="w-4 h-4 text-emerald-500"></i> ${isEn ? "Literacy Rate (7 Years & Above)" : "শিক্ষার হার (৭ বছর ও তদূর্ধ্ব)"}
                </span>
                <span class="text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded-full">
                    ${isEn ? "Overall: " + d.literacyRate.total : "সার্বিক: " + d.literacyRate.total}
                </span>
            </div>

            <div class="space-y-2.5 text-xs">
                <div>
                    <div class="flex justify-between mb-1">
                        <span class="text-slate-600 dark:text-slate-300 font-medium">${isEn ? "👨 Male Literacy Rate" : "👨 পুরুষ শিক্ষার হার"}</span>
                        <span class="font-bold text-slate-800 dark:text-white font-mono">${d.literacyRate.male}</span>
                    </div>
                    <div class="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div class="bg-emerald-600 h-full rounded-full transition-all duration-1000" style="width: ${d.literacyRate.maleNum}%"></div>
                    </div>
                </div>

                <div>
                    <div class="flex justify-between mb-1">
                        <span class="text-slate-600 dark:text-slate-300 font-medium">${isEn ? "👩 Female Literacy Rate" : "👩 নারী শিক্ষার হার"}</span>
                        <span class="font-bold text-slate-800 dark:text-white font-mono">${d.literacyRate.female}</span>
                    </div>
                    <div class="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div class="bg-teal-500 h-full rounded-full transition-all duration-1000" style="width: ${d.literacyRate.femaleNum}%"></div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Religious Demographic Distribution -->
        <div class="mb-5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
            <span class="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-3">
                <i data-lucide="landmark" class="w-4 h-4 text-amber-500"></i> ${isEn ? "Religious Demographic Distribution" : "ধর্মভিত্তিক জনসংখ্যা বন্টন"}
            </span>

            <div class="h-3.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden flex mb-3 shadow-inner">
                ${d.religion.map(r => `
                    <div class="bg-gradient-to-r ${r.barColor} h-full" style="width: ${r.percentNum}%" title="${isEn ? (r.enName || r.name) : r.name} ${r.percentage}"></div>
                `).join('')}
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                ${d.religion.map(r => `
                    <div class="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between">
                        <div>
                            <div class="flex items-center gap-1.5 mb-1">
                                <span class="w-2.5 h-2.5 rounded-full ${r.color}"></span>
                                <span class="font-semibold text-slate-800 dark:text-slate-200 text-xs">
                                    ${isEn ? (r.enName || r.name) : r.name}
                                </span>
                            </div>
                            <span class="text-base font-extrabold ${r.textCol} block">${r.percentage}</span>
                        </div>
                        <span class="text-[11px] text-slate-400 font-mono mt-1 block">${isEn ? (r.enCount || r.count) : r.count}</span>
                    </div>
                `).join('')}
            </div>
        </div>

        <!-- Other Metrics -->
        <div class="grid grid-cols-2 gap-2.5 mb-6 text-xs">
            <div class="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-800">
                <span class="text-slate-400 block text-[11px]">${isEn ? "Rural vs Urban Ratio:" : "পল্লি বনাম শহর অনুপাত:"}</span>
                <span class="font-bold text-slate-800 dark:text-white mt-0.5 block">${isEn ? "76.50% Rural" : d.areaType.rural}</span>
                <span class="text-[11px] text-slate-500">${isEn ? "23.50% Urban" : d.areaType.urban}</span>
            </div>
            <div class="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-800">
                <span class="text-slate-400 block text-[11px]">${isEn ? "Annual Growth Rate:" : "বার্ষিক জনসংখ্যা বৃদ্ধির হার:"}</span>
                <span class="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 block">${d.annualGrowthRate}</span>
                <span class="text-[11px] text-slate-500">${isEn ? "Total Voters: ~60%" : "মোট ভোটার অনুপাত প্রায় ৬০%"}</span>
            </div>
        </div>

        <div class="flex flex-col sm:flex-row gap-2.5">
            <button onclick="sendPresetPrompt('${isEn ? "Tell me more about Tangail population and census 2022" : "টাঙ্গাইল জেলার জনসংখ্যা ও জনমিতি সম্পর্কে আরও বিস্তারিত বলো"}'); closeDetailModal(); scrollToBot();" class="w-full sm:flex-1 py-3 sm:py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-bold text-xs rounded-xl text-center shadow-md transition flex items-center justify-center gap-1.5 min-h-[44px]">
                <i data-lucide="bot" class="w-4 h-4"></i> ${isEn ? "Ask AI Bot About Demographics" : "বটকে জনসংখ্যা নিয়ে প্রশ্ন করুন"}
            </button>
            <button onclick="closeDetailModal()" class="w-full sm:w-auto px-6 py-3 sm:py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl transition min-h-[44px]">
                ${isEn ? "Close" : "বন্ধ করুন"}
            </button>
        </div>
    `;

    document.getElementById("detail-modal").classList.remove("hidden");
    document.getElementById("chat-widget-btn")?.classList.add("hidden");
    lucide.createIcons();
}

// CARD 3: FULL DISTRICT MAP MODAL
function openTangailMapModal() {
    const isEn = (currentLang === "en");
    const modalContent = document.getElementById("modal-content");
    if (!modalContent) return;

    modalContent.innerHTML = `
        <div class="mb-4">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
                <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
                <span>${isEn ? "Geographical Map & Profile" : "ভৌগোলিক মানচিত্র ও অবস্থান"}</span>
            </div>
            <h2 class="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                ${isEn ? "Full Map & Boundaries of Tangail District" : "টাঙ্গাইল জেলার সম্পূর্ণ মানচিত্র ও ভৌগোলিক পরিচিতি"}
            </h2>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">
                ${isEn 
                    ? "Total Area: 3,414.35 sq km • Located at 24°15' N and 89°58' E in Dhaka Division" 
                    : "মোট আয়তন: ৩,৪১৪.৩৫ বর্গ কিলোমিটার • অবস্থান: ২৪°১৫′ উত্তর অক্ষাংশ ও ৮৯°৫৮′ পূর্ব দ্রাঘিমাংশ"}
            </p>
        </div>

        <div class="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md mb-5 bg-slate-100 dark:bg-slate-800">
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d464878.1755139414!2d89.7046467385623!3d24.385317282699276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39fdfb4b3b18c7e9%3A0x6b10d7a1264c4897!2sTangail%20District!5e0!3m2!1sen!2sbd!4v1710000000000" 
                class="w-full h-72 sm:h-80 border-0" 
                allowfullscreen="" 
                loading="lazy" 
                referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
        </div>

        <div class="mb-4">
            <h3 class="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <i data-lucide="compass" class="w-4 h-4 text-amber-500"></i>
                <span>${isEn ? "District Boundaries (Four Directions)" : "চতুর্সীমা (চারদিকের সীমানা)"}</span>
            </h3>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800">
                    <span class="text-[11px] font-bold text-amber-600 dark:text-amber-400 block mb-0.5">⬆️ ${isEn ? "North" : "উত্তরে"}</span>
                    <strong class="text-slate-900 dark:text-white text-xs">${isEn ? "Jamalpur District" : "জামালপুর জেলা"}</strong>
                </div>
                <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800">
                    <span class="text-[11px] font-bold text-amber-600 dark:text-amber-400 block mb-0.5">⬇️ ${isEn ? "South" : "দক্ষিণে"}</span>
                    <strong class="text-slate-900 dark:text-white text-xs">${isEn ? "Dhaka & Manikganj" : "ঢাকা ও মানিকগঞ্জ"}</strong>
                </div>
                <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800">
                    <span class="text-[11px] font-bold text-amber-600 dark:text-amber-400 block mb-0.5">➡️ ${isEn ? "East" : "পূর্বে"}</span>
                    <strong class="text-slate-900 dark:text-white text-xs">${isEn ? "Mymensingh & Gazipur" : "ময়মনসিংহ ও গাজীপুর"}</strong>
                </div>
                <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800">
                    <span class="text-[11px] font-bold text-amber-600 dark:text-amber-400 block mb-0.5">⬅️ ${isEn ? "West" : "পশ্চিমে"}</span>
                    <strong class="text-slate-900 dark:text-white text-xs">${isEn ? "Jamuna River & Sirajganj" : "যমুনা নদী ও সিরাজগঞ্জ"}</strong>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6 text-xs">
            <div class="p-3 rounded-xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200/70 dark:border-blue-900/50">
                <span class="font-bold text-blue-900 dark:text-blue-300 flex items-center gap-1.5 mb-1">
                    <i data-lucide="waves" class="w-3.5 h-3.5 text-blue-500"></i> ${isEn ? "Major River Network" : "প্রধান নদীসমূহ"}
                </span>
                <p class="text-slate-600 dark:text-slate-300 leading-relaxed text-[11px]">
                    ${isEn ? "Jamuna, Dhaleshwari, Louhajang, Bangshi, Jhinai, Fatikjani, and Elengjani rivers." : "যমুনা, ধলেশ্বরী, লৌহজং, বংশী, ঝিনাই, ফটিকজানি ও এলেংজানি নদী।"}
                </p>
            </div>
            <div class="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/50">
                <span class="font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5 mb-1">
                    <i data-lucide="trees" class="w-3.5 h-3.5 text-emerald-500"></i> ${isEn ? "Sal Forests & National Park" : "শালবন ও পাহাড়ি বনাঞ্চল"}
                </span>
                <p class="text-slate-600 dark:text-slate-300 leading-relaxed text-[11px]">
                    ${isEn ? "Madhupur & Sakhipur Red Soil Tract, Madhupur National Park & Dokhla Forest (~275 sq km)." : "মধুপুর ও সখীপুরের লাল মাটির ঐতিহ্যবাহী গজারির বন ও মধুপুর জাতীয় উদ্যান (~২৭৫ বর্গ কিমি)।"}
                </p>
            </div>
        </div>

        <div class="flex flex-col sm:flex-row gap-2.5">
            <a href="https://www.google.com/maps/place/Tangail+District/@24.3853173,89.7046467,10z/" target="_blank" class="w-full sm:flex-1 py-3 sm:py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs rounded-xl text-center shadow-md transition flex items-center justify-center gap-1.5 min-h-[44px]">
                <i data-lucide="external-link" class="w-4 h-4"></i> ${isEn ? "Open in Full Google Maps" : "গুগল ম্যাপে বড় করে দেখুন"}
            </a>
            <button onclick="sendPresetPrompt('${isEn ? "Tell me about the geography and boundaries of Tangail" : "টাঙ্গাইল জেলার ভৌগোলিক অবস্থান ও নদীসমূহ সম্পর্কে বলো"}'); closeDetailModal(); scrollToBot();" class="w-full sm:w-auto px-5 py-3 sm:py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 min-h-[44px]">
                <i data-lucide="bot" class="w-4 h-4"></i> ${isEn ? "Ask AI Bot" : "বটকে প্রশ্ন করুন"}
            </button>
            <button onclick="closeDetailModal()" class="w-full sm:w-auto px-6 py-3 sm:py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl transition min-h-[44px]">
                ${isEn ? "Close" : "বন্ধ করুন"}
            </button>
        </div>
    `;

    document.getElementById("detail-modal").classList.remove("hidden");
    document.getElementById("chat-widget-btn")?.classList.add("hidden");
    lucide.createIcons();
}

// CARD 4: 4 GI PRODUCTS OVERVIEW MODAL
function openGIProductsOverviewModal() {
    const isEn = (currentLang === "en");
    const modalContent = document.getElementById("modal-content");
    if (!modalContent) return;

    modalContent.innerHTML = `
        <div class="mb-5">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950/80 text-purple-800 dark:text-purple-300 text-xs font-bold uppercase tracking-wider mb-2">
                <i data-lucide="award" class="w-3.5 h-3.5"></i>
                <span>${isEn ? "Recognized GI Heritage" : "স্বীকৃত ভৌগোলিক নির্দেশক পণ্য"}</span>
            </div>
            <h2 class="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                ${isEn ? "Tangail\'s 4 Recognized GI Products" : "টাঙ্গাইল জেলার ৪টি স্বীকৃত জিআই (GI) পণ্য"}
            </h2>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">
                ${isEn 
                    ? "Highest among all districts in Bangladesh: 4 internationally certified Geographical Indication products" 
                    : "টাঙ্গাইলের ৪টি অফিশিয়াল জিআই সনদপ্রাপ্ত ঐতিহ্যের অহংকার"}
            </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 max-h-[60vh] overflow-y-auto pr-1">
            ${TANGAIL_DATA.giAndHeritages.map((item, i) => {
                const title = isEn ? (item.enTitle || item.title) : item.title;
                const tag = isEn ? (item.enTag || item.tag) : item.tag;
                const desc = isEn ? (item.enShortDesc || item.shortDesc) : item.shortDesc;
                const place = isEn ? (item.enBestPlaces ? item.enBestPlaces[0] : item.bestPlaces[0]) : item.bestPlaces[0];

                return `
                    <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 hover:border-purple-500/60 hover:shadow-md transition flex flex-col justify-between group">
                        <div>
                            <div class="relative h-32 rounded-xl overflow-hidden mb-3 bg-slate-200 dark:bg-slate-700">
                                <img src="${item.image}" alt="${title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">
                                <span class="absolute top-2 left-2 px-2 py-0.5 text-[11px] font-bold rounded-md border backdrop-blur-md ${item.badgeColor}">
                                    ${tag}
                                </span>
                            </div>
                            <div class="flex items-start justify-between gap-1 mb-1">
                                <h3 class="font-bold text-base text-slate-900 dark:text-white">${title}</h3>
                                <span class="text-[11px] font-bold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/70 px-2 py-0.5 rounded-full shrink-0">
                                    GI #${i === 0 ? "54" : i === 1 ? "42" : i === 2 ? "41" : "64"}
                                </span>
                            </div>
                            <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3 line-clamp-2">
                                ${desc}
                            </p>
                        </div>
                        <div class="pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
                            <span class="text-[11px] text-slate-400 line-clamp-1 max-w-[50%]">${place}</span>
                            <button onclick="openHeritageModal('${item.id}')" class="px-3 py-1 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-medium text-xs flex items-center gap-1 transition shadow-sm">
                                <span>${isEn ? "View Story & Info" : "ইতিহাস ও বিস্তারিত"}</span>
                                <i data-lucide="arrow-right" class="w-3 h-3"></i>
                            </button>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>

        <div class="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <button onclick="sendPresetPrompt('${isEn ? "Tell me about Tangail\'s 4 GI certified products" : "টাঙ্গাইল জেলার ৪টি জিআই পণ্য সম্পর্কে বিস্তারিত বলো"}'); closeDetailModal(); scrollToBot();" class="w-full sm:flex-1 py-3 sm:py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-xs rounded-xl text-center shadow-md transition flex items-center justify-center gap-1.5 min-h-[44px]">
                <i data-lucide="bot" class="w-4 h-4"></i> ${isEn ? "Ask AI Bot About GI Products" : "বটকে জিআই পণ্য নিয়ে প্রশ্ন করুন"}
            </button>
            <button onclick="closeDetailModal()" class="w-full sm:w-auto px-6 py-3 sm:py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl transition min-h-[44px]">
                ${isEn ? "Close" : "বন্ধ করুন"}
            </button>
        </div>
    `;

    document.getElementById("detail-modal").classList.remove("hidden");
    document.getElementById("chat-widget-btn")?.classList.add("hidden");
    lucide.createIcons();
}

// UPAZILA DETAIL MODAL
function openUpazilaModal(id, showUnions = false) {
    const u = TANGAIL_DATA.upazilas.find(item => item.id === id);
    if (!u) return;
    const isEn = (currentLang === "en");
    const field = key => (isEn && u["en" + key[0].toUpperCase() + key.slice(1)]) || u[key];
    const place = encodeURIComponent(`${u.enName} Upazila, Tangail, Bangladesh`);
    const phone = u.enPolice.match(/[\d-]{8,}/)?.[0];
    const mapUrl = query => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    const inUpazila = item => item.enUpazila === u.enName || (item.enLocation || "").includes(u.enName);
    const listed = new Set(u.attractions.map(([, , target]) => target));
    const places = [
        ...u.attractions.map(([bnName, enName, target]) => ({
            name: isEn ? enName : bnName,
            click: TANGAIL_DATA.touristSpots.some(s => s.id === target) && `openTouristModal('${target}')`,
            map: TANGAIL_DATA.temples.find(t => t.id === target)?.mapQuery || target
        })),
        ...TANGAIL_DATA.touristSpots.filter(s => inUpazila(s) && !listed.has(s.id)).map(s => ({ name: isEn ? s.enName : s.name, click: `openTouristModal('${s.id}')` })),
        ...TANGAIL_DATA.temples.filter(t => inUpazila(t) && !listed.has(t.id)).map(t => ({ name: isEn ? t.enName : t.name, map: t.mapQuery }))
    ];
    const digits = n => isEn ? String(n) : String(n).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);
    const nameList = (title, names, kind) => `
        <h4 class="text-xs font-bold text-emerald-800 dark:text-emerald-300 mt-3 mb-2">${title}</h4>
        ${names.length ? `<ol class="grid grid-cols-2 sm:grid-cols-3 gap-2">${names.map(([bnName, enName], i) => `
            <li><a href="${mapUrl(`${enName} ${kind}, ${u.enName}, Tangail`)}" target="_blank" rel="noopener" class="glass-tile flex items-center gap-2 h-full min-h-[44px] px-2.5 py-1.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors">
                <span class="w-6 h-6 shrink-0 rounded-full bg-emerald-100 dark:bg-emerald-900/70 text-emerald-800 dark:text-emerald-200 text-xs flex items-center justify-center">${digits(i + 1)}</span>
                <span class="min-w-0 break-words">${isEn ? enName : bnName}</span></a></li>`).join("")}</ol>`
            : `<p class="text-sm text-slate-600 dark:text-slate-300">${isEn ? "This upazila has no municipality." : "এই উপজেলায় কোনো পৌরসভা নেই।"}</p>`}`;
    const chip = "inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-full glass-tile text-xs font-semibold text-slate-800 dark:text-slate-100 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors";
    const row = (icon, label, value) => `
        <div class="glass-tile p-3.5 rounded-2xl flex gap-3">
            <i data-lucide="${icon}" class="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"></i>
            <div><div class="text-xs text-slate-500 dark:text-slate-400">${label}</div><div class="text-sm font-semibold text-slate-900 dark:text-white">${value}</div></div>
        </div>`;

    document.getElementById("modal-content").innerHTML = `
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white pr-12">${isEn ? `${u.enName} Upazila` : `${u.name} উপজেলা`}</h2>
        <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2 mb-4">${field("desc")}</p>

        <div class="relative rounded-2xl overflow-hidden glass-tile h-64 sm:h-80 mb-4">
            <span class="absolute inset-0 flex items-center justify-center text-xs text-slate-500 dark:text-slate-400">${isEn ? "Loading map..." : "ম্যাপ আসছে..."}</span>
            <iframe title="${isEn ? `Map of ${u.enName}` : `${u.name} উপজেলার ম্যাপ`}" src="https://www.google.com/maps?q=${place}&z=11&hl=${isEn ? "en" : "bn"}&output=embed" class="relative w-full h-full border-0" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            ${row("ruler", isEn ? "Total area" : "মোট আয়তন", field("area"))}
            ${row("shield", isEn ? "Police station" : "থানা", phone ? `<a href="tel:${phone.replace(/-/g, "")}" class="hover:underline">${field("police")}</a>` : field("police"))}
            <div class="sm:col-span-2">${row("hospital", isEn ? "Health care" : "স্বাস্থ্যসেবা", field("hospital"))}</div>
        </div>

        <details id="upazila-unions" class="union-list glass-tile rounded-2xl mb-4" ${showUnions ? "open" : ""}>
            <summary class="flex items-center gap-3 p-3.5 min-h-[56px] cursor-pointer rounded-2xl">
                <i data-lucide="layers" class="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0"></i>
                <span class="flex-1 min-w-0">
                    <span class="block text-xs text-slate-500 dark:text-slate-400">${isEn ? "Unions and municipalities (tap to see the names)" : "ইউনিয়ন ও পৌরসভা (নাম দেখতে চাপুন)"}</span>
                    <span class="block text-sm font-semibold text-slate-900 dark:text-white">${field("unions")}</span>
                </span>
                <i data-lucide="chevron-down" class="union-arrow w-5 h-5 text-emerald-700 dark:text-emerald-300 shrink-0"></i>
            </summary>
            <div class="px-3.5 pb-4">
                ${nameList(isEn ? `Municipalities: ${u.municipalityNames.length}` : `পৌরসভা: ${digits(u.municipalityNames.length)}টি`, u.municipalityNames, "Municipality")}
                ${nameList(isEn ? `Unions: ${u.unionNames.length}` : `ইউনিয়ন: ${digits(u.unionNames.length)}টি`, u.unionNames, "Union")}
            </div>
        </details>

        <div class="glass-tile p-4 rounded-2xl mb-4">
            <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-3">${isEn ? "Highlights" : "প্রধান আকর্ষণ"}</h3>
            ${places.length ? `<div class="flex flex-wrap gap-2">${places.map(p => p.click
                ? `<button onclick="${p.click}" class="${chip}">${p.name}</button>`
                : `<a href="${mapUrl(p.map)}" target="_blank" rel="noopener" class="${chip}">${p.name}</a>`).join("")}</div>` : ""}
        </div>

        <a href="https://www.google.com/maps/search/?api=1&query=${place}" target="_blank" rel="noopener" class="w-full min-h-[48px] bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm rounded-xl shadow-md transition-colors flex items-center justify-center gap-2">
            <i data-lucide="navigation" class="w-4 h-4"></i> ${isEn ? "Open in Google Maps" : "গুগল ম্যাপে খুলুন"}
        </a>
    `;
    showDetailModal();
    if (showUnions) document.getElementById("upazila-unions").scrollIntoView({ block: "start" });
}

// TOURIST SPOT DETAIL MODAL
function openTouristModal(id) {
    if (id === 'dc-office-tangail') {
        openDCOfficeModal();
        return;
    }
    const s = TANGAIL_DATA.touristSpots.find(item => item.id === id);
    if (!s) return;
    if (s.isDCOffice) {
        openDCOfficeModal();
        return;
    }
    const isEn = (currentLang === "en");

    const modalContent = document.getElementById("modal-content");
    modalContent.innerHTML = `
        <div class="relative h-48 sm:h-60 rounded-2xl overflow-hidden mb-4 bg-slate-200 dark:bg-slate-800 shadow-inner">
            <img src="${s.image}" alt="${isEn ? (s.enName || s.name) : s.name}" class="w-full h-full object-cover" decoding="async" loading="lazy" onerror="this.onerror=null; this.src='images/mohera_palace.jpg';">
            <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
            <div class="absolute bottom-3 left-4 right-4 text-white">
                <span class="text-[11px] font-bold uppercase tracking-wider bg-emerald-600 px-2 py-0.5 rounded shadow-sm">${isEn ? (s.enCategory || s.category) : s.category}</span>
                <h2 class="text-xl sm:text-2xl font-bold mt-1 leading-tight">${isEn ? (s.enName || s.name) : s.name}</h2>
                <p class="text-xs text-slate-200 flex items-center gap-1 mt-0.5"><i data-lucide="map-pin" class="w-3.5 h-3.5 text-emerald-400"></i> ${isEn ? (s.enLocation || s.location) : s.location}</p>
            </div>
        </div>

        <div class="space-y-4 text-xs text-slate-700 dark:text-slate-300 mb-6">
            <div>
                <h4 class="font-bold text-slate-900 dark:text-white text-sm mb-1">${isEn ? "History & Overview:" : "ইতিহাস ও বিবরণ:"}</h4>
                <p class="leading-relaxed">${isEn ? (s.enDetails || s.details) : s.details}</p>
            </div>

            <div class="grid grid-cols-2 gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                <div>
                    <span class="text-slate-400 block text-[11px]">${isEn ? "Entry / Ticket Fee:" : "টিকিট / প্রবেশ মূল্য:"}</span>
                    <span class="font-bold text-slate-800 dark:text-white">${isEn ? (s.enEntryFee || s.entryFee) : s.entryFee}</span>
                </div>
                <div>
                    <span class="text-slate-400 block text-[11px]">${isEn ? "Visiting Hours:" : "পরিদর্শনের সময়:"}</span>
                    <span class="font-bold text-slate-800 dark:text-white">${isEn ? (s.enTime || s.time) : s.time}</span>
                </div>
            </div>

            <div class="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-100 dark:border-emerald-900">
                <h4 class="font-bold text-emerald-900 dark:text-emerald-200 text-xs mb-1 flex items-center gap-1">
                    <i data-lucide="compass" class="w-3.5 h-3.5"></i> ${isEn ? "How to Go:" : "কীভাবে যাবেন:"}
                </h4>
                <p class="leading-relaxed text-slate-700 dark:text-slate-300">${isEn ? (s.enHowToGo || s.howToGo) : s.howToGo}</p>
            </div>
        </div>

        <div class="flex flex-col sm:flex-row gap-2.5">
            <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.mapQuery)}" target="_blank" class="w-full sm:flex-1 py-3 sm:py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl text-center shadow-md transition flex items-center justify-center gap-1.5 min-h-[44px]">
                <i data-lucide="navigation" class="w-4 h-4"></i> ${isEn ? "View Route on Google Maps" : "গুগল ম্যাপে রুট দেখুন"}
            </a>
            <button onclick="closeDetailModal()" class="w-full sm:w-auto px-6 py-3 sm:py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl transition min-h-[44px]">
                ${isEn ? "Close" : "বন্ধ করুন"}
            </button>
        </div>
    `;

    showDetailModal();
}

// ==========================================
// DYNAMIC GI SWEET & CONFECTIONERY DIRECTORY
// ==========================================
window.currentGISweetState = {
    sweetId: 'porabari-chomchom',
    shopId: 'porabari-chomchom-origin',
    tab: 'shops' // 'shops' | 'history' | 'maps'
};

function openGISweetDynamicModal(sweetId, activeShopId, activeTab) {
    if (sweetId) window.currentGISweetState.sweetId = sweetId;
    if (activeShopId) {
        window.currentGISweetState.shopId = activeShopId;
    } else {
        window.currentGISweetState.shopId = (window.currentGISweetState.sweetId === 'jamurkir-sondesh') 
            ? 'jamurkir-sondesh-sweet' 
            : 'porabari-chomchom-origin';
    }
    if (activeTab) window.currentGISweetState.tab = activeTab;

    renderGISweetModalBody();

    document.getElementById("detail-modal")?.classList.remove("hidden");
    document.getElementById("chat-widget-btn")?.classList.add("hidden");
    lucide.createIcons();
}

window.switchGISweetShop = function(shopId) {
    window.currentGISweetState.shopId = shopId;
    window.currentGISweetState.tab = 'shops';
    renderGISweetModalBody();
    lucide.createIcons();
    
    // Smooth scroll to active shop details on mobile
    if (window.innerWidth < 1024) {
        const pane = document.getElementById("active-shop-panel");
        if (pane) pane.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
};

window.switchGISweetTab = function(tabName) {
    window.currentGISweetState.tab = tabName;
    renderGISweetModalBody();
    lucide.createIcons();
};

function renderGISweetModalBody() {
    const isEn = (currentLang === "en");
    const state = window.currentGISweetState;
    const isSondesh = (state.sweetId === "jamurkir-sondesh");
    const shops = TANGAIL_DATA.famousSweets || [];
    const activeShop = shops.find(s => s.id === state.shopId) || shops[0];

    const heroImg = isSondesh ? "images/jamurki_sondesh.jpg" : "images/porabari_chomchom.jpg";
    const heroTitle = isSondesh 
        ? (isEn ? "Jamurki Sondesh & Traditional Sweets Guide" : "মির্জাপুরের জামুর্কির সন্দেশ ও ঐতিহ্যবাহী মিষ্টান্ন")
        : (isEn ? "Porabari Chomchom & Traditional Confectioneries" : "পোড়াবাড়ির আসল চমচম ও ঐতিহ্যবাহী মিষ্টির প্রতিষ্ঠানসমূহ");
    const heroTag = isSondesh
        ? (isEn ? "GI Certified Delicacy • Mirzapur Heritage" : "স্বীকৃত জিআই পণ্য (GI Certified) • মির্জাপুরের শতবর্ষী গৌরব")
        : (isEn ? "GI Certified Delicacy • The King of Sweets" : "স্বীকৃত জিআই পণ্য (GI Certified) • মিষ্টির রাজা পোড়াবাড়ির চমচম");

    const modalContent = document.getElementById("modal-content");
    if (!modalContent) return;

    modalContent.innerHTML = `
        <!-- HERO BANNER -->
        <div class="relative h-48 sm:h-56 rounded-2xl overflow-hidden mb-4 bg-slate-900 shadow-md">
            <img src="${heroImg}" alt="${heroTitle}" class="w-full h-full object-cover opacity-90">
            <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/20"></div>
            <div class="absolute bottom-3 left-4 right-4 text-white">
                <span class="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider bg-amber-500 text-slate-950 px-2.5 py-0.5 rounded-full shadow-sm">
                    <i data-lucide="award" class="w-3 h-3"></i> ${heroTag}
                </span>
                <h2 class="text-xl sm:text-2xl font-black mt-1 leading-tight text-white drop-shadow">${heroTitle}</h2>
                <p class="text-xs text-amber-200/90 mt-0.5 line-clamp-1">
                    ${isEn 
                        ? "Dhaleshwari river water & pure cow-milk chhana — century-old culinary treasure of Tangail" 
                        : "ধলেশ্বরী নদীর মিষ্টি পানি ও খাঁটি গাভীর দুধের ছানার দুইশত বছরের ঐতিহ্য • ৭টি বিখ্যাত প্রতিষ্ঠান ও লাইভ ম্যাপ"}
                </p>
            </div>
        </div>

        <!-- DYNAMIC NAVIGATION TABS -->
        <div class="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-2xl mb-4 overflow-x-auto scrollbar-none border border-slate-200/80 dark:border-slate-700/80">
            <button onclick="window.switchGISweetTab('shops')" class="sweet-tab-pill flex-1 min-w-[130px] py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${state.tab === 'shops' ? 'active' : 'text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700'}">
                <i data-lucide="store" class="w-3.5 h-3.5"></i>
                <span>${isEn ? "Famous Shops & Live Maps" : "দোকানসমূহ ও লাইভ ম্যাপ"}</span>
            </button>
            <button onclick="window.switchGISweetTab('history')" class="sweet-tab-pill flex-1 min-w-[120px] py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${state.tab === 'history' ? 'active' : 'text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700'}">
                <i data-lucide="book-open" class="w-3.5 h-3.5"></i>
                <span>${isEn ? "GI Sweet History" : "জিআই মিষ্টির ইতিহাস"}</span>
            </button>
            <button onclick="window.switchGISweetTab('maps')" class="sweet-tab-pill flex-1 min-w-[120px] py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${state.tab === 'maps' ? 'active' : 'text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700'}">
                <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
                <span>${isEn ? "All Maps Directory" : "সকল ম্যাপ ডিরেক্টরি"}</span>
            </button>
        </div>

        <!-- TAB CONTENT CONTAINER -->
        <div class="mb-4">
            ${state.tab === 'shops' ? renderShopsTab(shops, activeShop, isEn) : ''}
            ${state.tab === 'history' ? renderHistoryTab(isSondesh, isEn) : ''}
            ${state.tab === 'maps' ? renderMapsDirectoryTab(shops, isEn) : ''}
        </div>

        <!-- MODAL FOOTER ACTIONS -->
        <div class="flex flex-col sm:flex-row gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button onclick="sendPresetPrompt('${isEn ? "Tell me where to find the best authentic Porabari Chomchom and Jamurki Sondesh in Tangail" : "টাঙ্গাইলে সবচেয়ে ভালো ও আসল পোড়াবাড়ির চমচম এবং জামুর্কির সন্দেশ কোথায় পাব?"}'); closeDetailModal(); scrollToBot();" class="w-full sm:flex-1 py-3 bg-gradient-to-r from-amber-500 to-emerald-600 hover:from-amber-600 hover:to-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2 min-h-[44px]">
                <i data-lucide="bot" class="w-4 h-4"></i>
                <span>${isEn ? "Ask AI Bot About Sweet Shops" : "বটকে মিষ্টির দোকান সম্পর্কে প্রশ্ন করুন"}</span>
            </button>
            <button onclick="closeDetailModal()" class="w-full sm:w-auto px-6 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl transition min-h-[44px]">
                ${isEn ? "Close" : "বন্ধ করুন"}
            </button>
        </div>
    `;
}

function renderShopsTab(shops, activeShop, isEn) {
    return `
        <!-- Dynamic Shop Selector Carousel / Horizontal List -->
        <div class="mb-4">
            <div class="flex items-center justify-between mb-2">
                <span class="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <i data-lucide="store" class="w-4 h-4 text-amber-500"></i>
                    ${isEn ? "Select Sweet Shop to View Details & Live Map:" : "যেকোনো দোকানে ক্লিক করে বিবরণ ও গুগল ম্যাপ দেখুন:"}
                </span>
                <span class="text-[11px] text-slate-400 font-medium">
                    ${shops.length} ${isEn ? "Establishments" : "টি প্রতিষ্ঠান"}
                </span>
            </div>

            <!-- Scrollable shop chips row -->
            <div class="flex gap-2 overflow-x-auto pb-2 scrollbar-none snap-x">
                ${shops.map(s => {
                    const isActive = (s.id === activeShop.id);
                    const sName = isEn ? (s.enName || s.name) : s.name;
                    const sLoc = isEn ? (s.enLocation || s.location) : s.location;
                    return `
                        <button onclick="window.switchGISweetShop('${s.id}')" class="sweet-shop-chip snap-start shrink-0 text-left p-2.5 rounded-xl border flex items-center gap-2.5 transition-all ${isActive ? 'active border-amber-500 bg-amber-50/90 dark:bg-amber-950/60 shadow-sm' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-amber-400 dark:hover:border-amber-600'}">
                            <img src="${s.image}" alt="${sName}" class="w-10 h-10 rounded-lg object-cover shadow-xs shrink-0">
                            <div class="pr-2">
                                <h4 class="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">${sName}</h4>
                                <span class="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 flex items-center gap-0.5">
                                    <i data-lucide="map-pin" class="w-2.5 h-2.5 text-amber-500 shrink-0"></i> ${sLoc}
                                </span>
                            </div>
                            ${isActive ? '<i data-lucide="check-circle" class="w-4 h-4 text-amber-600 shrink-0 ml-auto"></i>' : ''}
                        </button>
                    `;
                }).join('')}
            </div>
        </div>

        <!-- ACTIVE SHOP DYNAMIC INSPECTION PANEL -->
        <div id="active-shop-panel" class="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-amber-200/80 dark:border-amber-900/60 shadow-sm">
            <!-- Shop Header -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-200 dark:border-slate-700">
                <div>
                    <span class="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider bg-amber-500 text-white px-2 py-0.5 rounded-md mb-1 shadow-xs">
                        ${isEn ? (activeShop.enShopType || activeShop.shopType) : activeShop.shopType}
                    </span>
                    <h3 class="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                        ${isEn ? (activeShop.enName || activeShop.name) : activeShop.name}
                    </h3>
                    <p class="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1 mt-0.5">
                        <i data-lucide="map-pin" class="w-3.5 h-3.5 text-amber-500 shrink-0"></i>
                        <span>${isEn ? (activeShop.enLocation || activeShop.location) : activeShop.location}</span>
                    </p>
                </div>

                <div class="flex items-center gap-2">
                    ${activeShop.phone ? `
                        <a href="tel:${activeShop.phone}" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-sm">
                            <i data-lucide="phone-call" class="w-3.5 h-3.5"></i>
                            <span>${isEn ? "Call Shop" : "কল করুন"}</span>
                        </a>
                    ` : ''}
                    <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeShop.mapQuery)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-sm">
                        <i data-lucide="navigation" class="w-3.5 h-3.5"></i>
                        <span>${isEn ? "Live Route" : "গুগল ম্যাপে রুট"}</span>
                    </a>
                </div>
            </div>

            <!-- Two-Column Content: Left Details, Right Google Map -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <!-- LEFT COLUMN: History, Speciality, Items, Price -->
                <div class="space-y-3.5 text-xs text-slate-700 dark:text-slate-300">
                    <div>
                        <h4 class="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-1 flex items-center gap-1">
                            <i data-lucide="sparkles" class="w-3.5 h-3.5 text-amber-500"></i>
                            ${isEn ? "Heritage & Speciality:" : "ঐতিহ্য ও বিশেষত্ব:"}
                        </h4>
                        <p class="leading-relaxed bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700/80">
                            ${isEn ? (activeShop.enSpeciality || activeShop.speciality) : activeShop.speciality}
                        </p>
                    </div>

                    <div>
                        <h4 class="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-1 flex items-center gap-1">
                            <i data-lucide="book-open" class="w-3.5 h-3.5 text-amber-500"></i>
                            ${isEn ? "Brief History:" : "ইতিহাসের সংক্ষিপ্ত বিবরণ:"}
                        </h4>
                        <p class="leading-relaxed bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700/80">
                            ${isEn ? (activeShop.enHistory || activeShop.history) : activeShop.history}
                        </p>
                    </div>

                    <!-- Famous Items -->
                    <div>
                        <h4 class="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-1.5">
                            ${isEn ? "Signature Famous Items:" : "বিখ্যাত স্পেশাল মিষ্টিসমূহ:"}
                        </h4>
                        <div class="flex flex-wrap gap-1.5">
                            ${(isEn ? (activeShop.enFamousItems || activeShop.famousItems) : activeShop.famousItems).map(item => `
                                <span class="bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 px-2.5 py-1 rounded-lg border border-amber-300 dark:border-amber-800 text-[11px] font-semibold flex items-center gap-1">
                                    🍬 ${item}
                                </span>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Price & Best Places -->
                    <div class="grid grid-cols-2 gap-2 pt-1">
                        <div class="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                            <span class="text-[11px] text-slate-400 block">${isEn ? "Price Range:" : "মূল্য পরিসর:"}</span>
                            <span class="font-extrabold text-amber-700 dark:text-amber-400 text-xs mt-0.5 block">
                                ${isEn ? (activeShop.enPriceRange || activeShop.priceRange) : activeShop.priceRange}
                            </span>
                        </div>
                        <div class="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                            <span class="text-[11px] text-slate-400 block">${isEn ? "Where to Buy:" : "প্রাপ্তিস্থান:"}</span>
                            <span class="font-bold text-slate-800 dark:text-slate-200 text-xs mt-0.5 block line-clamp-1">
                                ${isEn ? (activeShop.enBestPlaces || activeShop.bestPlaces) : activeShop.bestPlaces}
                            </span>
                        </div>
                    </div>
                </div>

                <!-- RIGHT COLUMN: GOOGLE MAPS EMBED & LIVE ROUTE -->
                <div class="flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between mb-1.5">
                            <span class="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1">
                                <i data-lucide="compass" class="w-3.5 h-3.5 text-amber-500"></i>
                                ${isEn ? "Live Google Maps Location:" : "গুগল ম্যাপে সরাসরি লোকেশন:"}
                            </span>
                            <span class="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/70 px-2 py-0.5 rounded-full">
                                ● GPS Active
                            </span>
                        </div>

                        <!-- Google Maps Live Iframe -->
                        <div class="relative w-full h-52 sm:h-60 rounded-2xl overflow-hidden border border-amber-300 dark:border-amber-800/80 shadow-inner bg-slate-200 dark:bg-slate-800">
                            <iframe 
                                class="w-full h-full border-0" 
                                loading="lazy" 
                                allowfullscreen 
                                referrerpolicy="no-referrer-when-downgrade" 
                                src="https://maps.google.com/maps?q=${encodeURIComponent(activeShop.mapQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed">
                            </iframe>
                        </div>

                        <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-2 flex items-center gap-1 leading-tight">
                            <i data-lucide="info" class="w-3.5 h-3.5 text-amber-500 shrink-0"></i>
                            <span>${isEn 
                                ? "Zoom and pan the map above or tap the button below for turn-by-turn navigation." 
                                : "উপরের ম্যাপে জুম ও ড্র্যাগ করতে পারেন অথবা নিচের বাটনে ক্লিক করে সরাসরি গুগল ম্যাপে রুট দেখুন।"}</span>
                        </p>
                    </div>

                    <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeShop.mapQuery)}" target="_blank" rel="noopener noreferrer" class="mt-3 w-full py-3 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-600 text-white font-black text-xs sm:text-sm rounded-xl text-center shadow-lg hover:shadow-xl transition flex items-center justify-center gap-2">
                        <i data-lucide="navigation" class="w-4 h-4 animate-bounce"></i>
                        <span>${isEn ? "Open in Google Maps App (Turn-by-turn Route) ↗" : "গুগল ম্যাপে সরাসরি রুট ও লোকেশন দেখুন (GPS) ↗"}</span>
                    </a>
                </div>
            </div>
        </div>
    `;
}

function renderHistoryTab(isSondesh, isEn) {
    if (isSondesh) {
        return `
            <div class="space-y-4 text-xs text-slate-700 dark:text-slate-300">
                <div class="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900">
                    <h3 class="text-base font-bold text-amber-900 dark:text-amber-200 mb-2">
                        ${isEn ? "The Heritage of Jamurki Sondesh" : "মির্জাপুরের জামুর্কির শতবর্ষী সন্দেশের ইতিহাস"}
                    </h3>
                    <p class="leading-relaxed mb-3">
                        ${isEn 
                            ? "Jamurki Sondesh originated during the British colonial period over 150 years ago in Jamurki Bazar, Mirzapur Upazila, Tangail. Pioneered by the skilled Modak artisan families, this sweet is prepared using fresh chhana of pure cow milk and refined sugar without any artificial chemicals."
                            : "টাঙ্গাইল জেলার মির্জাপুর উপজেলার জামুর্কি বাজারে প্রায় দেড় শতাব্দী আগে ব্রিটিশ শাসনামলে মোদক পরিবারের হাত ধরে জামুর্কির সন্দেশের উৎপত্তি। খাঁটি গাভীর দুধের ছানা এবং চিনির নিখুঁত পাকে কোনো কৃত্রিম রাসায়নিক ছাড়াই প্রস্তুত করা হয় এই ঐতিহ্যবাহী মিষ্টি।"}
                    </p>
                    <p class="leading-relaxed">
                        ${isEn 
                            ? "It received the prestigious Geographical Indication (GI) certification from the Government of Bangladesh, making it one of Tangail's four recognized GI products."
                            : "বাংলাদেশ সরকার কর্তৃক এটি ভৌগোলিক নির্দেশক (GI) সনদপ্রাপ্ত টাঙ্গাইল জেলার অন্যতম প্রধান গৌরব। মুখে দিলেই মিলিয়ে যাওয়া এর নরম দানাদার গঠন ও এলাচের সুবাস একে অনন্য করেছে।"}
                    </p>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div class="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                        <h4 class="font-bold text-slate-900 dark:text-white mb-1">🔍 ${isEn ? "Authentic Characteristics" : "আসল সন্দেশ চেনার উপায়"}</h4>
                        <p class="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                            ${isEn ? "Light off-white or yellowish color, crumbly texture, natural cardamom aroma, and instantly melts in the mouth without gummy hardness." : "হালকা ঘিয়ে বা সাদাটে রঙ, নরম দানাদার গঠন, খাঁটি এলাচের সুবাস এবং মুখে দিলে কোনো আঠালো ভাব ছাড়াই মিলিয়ে যায়।"}
                        </p>
                    </div>
                    <div class="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                        <h4 class="font-bold text-slate-900 dark:text-white mb-1">📍 ${isEn ? "Where to Find Authentic Sondesh" : "আসল সন্দেশ প্রাপ্তিস্থান"}</h4>
                        <p class="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                            ${isEn ? "Jamurki Bazar Modak Sweet Lane in Mirzapur, along the Dhaka-Tangail Highway near Jamurki Bridge." : "ঢাকা-টাঙ্গাইল মহাসড়ক সংলগ্ন মির্জাপুরের জামুর্কি বাজার মোদক মিষ্টি পট্টি।"}
                        </p>
                    </div>
                </div>

                <button onclick="window.switchGISweetTab('shops')" class="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow transition flex items-center justify-center gap-1.5">
                    <i data-lucide="store" class="w-3.5 h-3.5"></i>
                    <span>${isEn ? "View Jamurki Sweet Shops & Map →" : "জামুর্কির মিষ্টির দোকান ও গুগল ম্যাপ দেখুন →"}</span>
                </button>
            </div>
        `;
    }

    return `
        <div class="space-y-4 text-xs text-slate-700 dark:text-slate-300">
            <div class="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900">
                <h3 class="text-base font-bold text-amber-900 dark:text-amber-200 mb-2">
                    ${isEn ? "Two Centuries of Porabari Chomchom Heritage" : "পোড়াবাড়ির চমচমের দুই শতাব্দীর ইতিহাস ও কিংবদন্তি"}
                </h3>
                <p class="leading-relaxed mb-3">
                    ${isEn 
                        ? "The story of Porabari Chomchom began in the early 19th century when sweetmaker Dasharath Gour migrated from Assam and settled in Porabari, near the Dhaleshwari River in Tangail. Blessed with the naturally sweet and mineral-rich waters of the river and bountiful fresh cow milk, he crafted the first legendary Chomchom."
                        : "অষ্টাদশ শতকের গোড়ার দিকে রাজা রামপালের আমলে আসাম থেকে আগত কারিগর দশরথ গৌড় টাঙ্গাইলের ধলেশ্বরী নদীর তীরবর্তী পোড়াবাড়িতে প্রথম এই চমচম তৈরি করেন। ধলেশ্বরী নদীর মিষ্টি পানি ও খাঁটি গাভীর দুধের তৈরি নিখুঁত ছানার মিশ্রণে তৈরি হয় মিষ্টির জগতের অবিসংবাদিত রাজা — 'পোড়াবাড়ির চমচম'।"
                    }
                </p>
                <p class="leading-relaxed mb-3">
                    ${isEn 
                        ? "Later, Ramdayal Gour, Dasharath's successors, and master artisans of Panchani Bazar refined the craft — caramelizing pure mawa crust over an intensely juicy, melt-in-mouth syrup-soaked core. Celebrated across the Indian subcontinent and officially certified as a Geographical Indication (GI) product by the Government of Bangladesh."
                        : "পরবর্তীতে রামদয়াল গৌড় ও অন্যান্য দক্ষ কারিগরদের হাত ধরে পোড়াবাড়ি ও পাঁচআনি বাজারে এই মিষ্টির খ্যাতি সমগ্র উপমহাদেশে ছড়িয়ে পড়ে। ঘন পোড়া মাওয়া ও চিনির প্রলেপে হালকা বাদামী রঙের এই চমচম মুখে দিলে ক্ষণিকের মধ্যে অমৃতের মতো মিলিয়ে যায়। বাংলাদেশ সরকার একে মর্যাদাপূর্ণ জিআই পণ্য হিসেবে স্বীকৃতি দিয়েছে।"
                    }
                </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div class="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <h4 class="font-bold text-slate-900 dark:text-white mb-1">🔍 ${isEn ? "How to Identify Real Chomchom" : "আসল পোড়াবাড়ির চমচম চেনার উপায়"}</h4>
                    <p class="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                        ${isEn 
                            ? "Natural golden-brown crust with roasted mawa dusting, intensely juicy center, delicate cardamom aroma, and never hard or rubbery." 
                            : "বাইরে হালকা পোড়া বাদামী লালচে মাওয়ার প্রলেপ, ভেতরের অংশ নরম রসে টইটম্বুর, মুখে দিলে মিহি দানার মতো মিলিয়ে যায় এবং কোনো শক্ত আবরণ বা কৃত্রিম ফ্লেভার থাকে না।"}
                    </p>
                </div>
                <div class="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <h4 class="font-bold text-slate-900 dark:text-white mb-1">🏆 ${isEn ? "Why Dhaleshwari Water Matters" : "ধলেশ্বরী নদীর পানির গোপন রহস্য"}</h4>
                    <p class="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                        ${isEn 
                            ? "Legends say the natural mineral balance of the Dhaleshwari river water gives Porabari Chomchom a unique softness that cannot be replicated anywhere else in the world." 
                            : "প্রচলিত আছে ধলেশ্বরী নদীর মিষ্টি পানি ও আবহাওয়ার অনন্য প্রাকৃতিক রাসায়নিক গঠনের কারণে বিশ্বের আর কোথাও পোড়াবাড়ির চমচমের সেই অতুলনীয় স্বাদ ও কোমলতা তৈরি করা সম্ভব হয় না।"}
                    </p>
                </div>
            </div>

            <button onclick="window.switchGISweetTab('shops')" class="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow transition flex items-center justify-center gap-1.5">
                <i data-lucide="store" class="w-3.5 h-3.5"></i>
                <span>${isEn ? "Explore 7 Famous Sweet Shops & Maps →" : "৭টি বিখ্যাত মিষ্টির দোকান ও লাইভ ম্যাপ দেখুন →"}</span>
            </button>
        </div>
    `;
}

function renderMapsDirectoryTab(shops, isEn) {
    return `
        <div class="space-y-3">
            <div class="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-200 dark:border-amber-900 text-xs text-amber-900 dark:text-amber-200">
                <p class="font-bold flex items-center gap-1.5">
                    <i data-lucide="map" class="w-4 h-4 text-amber-600"></i>
                    ${isEn ? "Tangail Sweet Route & Commuter Guide:" : "টাঙ্গাইল মিষ্টি রুট ও দর্শনার্থীদের যাতায়াত নির্দেশিকা:"}
                </p>
                <p class="text-[11px] text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    ${isEn 
                        ? "From Tangail New Bus Terminal, take a local rickshaw or auto to Panchani Bazar (10-15 mins, 20-30 BDT) for century-old sweet shops. For Porabari Ghat origin, travel 6 km southwest via Santosh." 
                        : "টাঙ্গাইল নতুন বাসস্ট্যান্ড থেকে অটোরিকশা বা রিকশায় পাঁচআনি বাজার যেতে ১০-১৫ মিনিট লাগে (ভাড়া ২০-৩০ টাকা)। সেখানে শ্রী শ্রী জয়কালী, গোপাল ও ফণী মিষ্টান্ন ভান্ডার অবস্থিত। পোড়াবাড়ির মূল ঘাটে যেতে সন্তোষ হয়ে ৬ কিমি পশ্চিমে যেতে হয়।"}
                </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                ${shops.map(s => {
                    const sName = isEn ? (s.enName || s.name) : s.name;
                    const sLoc = isEn ? (s.enLocation || s.location) : s.location;
                    const sType = isEn ? (s.enShopType || s.shopType) : s.shopType;
                    return `
                        <div class="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col justify-between hover:border-amber-400 transition shadow-xs">
                            <div>
                                <div class="flex items-start justify-between gap-1 mb-1">
                                    <h4 class="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">${sName}</h4>
                                    <span class="text-[11px] font-bold text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-950 px-1.5 py-0.5 rounded shrink-0">${sType}</span>
                                </div>
                                <p class="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-2.5 line-clamp-1">
                                    <i data-lucide="map-pin" class="w-3 h-3 text-amber-500 shrink-0"></i> ${sLoc}
                                </p>
                            </div>
                            <div class="flex items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-700/60">
                                <button onclick="window.switchGISweetShop('${s.id}')" class="flex-1 py-1.5 bg-slate-100 dark:bg-slate-700 hover:bg-amber-500 hover:text-white text-slate-700 dark:text-slate-200 text-[11px] font-bold rounded-lg transition text-center">
                                    ${isEn ? "View Details" : "বিস্তারিত দেখুন"}
                                </button>
                                <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.mapQuery)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-bold rounded-lg transition flex items-center gap-1 shrink-0">
                                    <i data-lucide="navigation" class="w-3 h-3"></i>
                                    <span>${isEn ? "Maps" : "গুগল ম্যাপ"}</span>
                                </a>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

// HERITAGE DETAIL MODAL (For Saree, Pineapple, and Routing to Sweet Hub)
function openHeritageModal(id) {
    if (id === "porabari-chomchom") {
        openGISweetDynamicModal("porabari-chomchom", "porabari-chomchom-origin", "shops");
        return;
    }
    if (id === "jamurkir-sondesh") {
        openGISweetDynamicModal("jamurkir-sondesh", "jamurkir-sondesh-sweet", "shops");
        return;
    }

    const item = TANGAIL_DATA.giAndHeritages.find(h => h.id === id);
    if (!item) return;
    const isEn = (currentLang === "en");

    const modalContent = document.getElementById("modal-content");
    modalContent.innerHTML = `
        <div class="relative h-56 rounded-2xl overflow-hidden mb-4 bg-slate-200">
            <img src="${item.image}" alt="${isEn ? (item.enTitle || item.title) : item.title}" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div class="absolute bottom-3 left-4 right-4 text-white">
                <span class="text-[11px] font-bold uppercase tracking-wider bg-amber-500 px-2 py-0.5 rounded">${isEn ? (item.enTag || item.tag) : item.tag}</span>
                <h2 class="text-2xl font-bold mt-1">${isEn ? (item.enTitle || item.title) : item.title}</h2>
            </div>
        </div>

        <div class="space-y-4 text-xs text-slate-700 dark:text-slate-300 mb-6">
            <div>
                <h4 class="font-bold text-slate-900 dark:text-white text-sm mb-1">${isEn ? "Heritage History & Significance:" : "ঐতিহ্যের ইতিহাস ও তাৎপর্য:"}</h4>
                <p class="leading-relaxed text-sm">${isEn ? (item.enFullDesc || item.fullDesc) : item.fullDesc}</p>
            </div>

            <div class="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-200 dark:border-amber-900">
                <h4 class="font-bold text-amber-900 dark:text-amber-200 text-xs mb-1.5">${isEn ? "Main Locations & Markets:" : "প্রধান প্রাপ্তিস্থান ও হাট:"}</h4>
                <div class="flex flex-wrap gap-1.5">
                    ${(isEn ? (item.enBestPlaces || item.bestPlaces) : item.bestPlaces).map(p => `<span class="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 px-2.5 py-1 rounded-lg border border-amber-200 dark:border-amber-800 font-medium">${p}</span>`).join('')}
                </div>
            </div>
        </div>

        <div class="flex flex-col sm:flex-row gap-2.5">
            <button onclick="sendPresetPrompt('${isEn ? "Tell me more about " + (item.enTitle || item.title) : item.title + " সম্পর্কে বিস্তারিত জানতে চাই"}'); closeDetailModal(); scrollToBot();" class="w-full sm:flex-1 py-3 sm:py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl text-center shadow-md transition flex items-center justify-center gap-1.5 min-h-[44px]">
                <i data-lucide="bot" class="w-4 h-4"></i> ${isEn ? "Ask AI Bot About This" : "বটকে এই বিষয়ে প্রশ্ন করুন"}
            </button>
            <button onclick="closeDetailModal()" class="w-full sm:w-auto px-6 py-3 sm:py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl transition min-h-[44px]">
                ${isEn ? "Close" : "বন্ধ করুন"}
            </button>
        </div>
    `;

    document.getElementById("detail-modal").classList.remove("hidden");
    document.getElementById("chat-widget-btn")?.classList.add("hidden");
    lucide.createIcons();
}

// SWEET SHOP DETAIL MODAL (Directly routes into Dynamic GISweet modal)
function openSweetModal(id) {
    const isSondesh = (id === "jamurkir-sondesh-sweet");
    openGISweetDynamicModal(isSondesh ? "jamurkir-sondesh" : "porabari-chomchom", id, "shops");
}

// ==========================================
// DISTRICT ADMINISTRATION (DC OFFICE) EXCEL DIRECTORY
// ==========================================
let currentAdminCategory = 'all';

function renderAdministration(filterCategory = 'all', searchQuery = '') {
    const tableBody = document.getElementById("admin-table-body");
    const countEl = document.getElementById("admin-row-count");
    if (!tableBody || !TANGAIL_DATA.districtAdministration) return;

    const isEn = (currentLang === "en");
    currentAdminCategory = filterCategory;

    let branches = TANGAIL_DATA.districtAdministration.branches;

    // Filter by sheet category
    if (filterCategory !== 'all') {
        branches = branches.filter(b => b.category.includes(filterCategory) || b.enCategory.toLowerCase().includes(filterCategory.toLowerCase()));
    }

    // Filter by search query
    if (searchQuery.trim().length > 0) {
        const q = searchQuery.toLowerCase().trim();
        branches = branches.filter(b => 
            b.branch.toLowerCase().includes(q) ||
            b.enBranch.toLowerCase().includes(q) ||
            b.officer.toLowerCase().includes(q) ||
            b.enOfficer.toLowerCase().includes(q) ||
            b.room.toLowerCase().includes(q) ||
            b.enRoom.toLowerCase().includes(q) ||
            b.staff.toLowerCase().includes(q) ||
            b.enStaff.toLowerCase().includes(q) ||
            b.services.toLowerCase().includes(q) ||
            b.enServices.toLowerCase().includes(q) ||
            b.designation.toLowerCase().includes(q) ||
            b.enDesignation.toLowerCase().includes(q) ||
            b.phone.includes(q) ||
            (b.mobile && b.mobile.includes(q))
        );
    }

    if (countEl) {
        countEl.innerText = isEn ? `${branches.length} Branches Displayed` : `${branches.length}টি শাখা প্রদর্শিত হচ্ছে`;
    }

    // Phones and tablets show cards: the full list starts shortened, a search or category shows every match
    const shorten = !showEveryBranch && filterCategory === "all" && !searchQuery.trim();
    tableBody.classList.toggle("is-short", shorten);
    document.getElementById("admin-more").classList.toggle("hidden", !shorten);

    if (branches.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="py-8 text-center text-slate-400 font-medium">
                    ${isEn ? "No branch or officer matching your search." : "আপনার অনুসন্ধানের সাথে মিল রেখে কোনো শাখা বা কর্মকর্তা পাওয়া যায়নি।"}
                </td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = branches.map((b, index) => {
        const room = isEn ? b.enRoom : b.room;
        const branchName = isEn ? b.enBranch : b.branch;
        const category = isEn ? b.enCategory : b.category;
        const officer = isEn ? b.enOfficer : b.officer;
        const designation = isEn ? b.enDesignation : b.designation;
        const staff = isEn ? b.enStaff : b.staff;
        const services = isEn ? b.enServices : b.services;
        const btnView = isEn ? "Full Profile" : "শাখার বিবরণ";

        return `
            <tr onclick="openAdminModal('${b.id}')" class="hover:bg-emerald-50/70 dark:hover:bg-slate-800/80 transition cursor-pointer group border-b border-slate-100 dark:border-slate-800/60">
                <td class="py-3.5 px-3.5 text-center font-mono text-xs text-slate-400 border-r border-slate-100 dark:border-slate-800">${index + 1}</td>
                
                <td class="py-3.5 px-3.5 font-mono text-xs border-r border-slate-100 dark:border-slate-800 whitespace-nowrap">
                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800 text-[11px] shadow-sm">
                        <i data-lucide="door-open" class="w-3 h-3 text-emerald-600 shrink-0"></i>
                        <span>${room}</span>
                    </span>
                </td>

                <td class="py-3.5 px-3.5 border-r border-slate-100 dark:border-slate-800 max-w-xs">
                    <strong class="text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition font-semibold text-xs sm:text-sm block">
                        ${branchName}
                    </strong>
                    <span class="text-[11px] text-slate-400 block mt-0.5">${category}</span>
                </td>

                <td class="py-3.5 px-3.5 border-r border-slate-100 dark:border-slate-800 max-w-xs">
                    <span class="font-bold text-xs text-slate-800 dark:text-slate-200 block">${officer}</span>
                    <span class="text-[11px] text-emerald-700 dark:text-emerald-400 block mt-0.5">${designation}</span>
                </td>

                <td class="py-3.5 px-3.5 border-r border-slate-100 dark:border-slate-800 whitespace-nowrap">
                    <div class="flex flex-col gap-1 text-xs">
                        <a href="tel:${b.phone}" onclick="event.stopPropagation()" class="font-mono text-slate-700 dark:text-slate-300 hover:text-emerald-600 flex items-center gap-1 transition">
                            <i data-lucide="phone" class="w-3 h-3 text-emerald-600"></i> ${b.phone}
                        </a>
                        ${b.mobile ? `
                            <a href="tel:${b.mobile}" onclick="event.stopPropagation()" class="font-mono text-slate-500 dark:text-slate-400 hover:text-emerald-600 flex items-center gap-1 transition text-[11px]">
                                <i data-lucide="smartphone" class="w-3 h-3 text-teal-500"></i> ${b.mobile}
                            </a>
                        ` : ''}
                    </div>
                </td>

                <td class="py-3.5 px-3.5 border-r border-slate-100 dark:border-slate-800 max-w-sm">
                    <p class="text-xs text-slate-600 dark:text-slate-300 line-clamp-1 mb-1">
                        <strong class="text-[11px] text-slate-400 uppercase tracking-wider">${isEn ? "Staff:" : "কর্মচারী:"}</strong> ${staff}
                    </p>
                    <p class="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                        <strong class="text-[11px] text-slate-400 uppercase tracking-wider">${isEn ? "Services:" : "সেবা:"}</strong> ${services}
                    </p>
                </td>

                <td class="py-3.5 px-3.5 text-center">
                    <button onclick="event.stopPropagation(); openAdminModal('${b.id}')" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs transition shadow-sm flex items-center justify-center gap-1 mx-auto whitespace-nowrap">
                        <span>${btnView}</span>
                        <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');

    lucide.createIcons();
}

let showEveryBranch = false;
function showAllBranches() {
    showEveryBranch = true;
    renderAdministration(currentAdminCategory, document.getElementById("admin-search-input")?.value || "");
}

function filterAdminCategory(category) {
    document.querySelectorAll(".admin-tab-btn").forEach(btn => {
        btn.classList.remove("bg-emerald-600", "text-white");
        btn.classList.add("bg-white", "dark:bg-slate-800", "text-slate-700", "dark:text-slate-300");
    });
    if (window.event && window.event.currentTarget) {
        window.event.currentTarget.classList.remove("bg-white", "dark:bg-slate-800", "text-slate-700", "dark:text-slate-300");
        window.event.currentTarget.classList.add("bg-emerald-600", "text-white");
    }
    const searchVal = document.getElementById("admin-search-input")?.value || '';
    renderAdministration(category, searchVal);
}

document.getElementById("admin-search-input")?.addEventListener("input", (e) => {
    renderAdministration(currentAdminCategory, e.target.value);
});

function exportOrPrintAdminDirectory() {
    window.print();
}

function openAdminModal(branchId) {
    const branches = TANGAIL_DATA.districtAdministration?.branches;
    if (!branches) return;
    const b = branches.find(item => item.id === branchId);
    if (!b) return;

    const isEn = (currentLang === "en");
    const modalContent = document.getElementById("modal-content");
    if (!modalContent) return;

    modalContent.innerHTML = `
        <div class="mb-5">
            <div class="flex items-center gap-2 mb-2">
                <span class="px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold text-xs border border-emerald-300 dark:border-emerald-800 font-mono">
                    ${isEn ? b.enRoom : b.room}
                </span>
                <span class="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md font-medium">
                    ${isEn ? b.enCategory : b.category}
                </span>
            </div>
            <h2 class="text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                ${isEn ? b.enBranch : b.branch}
            </h2>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">
                ${isEn ? "District Administration Tangail • Office of the Deputy Commissioner" : "জেলা প্রশাসকের কার্যালয়, টাঙ্গাইল • জেলা প্রশাসন বাতায়ন"}
            </p>
        </div>

        <!-- Designated Officer Card -->
        <div class="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800 mb-4">
            <div class="flex items-start justify-between gap-2 mb-2">
                <div>
                    <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 block mb-0.5">
                        ${isEn ? "Designated Official in Charge" : "শাখার দায়িত্বপ্রাপ্ত কর্মকর্তা"}
                    </span>
                    <h3 class="font-bold text-base text-slate-900 dark:text-white">${isEn ? b.enOfficer : b.officer}</h3>
                    <p class="text-xs text-emerald-800 dark:text-emerald-300 font-medium">${isEn ? b.enDesignation : b.designation}</p>
                </div>
                <div class="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
                    <i data-lucide="user-check" class="w-5 h-5"></i>
                </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 pt-3 border-t border-emerald-200/60 dark:border-emerald-800/60 text-xs">
                <div class="flex items-center gap-2">
                    <i data-lucide="phone" class="w-3.5 h-3.5 text-emerald-600"></i>
                    <span class="text-slate-500 dark:text-slate-400">${isEn ? "Phone:" : "ফোন:"}</span>
                    <a href="tel:${b.phone}" class="font-mono font-bold text-slate-800 dark:text-white hover:text-emerald-600">${b.phone}</a>
                </div>
                ${b.mobile ? `
                    <div class="flex items-center gap-2">
                        <i data-lucide="smartphone" class="w-3.5 h-3.5 text-teal-600"></i>
                        <span class="text-slate-500 dark:text-slate-400">${isEn ? "Mobile:" : "মোবাইল:"}</span>
                        <a href="tel:${b.mobile}" class="font-mono font-bold text-slate-800 dark:text-white hover:text-teal-600">${b.mobile}</a>
                    </div>
                ` : ''}
                <div class="flex items-center gap-2 sm:col-span-2">
                    <i data-lucide="mail" class="w-3.5 h-3.5 text-blue-600"></i>
                    <span class="text-slate-500 dark:text-slate-400">${isEn ? "Official Email:" : "ইমেইল:"}</span>
                    <a href="mailto:${b.email}" class="font-mono text-emerald-600 hover:underline">${b.email}</a>
                </div>
            </div>
        </div>

        <!-- Staff and Employees -->
        <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 mb-4 text-xs">
            <h4 class="font-bold text-slate-900 dark:text-white text-xs mb-1.5 flex items-center gap-1.5">
                <i data-lucide="users" class="w-4 h-4 text-teal-500"></i>
                <span>${isEn ? "Branch Employees & Staff Positions:" : "শাখার কর্মচারীবৃন্দ ও পদবিসমূহ:"}</span>
            </h4>
            <p class="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                ${isEn ? b.enStaff : b.staff}
            </p>
        </div>

        <!-- Services -->
        <div class="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/50 mb-6 text-xs">
            <h4 class="font-bold text-amber-900 dark:text-amber-200 text-xs mb-1.5 flex items-center gap-1.5">
                <i data-lucide="check-circle-2" class="w-4 h-4 text-amber-600"></i>
                <span>${isEn ? "Citizen Services & Responsibilities:" : "প্রদত্ত নাগরিক সেবাসমূহ ও কাজের পরিধি:"}</span>
            </h4>
            <p class="text-slate-700 dark:text-slate-300 leading-relaxed">
                ${isEn ? b.enServices : b.services}
            </p>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-2.5">
            <a href="tel:${b.mobile || b.phone}" class="w-full sm:flex-1 py-3 sm:py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl text-center shadow-md transition flex items-center justify-center gap-1.5 min-h-[44px]">
                <i data-lucide="phone-call" class="w-4 h-4"></i> ${isEn ? "Call DC Office" : "ডিসি অফিসে কল করুন"}
            </a>
            <a href="mailto:${b.email}" class="w-full sm:w-auto px-5 py-3 sm:py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl text-center shadow-md transition flex items-center justify-center gap-1.5 min-h-[44px]">
                <i data-lucide="mail" class="w-4 h-4"></i> ${isEn ? "Send Email" : "ইমেইল পাঠান"}
            </a>
            <button onclick="closeDetailModal()" class="w-full sm:w-auto px-6 py-3 sm:py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl transition min-h-[44px]">
                ${isEn ? "Close" : "বন্ধ করুন"}
            </button>
        </div>
    `;

    document.getElementById("detail-modal")?.classList.remove("hidden");
    document.getElementById("chat-widget-btn")?.classList.add("hidden");
    lucide.createIcons();
}

// ==========================================
// FULL DC OFFICE DIRECTORY MODAL ("ডিসি অফিসের ভিতরের সব তথ্য")
// ==========================================
window.currentDCOfficeModalCategory = 'all';

window.openDCOfficeModal = function() {
    const admin = TANGAIL_DATA.districtAdministration;
    if (!admin) return;
    const isEn = (currentLang === "en");

    const modalBox = document.getElementById("detail-modal-box");
    if (modalBox) {
        modalBox.classList.remove("max-w-2xl");
        modalBox.classList.add("max-w-4xl");
    }

    const branches = admin.branches || [];
    const modalContent = document.getElementById("modal-content");
    if (!modalContent) return;

    modalContent.innerHTML = `
        <div class="mb-5">
            <!-- TOP BADGE & QUICK ACTIONS -->
            <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold border border-emerald-300 dark:border-emerald-800">
                    <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>${isEn ? "DC Office & Civic Services Directory" : "সরকারি বাতায়ন ও নাগরিক সেবা ডিরেক্টরি"}</span>
                    <span>•</span>
                    <span>${isEn ? `${branches.length} Official Branches` : `${branches.length}টি সক্রিয় প্রশাসনিক শাখা`}</span>
                </div>

                <div class="flex items-center gap-2">
                    <a href="${admin.website}" target="_blank" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 transition shadow-sm">
                        <span>${isEn ? "Official Portal" : "অফিসিয়াল বাতায়ন"}</span>
                        <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                    </a>
                    <button onclick="window.print()" class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium flex items-center gap-1 transition">
                        <i data-lucide="printer" class="w-3.5 h-3.5"></i>
                        <span>${isEn ? "Print" : "প্রিন্ট"}</span>
                    </button>
                </div>
            </div>

            <!-- OFFICE HERO HEADER -->
            <div class="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 text-white shadow-lg border border-emerald-500/30 mb-4">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div class="flex items-center gap-3.5">
                        <div class="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-3xl shadow-inner shrink-0">
                            🏛️
                        </div>
                        <div>
                            <h2 class="text-xl sm:text-2xl font-bold leading-tight text-white">
                                ${isEn ? admin.enTitle : admin.title}
                            </h2>
                            <p class="text-xs text-emerald-200/90 flex items-center gap-1.5 mt-1">
                                <i data-lucide="map-pin" class="w-3.5 h-3.5 text-emerald-400 shrink-0"></i>
                                <span>${isEn ? admin.enAddress : admin.address}</span>
                            </p>
                        </div>
                    </div>

                    <div class="flex flex-wrap items-center gap-2">
                        <a href="tel:${admin.phone}" class="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-mono font-medium flex items-center gap-1.5 border border-white/20 transition">
                            <i data-lucide="phone-call" class="w-3.5 h-3.5 text-emerald-400"></i>
                            <span>${admin.phone}</span>
                        </a>
                        <a href="mailto:${admin.email}" class="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-mono font-medium flex items-center gap-1.5 border border-white/20 transition">
                            <i data-lucide="mail" class="w-3.5 h-3.5 text-teal-400"></i>
                            <span>${admin.email}</span>
                        </a>
                    </div>
                </div>

                <!-- KEY HIGHLIGHTS ROW -->
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4 pt-3 border-t border-white/10 text-xs text-slate-200">
                    <div class="p-2 rounded-xl bg-white/5 border border-white/10">
                        <span class="text-[11px] text-emerald-300 block font-semibold">${isEn ? "Head of District" : "জেলা প্রশাসন প্রধান:"}</span>
                        <span class="font-bold text-white text-[11px] line-clamp-1">${isEn ? admin.enDcName : admin.dcName}</span>
                    </div>
                    <div class="p-2 rounded-xl bg-white/5 border border-white/10">
                        <span class="text-[11px] text-teal-300 block font-semibold">${isEn ? "Main Office Room" : "প্রধান দপ্তর কক্ষ:"}</span>
                        <span class="font-bold text-white text-[11px] font-mono">কক্ষ ২০২ (২য় তলা)</span>
                    </div>
                    <div class="p-2 rounded-xl bg-white/5 border border-white/10">
                        <span class="text-[11px] text-amber-300 block font-semibold">${isEn ? "Citizen Front Desk" : "নাগরিক ফ্রন্ট ডেস্ক:"}</span>
                        <span class="font-bold text-white text-[11px] font-mono">কক্ষ ১০১ (নিচতলা)</span>
                    </div>
                    <div class="p-2 rounded-xl bg-white/5 border border-white/10">
                        <span class="text-[11px] text-purple-300 block font-semibold">${isEn ? "Office Hours" : "অফিস সময়সূচি:"}</span>
                        <span class="font-bold text-white text-[11px]">রবি-বৃহঃ ৯:০০ - ৫:০০</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- SEARCH BAR & FILTER TABS -->
        <div class="space-y-3 mb-4">
            <div class="relative">
                <i data-lucide="search" class="w-4 h-4 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
                <input 
                    type="text" 
                    id="dc-modal-filter-input" 
                    placeholder="${isEn ? "Search by branch, officer, room number, or staff..." : "শাখা, কর্মকর্তা, কর্মচারী পদবি বা কক্ষ নম্বর লিখে তাৎক্ষণিক খুঁজুন..."}" 
                    class="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 shadow-inner"
                    oninput="filterDCOfficeModalBranches(this.value)"
                >
            </div>

            <!-- Category Filter Pills -->
            <div class="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none py-1" id="dc-modal-cat-tabs">
                <button onclick="setDCOfficeModalCategory('all', this)" class="dc-modal-cat-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white shadow-xs transition">${isEn ? "All Branches (18)" : "সবগুলো শাখা (১৮)"}</button>
                <button onclick="setDCOfficeModalCategory('শীর্ষ নেতৃত্ব', this)" class="dc-modal-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition">${isEn ? "Leadership" : "শীর্ষ নেতৃত্ব"}</button>
                <button onclick="setDCOfficeModalCategory('রাজস্ব', this)" class="dc-modal-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition">${isEn ? "Revenue & LA" : "রাজস্ব ও এল.এ"}</button>
                <button onclick="setDCOfficeModalCategory('প্রশাসন', this)" class="dc-modal-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition">${isEn ? "General & Admin" : "সাধারণ ও সেবা"}</button>
                <button onclick="setDCOfficeModalCategory('শিক্ষা', this)" class="dc-modal-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition">${isEn ? "Education & ICT" : "শিক্ষা ও ই-সেবা"}</button>
                <button onclick="setDCOfficeModalCategory('স্থানীয় সরকার', this)" class="dc-modal-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition">${isEn ? "Local Gov" : "স্থানীয় সরকার"}</button>
            </div>
        </div>

        <!-- 18 BRANCH CARDS LIST CONTAINER -->
        <div id="dc-modal-branches-grid" class="space-y-3 max-h-[50vh] sm:max-h-[54vh] overflow-y-auto pr-1">
            <!-- Dynamically populated -->
        </div>

        <!-- FOOTER CONTROLS -->
        <div class="mt-4 pt-3.5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <span class="text-slate-500 dark:text-slate-400">
                💡 ${isEn ? "Tap any phone number for direct one-tap call" : "যেকোনো ফোন নম্বরে ট্যাপ করে সরাসরি কল করতে পারেন"}
            </span>
            <div class="flex items-center gap-2 w-full sm:w-auto">
                <button onclick="sendPresetPrompt('${isEn ? "Tell me about Tangail DC office branches, room numbers and services" : "টাঙ্গাইল জেলা প্রশাসন ও ডিসি অফিসের শাখা, কক্ষ নম্বর ও সেবাসমূহ সম্পর্কে বিস্তারিত বলো"}'); closeDetailModal(); scrollToBot();" class="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition shadow-sm">
                    <i data-lucide="bot" class="w-4 h-4"></i>
                    <span>${isEn ? "Ask T-Tangail Info AI" : "বটকে প্রশ্ন করুন"}</span>
                </button>
                <button onclick="closeDetailModal()" class="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs transition">
                    ${isEn ? "Close" : "বন্ধ করুন"}
                </button>
            </div>
        </div>
    `;

    window.currentDCOfficeModalCategory = 'all';
    renderDCOfficeModalBranches('all', '');

    document.getElementById("detail-modal")?.classList.remove("hidden");
    document.getElementById("chat-widget-btn")?.classList.add("hidden");
    lucide.createIcons();
};

window.renderDCOfficeModalBranches = function(category = 'all', query = '') {
    const grid = document.getElementById("dc-modal-branches-grid");
    if (!grid || !TANGAIL_DATA.districtAdministration) return;
    const isEn = (currentLang === "en");
    let branches = TANGAIL_DATA.districtAdministration.branches || [];

    if (category !== 'all') {
        branches = branches.filter(b => b.category.includes(category) || (b.enCategory && b.enCategory.toLowerCase().includes(category.toLowerCase())));
    }

    if (query.trim().length > 0) {
        const q = query.toLowerCase().trim();
        branches = branches.filter(b => 
            b.branch.toLowerCase().includes(q) ||
            b.enBranch.toLowerCase().includes(q) ||
            b.officer.toLowerCase().includes(q) ||
            b.enOfficer.toLowerCase().includes(q) ||
            b.room.toLowerCase().includes(q) ||
            b.enRoom.toLowerCase().includes(q) ||
            b.staff.toLowerCase().includes(q) ||
            b.enStaff.toLowerCase().includes(q) ||
            b.services.toLowerCase().includes(q) ||
            b.enServices.toLowerCase().includes(q) ||
            b.designation.toLowerCase().includes(q) ||
            b.phone.includes(q) ||
            (b.mobile && b.mobile.includes(q))
        );
    }

    if (branches.length === 0) {
        grid.innerHTML = `
            <div class="py-12 text-center text-slate-400">
                <i data-lucide="info" class="w-8 h-8 mx-auto mb-2 opacity-50"></i>
                <p class="text-xs sm:text-sm font-medium">${isEn ? "No branch found matching your query." : "আপনার অনুসন্ধানের সাথে মিল রেখে কোনো শাখা বা কর্মকর্তা পাওয়া যায়নি।"}</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    grid.innerHTML = branches.map((b, i) => {
        const room = isEn ? b.enRoom : b.room;
        const branchName = isEn ? b.enBranch : b.branch;
        const officer = isEn ? b.enOfficer : b.officer;
        const designation = isEn ? b.enDesignation : b.designation;
        const staff = isEn ? b.enStaff : b.staff;
        const services = isEn ? b.enServices : b.services;
        const cat = isEn ? b.enCategory : b.category;

        return `
            <div class="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 hover:border-emerald-500/60 transition shadow-xs flex flex-col justify-between">
                <div>
                    <!-- Header with Room Badge & Category -->
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800 text-[11px] font-mono shadow-2xs">
                            <i data-lucide="door-open" class="w-3 h-3 text-emerald-600 shrink-0"></i>
                            <span>${room}</span>
                        </span>
                        <span class="text-[11px] text-slate-500 dark:text-slate-400 font-medium bg-slate-100 dark:bg-slate-700/60 px-2 py-0.5 rounded-md">
                            ${cat}
                        </span>
                    </div>

                    <!-- Branch Title -->
                    <h4 class="font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug mb-1">
                        ${branchName}
                    </h4>

                    <!-- Officer Profile -->
                    <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 my-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                            <span class="text-[11px] uppercase tracking-wider text-slate-400 block font-bold">${isEn ? "Designated Official:" : "দায়িত্বপ্রাপ্ত কর্মকর্তা:"}</span>
                            <span class="font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-200">${officer}</span>
                            <span class="text-[11px] text-emerald-600 dark:text-emerald-400 block">${designation}</span>
                        </div>
                        <div class="flex items-center gap-1.5 shrink-0">
                            <a href="tel:${b.phone}" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-mono font-bold text-xs flex items-center gap-1 shadow-xs transition active:scale-95">
                                <i data-lucide="phone" class="w-3 h-3"></i>
                                <span>${b.phone}</span>
                            </a>
                            ${b.mobile ? `
                                <a href="tel:${b.mobile}" class="px-2 py-1 rounded-lg bg-teal-600/90 hover:bg-teal-700 text-white font-mono font-bold text-[11px] flex items-center gap-1 shadow-xs transition active:scale-95">
                                    <i data-lucide="smartphone" class="w-3 h-3"></i>
                                    <span>${b.mobile}</span>
                                </a>
                            ` : ''}
                        </div>
                    </div>

                    <!-- Staff & Services -->
                    <div class="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                        <p class="leading-relaxed"><strong class="text-[11px] text-slate-400 uppercase tracking-wider">${isEn ? "Staff Members:" : "কর্মচারীবৃন্দ:"}</strong> ${staff}</p>
                        <p class="leading-relaxed"><strong class="text-[11px] text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">${isEn ? "Citizen Services:" : "নাগরিক সেবা:"}</strong> ${services}</p>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    lucide.createIcons();
};

window.filterDCOfficeModalBranches = function(query) {
    renderDCOfficeModalBranches(window.currentDCOfficeModalCategory || 'all', query);
};

window.setDCOfficeModalCategory = function(cat, btn) {
    window.currentDCOfficeModalCategory = cat;
    document.querySelectorAll(".dc-modal-cat-btn").forEach(b => {
        b.classList.remove("bg-emerald-600", "text-white");
        b.classList.add("bg-slate-100", "dark:bg-slate-800", "text-slate-700", "dark:text-slate-300");
    });
    if (btn) {
        btn.classList.remove("bg-slate-100", "dark:bg-slate-800", "text-slate-700", "dark:text-slate-300");
        btn.classList.add("bg-emerald-600", "text-white");
    }
    const query = document.getElementById("dc-modal-filter-input")?.value || '';
    renderDCOfficeModalBranches(cat, query);
};

function closeDetailModal() {
    document.getElementById("detail-modal")?.querySelectorAll("iframe").forEach(frame => frame.remove());
    document.getElementById("detail-modal")?.classList.add("hidden");
    document.getElementById("chat-widget-btn")?.classList.remove("hidden");
    const modalBox = document.getElementById("detail-modal-box");
    if (modalBox) {
        modalBox.classList.remove("max-w-4xl");
        modalBox.classList.add("max-w-2xl");
    }
}

// Modal key listeners
document.getElementById("detail-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "detail-modal") {
        closeDetailModal();
    }
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeDetailModal();
    }
});

// ==========================================
// 9. UTILITIES & HELPERS
// ==========================================
function copyToClipboard(text) {
    const isEn = (currentLang === "en");
    navigator.clipboard.writeText(text).then(() => {
        showToast(isEn ? "Copied: " + text : "নম্বরটি কপি করা হয়েছে: " + text);
    }).catch(() => {
        showToast(isEn ? "Copied!" : "কপি করা হয়েছে!");
    });
}

function showToast(msg) {
    const toast = document.getElementById("toast");
    const toastText = document.getElementById("toast-text");
    if (!toast || !toastText) return;

    toastText.innerText = msg;
    toast.classList.remove("opacity-0", "pointer-events-none");
    toast.classList.add("opacity-100");

    setTimeout(() => {
        toast.classList.remove("opacity-100");
        toast.classList.add("opacity-0", "pointer-events-none");
    }, 2500);
}

function setupMobileMenu() {
    const btn = document.getElementById("mobile-menu-btn");
    const menu = document.getElementById("mobile-menu");
    if (!btn || !menu) return;

    btn.addEventListener("click", () => {
        const open = menu.classList.toggle("sm:grid");
        menu.classList.toggle("hidden", !open);
        btn.setAttribute("aria-expanded", open);
    });

    document.querySelectorAll(".mobile-link").forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.add("hidden");
            menu.classList.remove("sm:grid");
            btn.setAttribute("aria-expanded", "false");
        });
    });
}

function escapeHTML(str) {
    return String(str).replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

function setupModalClosing() {
    const modal = document.getElementById("detail-modal");
    modal?.addEventListener("click", (e) => {
        if (e.target === modal) closeDetailModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal?.classList.contains("hidden")) closeDetailModal();
    });
}

// The floating chat button would cover the send button while the chat itself is on screen
function setupChatButton() {
    const button = document.getElementById("chat-widget-btn");
    const chat = document.getElementById("bot-section");
    if (!button || !chat || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(([entry]) => {
        button.classList.toggle("invisible", entry.isIntersecting);
    }, { threshold: 0.2 }).observe(chat);
}
