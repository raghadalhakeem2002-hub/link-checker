function setLang(lang) {
    document.querySelectorAll('.lang').forEach(div => {
        div.classList.remove('active');
    });

    document.getElementById(lang).classList.add('active');

    if (lang === 'en') {
        document.documentElement.dir = 'ltr';
        document.documentElement.lang = 'en';
    } else {
        document.documentElement.dir = 'rtl';
        document.documentElement.lang = 'ar';
    }
}
