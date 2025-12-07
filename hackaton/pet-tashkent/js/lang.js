const translations = {
    en: {
        title: "PET TASHKENT",
        home: "Home",
        buy: "Buy/Sell",
        rent: "Rent",
        sitters: "Sitters",
        lost: "Lost & Found",
        analytics: "Analytics",
        contact: "Contact",
        hero_title: "Eco-friendly pet platform of Tashkent",
        hero_desc: "PET TASHKENT — an eco-friendly digital platform where you can buy pets, rent pets, find pet sitters, or explore services across Tashkent.",
        welcome: "Welcome to PET TASHKENT",
        guide_title: "Get Started Guide",
        step1: "Choose what you need",
        step2: "Browse pets or services",
        step3: "Contact or book",
        btn_buy: "Buy a Pet",
        btn_rent: "Rent a Pet",
        btn_sitter: "Find a Pet Sitter",
        buy_title: "Buy or Sell a Pet",
        rent_title: "Rent a Pet",
        sitter_title: "Find a Pet Sitter",
        lost_title: "Lost & Found",
        analytics_title: "Platform Analytics",
        contact_title: "Contact Us",
        filter_breed: "Breed",
        filter_price: "Price",
        filter_loc: "Location",
        footer: "© 2025 PET TASHKENT. All rights reserved.",
        // New Sections
        why_title: "Why Choose Us?",
        why_1: "Eco-Friendly",
        why_desc_1: "We prioritize sustainable practices.",
        why_2: "Verified Users",
        why_desc_2: "Safe interactions for everyone.",
        why_3: "Wide Network",
        why_desc_3: "Covering all districts of Tashkent.",
        testi_title: "Happy Clients",
        testi_1: "Found my best friend here!",
        testi_2: "Great service for renting pets.",
        testi_3: "Professional sitters saved my vacation."
    },
    ru: {
        title: "PET TASHKENT",
        home: "Главная",
        buy: "Купить",
        rent: "Аренда",
        sitters: "Ситтеры",
        lost: "Потерянные",
        analytics: "Аналитика",
        contact: "Контакты",
        hero_title: "Экологичная платформа питомцев Ташкента",
        hero_desc: "PET TASHKENT — экологичная платформа, где можно купить питомца, арендовать, найти ситтера и воспользоваться сервисами по городу.",
        welcome: "Добро пожаловать в PET TASHKENT",
        guide_title: "Начальный гайд",
        step1: "Выберите услугу",
        step2: "Изучите объявления",
        step3: "Свяжитесь или забронируйте",
        btn_buy: "Купить питомца",
        btn_rent: "Арендовать питомца",
        btn_sitter: "Найти ситтера",
        buy_title: "Купить или продать питомца",
        rent_title: "Аренда питомца",
        sitter_title: "Найти ситтера",
        lost_title: "Бюро находок",
        analytics_title: "Аналитика платформы",
        contact_title: "Свяжитесь с нами",
        filter_breed: "Порода",
        filter_price: "Цена",
        filter_loc: "Локация",
        footer: "© 2025 PET TASHKENT. Все права защищены.",
        // New Sections
        why_title: "Почему мы?",
        why_1: "Экологичность",
        why_desc_1: "Мы заботимся о природе.",
        why_2: "Проверенные пользователи",
        why_desc_2: "Безопасные сделки для всех.",
        why_3: "Широкая сеть",
        why_desc_3: "Работаем во всех районах Ташкента.",
        testi_title: "Отзывы клиентов",
        testi_1: "Нашел здесь своего лучшего друга!",
        testi_2: "Отличный сервис аренды.",
        testi_3: "Профессиональные ситтеры спасли мой отпуск."
    },
    uz: {
        title: "PET TASHKENT",
        home: "Bosh sahifa",
        buy: "Sotish/Olish",
        rent: "Ijara",
        sitters: "Enagalar",
        lost: "Topilmalar",
        analytics: "Analitika",
        contact: "Aloqa",
        hero_title: "Toshkentning ekologik hayvonlar platformasi",
        hero_desc: "PET TASHKENT — Toshkent bo‘ylab hayvon sotib olish, ijaraga olish va sitter topish uchun ekologik platforma.",
        welcome: "PET TASHKENTga xush kelibsiz",
        guide_title: "Boshlang‘ich qo‘llanma",
        step1: "Kerakli xizmatni tanlang",
        step2: "E'lonlarni ko'rib chiqing",
        step3: "Bog'laning yoki band qiling",
        btn_buy: "Hayvon sotib olish",
        btn_rent: "Ijaraga olish",
        btn_sitter: "Enaga toping",
        buy_title: "Hayvon sotib olish",
        rent_title: "Hayvon ijarasi",
        sitter_title: "Enaga qidirish",
        lost_title: "Topildi/Yuqoldi",
        analytics_title: "Platforma tahlili",
        contact_title: "Biz bilan bog'laning",
        filter_breed: "Zot",
        filter_price: "Narx",
        filter_loc: "Manzil",
        footer: "© 2025 PET TASHKENT. Barcha huquqlar himoyalangan.",
        // New Sections
        why_title: "Nega biz?",
        why_1: "Ekologik toza",
        why_desc_1: "Biz tabiatni asraymiz.",
        why_2: "Tasdiqlangan foydalanuvchilar",
        why_desc_2: "Xavfsiz xizmatlar.",
        why_3: "Keng tarmoq",
        why_desc_3: "Toshkentning barcha tumanlarida.",
        testi_title: "Mijozlarimiz fikrlari",
        testi_1: "Eng yaxshi do'stimni shu yerdan topdim!",
        testi_2: "Ijara xizmati ajoyib.",
        testi_3: "Professional enagalar ta'tilimni qutqardi."
    }
};

function updateLanguage(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[lang][key];
            } else {
                el.innerText = translations[lang][key];
            }
        }
    });
    localStorage.setItem('lang', lang);
}

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('lang') || 'en';
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
        langSelect.value = savedLang;
        langSelect.addEventListener('change', (e) => updateLanguage(e.target.value));
    }
    updateLanguage(savedLang);
});
