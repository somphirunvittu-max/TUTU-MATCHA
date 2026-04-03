const content = {
    'en': {
        'promo': 'Free shipping on orders over $50',
        'logo': 'TUTU MATCHA',
        'title': 'Elevate Your Ritual',
        'desc': 'Ceremonial grade matcha sourced directly from Uji, Japan.'
    },
    'kh': {
        'promo': 'ដឹកជញ្ជូនឥតគិតថ្លៃសម្រាប់ការកម្មង់លើសពី ៥០ដុល្លារ',
        'logo': 'ម៉ាត់ឆា ឡាក់',
        'title': 'លើកកម្ពស់ទម្លាប់របស់អ្នក',
        'desc': 'ម៉ាត់ឆាកម្រិតខ្ពស់ នាំចូលផ្ទាល់ពីទីក្រុង Uji ប្រទេសជប៉ុន។'
    }
};

function switchLang(lang) {
    document.getElementById('promo-text').innerText = content[lang].promo;
    document.getElementById('nav-logo').innerText = content[lang].logo;
    document.getElementById('hero-title').innerText = content[lang].title;
    document.getElementById('hero-desc').innerText = content[lang].desc;
}