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
        hero_title: "Eco-Friendly Pet Platform for Tashkent",
        hero_subtitle: "Buy, Rent, or Find Care – All in One Place.",
        btn_buy: "Buy a Pet",
        btn_rent: "Rent a Pet",
        btn_sitter: "Find Pet Sitters",
        btn_find: "Find Sitter",
        filters: "Filters",
        buy_page_title: "Buy or Sell a Pet",
        rent_page_title: "Rent a Pet for a Day",
        sitter_page_title: "Trusted Pet Sitters",
        lost_page_title: "Lost and Found",
        analytics_title: "Platform Analytics",
        contact_title: "Contact Us",
        footer_text: "© 2025 PET TASHKENT. All rights reserved."
    },
    ru: {
        title: "ПЕТ ТАШКЕНТ",
        home: "Главная",
        buy: "Купить/Продать",
        rent: "Аренда",
        sitters: "Ситтеры",
        lost: "Потерянные",
        analytics: "Аналитика",
        contact: "Контакты",
        hero_title: "Экологичная платформа для питомцев Ташкента",
        hero_subtitle: "Покупка, аренда и уход — всё в одном месте.",
        btn_buy: "Купить питомца",
        btn_rent: "Арендовать питомца",
        btn_sitter: "Найти ситтера",
        btn_find: "Найти",
        filters: "Фильтры",
        buy_page_title: "Купить или продать питомца",
        rent_page_title: "Аренда питомца на день",
        sitter_page_title: "Надежные ситтеры",
        lost_page_title: "Потеряно и найдено",
        analytics_title: "Аналитика платформы",
        contact_title: "Свяжитесь с нами",
        footer_text: "© 2025 ПЕТ ТАШКЕНТ. Все права защищены."
    },
    uz: {
        title: "PET TASHKENT",
        home: "Bosh sahifa",
        buy: "Sotish/Olish",
        rent: "Ijara",
        sitters: "Enagalar",
        lost: "Yo'qolganlar",
        analytics: "Analitika",
        contact: "Aloqa",
        hero_title: "Toshkent uchun ekologik hayvonlar platformasi",
        hero_subtitle: "Sotib olish, ijaraga olish va parvarish — barchasi bir joyda.",
        btn_buy: "Hayvon sotib olish",
        btn_rent: "Ijaraga olish",
        btn_sitter: "Enaga toping",
        btn_find: "Topish",
        filters: "Filtrlar",
        buy_page_title: "Hayvon sotib olish yoki sotish",
        rent_page_title: "Bir kunga ijaraga olish",
        sitter_page_title: "Ishonchli enagalar",
        lost_page_title: "Topildi/Yuqoldi",
        analytics_title: "Platforma tahlili",
        contact_title: "Biz bilan bog'laning",
        footer_text: "© 2025 PET TASHKENT. Barcha huquqlar himoyalangan."
    }
};

function changeLanguage(lang) {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' && element.getAttribute('placeholder')) {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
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
        langSelect.addEventListener('change', (e) => {
            changeLanguage(e.target.value);
        });
    }
    changeLanguage(savedLang);
});
