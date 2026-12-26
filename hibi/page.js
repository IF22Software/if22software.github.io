/* Hibi page content. Covers are redrawn from the app's own cover catalogue
   (190×270 face, repeating tile of [x, y, w, h, color] rects, ribbon color). */
(function () {
    'use strict';

    var icon = window.if22Showcase.icon, sticker = window.if22Showcase.sticker;

    var COVERS = [
        { tr: 'Pudra pötikare', en: 'Blush gingham', tile: [14, 14], ribbon: 'rgba(122,46,53,.85)', rects: [[0, 0, 14, 14, '#F6ECE4'], [0, 0, 7, 14, 'rgba(227,176,166,.6)'], [0, 0, 14, 7, 'rgba(227,176,166,.6)']] },
        { tr: 'Lacivert çizgili', en: 'Navy stripe', tile: [16, 10], ribbon: 'rgba(232,183,174,.9)', rects: [[0, 0, 16, 10, '#F3EDE0'], [0, 0, 8, 10, '#2F4A7A']] },
        { tr: 'Adaçayı pötikare', en: 'Sage gingham', tile: [14, 14], ribbon: 'rgba(232,183,174,.9)', rects: [[0, 0, 14, 14, '#F1F0E4'], [0, 0, 7, 14, 'rgba(143,168,135,.55)'], [0, 0, 14, 7, 'rgba(143,168,135,.55)']] },
        { tr: 'Bordo ekose', en: 'Burgundy tartan', tile: [32, 32], ribbon: 'rgba(238,215,155,.95)', rects: [[0, 0, 32, 32, '#7A2E35'], [4, 0, 8, 32, 'rgba(47,74,122,.45)'], [0, 4, 32, 8, 'rgba(47,74,122,.45)'], [20, 0, 1.5, 32, 'rgba(238,215,155,.7)'], [0, 20, 32, 1.5, 'rgba(238,215,155,.7)'], [26, 0, 1, 32, 'rgba(0,0,0,.2)'], [0, 26, 32, 1, 'rgba(0,0,0,.2)']] },
        { tr: 'Tereyağı çizgili', en: 'Butter stripe', tile: [18, 10], ribbon: 'rgba(169,191,161,.95)', rects: [[0, 0, 18, 10, '#F8F1E2'], [0, 0, 9, 10, '#EED79B']] },
        { tr: 'Kum ince çizgili', en: 'Sand pinstripe', tile: [9, 10], ribbon: 'rgba(122,46,53,.85)', rects: [[0, 0, 9, 10, '#D6C4A4'], [0, 0, 1.2, 10, '#F8F1E2']] },
        { tr: 'Düz bordo', en: 'Plain burgundy', tile: [10, 10], ribbon: 'rgba(232,183,174,.9)', rects: [[0, 0, 10, 10, '#7A2E35']] },
        { tr: 'Düz adaçayı', en: 'Plain sage', tile: [10, 10], ribbon: 'rgba(248,245,238,.9)', rects: [[0, 0, 10, 10, '#9FB597']] },
        { tr: 'Düz pudra', en: 'Plain blush', tile: [10, 10], ribbon: 'rgba(122,46,53,.85)', rects: [[0, 0, 10, 10, '#E3B0A6']] },
        { tr: 'Düz lacivert', en: 'Plain navy', tile: [10, 10], ribbon: 'rgba(238,215,155,.95)', rects: [[0, 0, 10, 10, '#2F4A7A']] },
        { tr: 'Düz tereyağı', en: 'Plain butter', tile: [10, 10], ribbon: 'rgba(169,191,161,.95)', rects: [[0, 0, 10, 10, '#EED79B']] },
        { tr: 'Düz kum', en: 'Plain sand', tile: [10, 10], ribbon: 'rgba(122,46,53,.85)', rects: [[0, 0, 10, 10, '#D6C4A4']] }
    ];
    var PACKS = [
        { img: 'kitap-film', tr: 'Kitap ve film', en: 'Books and films', free: true },
        { img: 'sinav', tr: 'Ders programı ve sınav takvimi', en: 'Timetable and exam tracker', wide: true },
        { img: 'butce', tr: 'Bütçe', en: 'Budget' },
        { img: 'seyahat', tr: 'Seyahat', en: 'Travel' },
        { img: 'spor', tr: 'Spor günlüğü', en: 'Workout log' },
        { img: 'yemek', tr: 'Yemek planı', en: 'Meal plan' },
        { img: 'renk-takvimi', tr: 'Renk takvimi', en: 'Color calendar' }
    ];

    var chosenCover = 0;
    var uid = 0;

    function cover(c) {
        var n = 'hb' + (++uid);
        return '<svg viewBox="0 0 194 274" aria-hidden="true"><defs>' +
            '<pattern id="' + n + 'p" width="' + c.tile[0] + '" height="' + c.tile[1] + '" patternUnits="userSpaceOnUse">' +
            c.rects.map(function (r) { return '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" fill="' + r[4] + '"/>'; }).join('') + '</pattern>' +
            '<linearGradient id="' + n + 's"><stop offset="0" stop-opacity=".28"/><stop offset=".05" stop-opacity=".06"/><stop offset=".075" stop-color="#fff" stop-opacity=".1"/><stop offset=".1" stop-opacity="0"/><stop offset="1" stop-opacity=".06"/></linearGradient></defs>' +
            '<rect x="4" y="4" width="190" height="270" rx="6" fill="#EFE8DA"/>' +
            '<rect width="190" height="270" rx="6" fill="' + (c.rects.length === 1 ? c.rects[0][4] : 'url(#' + n + 'p)') + '"/>' +
            '<rect x="160" width="7" height="270" fill="' + c.ribbon + '"/><rect width="190" height="270" rx="6" fill="url(#' + n + 's)"/>' +
            '<rect x="56" y="112" width="78" height="30" rx="2" fill="#F6EFE1"/><rect x="60" y="116" width="70" height="22" fill="none" stroke="#B9AE99" stroke-dasharray="2.4 1.8"/>' +
            '<text x="96.5" y="131.3" text-anchor="middle" font-family="Jost, sans-serif" font-size="12" letter-spacing="3" fill="#2E2A24">2027</text></svg>';
    }

    /* Stickers */
    function petals(count, rx, ry, dist, fill) {
        var out = '';
        for (var i = 0; i < count; i++) out += '<ellipse cx="32" cy="' + (32 - dist) + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" transform="rotate(' + (i * 360 / count) + ' 32 32)"/>';
        return out;
    }
    var FLOWER = '<svg viewBox="0 0 64 64">' + petals(5, 12.5, 14, 14.5, '#fff') + petals(5, 9.5, 11, 14, '#F2A0AE') + '<circle cx="32" cy="32" r="7" fill="#F6CF6B"/></svg>';
    var DAISY = '<svg viewBox="0 0 64 64">' + petals(10, 6, 11, 18, '#fff') + '<circle cx="32" cy="32" r="10" fill="#F2B84B"/></svg>';
    var STAR = '<svg viewBox="0 0 64 64"><path d="M32 7l7.4 15.6 17 2.3-12.4 11.9 3 17L32 45.6l-15 8.2 3-17L7.6 24.9l17-2.3z" fill="#F6CF6B" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke"/></svg>';
    var HEART = '<svg viewBox="0 0 64 64"><path d="M32 53S10 40 10 25.5C10 17.5 16 13 21.5 13 26 13 30 15.5 32 19.5 34 15.5 38 13 42.5 13 48 13 54 17.5 54 25.5 54 40 32 53 32 53z" fill="#D9707A" stroke="#fff" stroke-width="6" stroke-linejoin="round" paint-order="stroke"/></svg>';

    // Background silhouettes.
    var MOTIFS = [
        '<svg viewBox="0 0 64 64" fill="currentColor"><ellipse cx="32" cy="17" rx="9.5" ry="12" transform="rotate(0.0 32 32)"/><ellipse cx="32" cy="17" rx="9.5" ry="12" transform="rotate(72.0 32 32)"/><ellipse cx="32" cy="17" rx="9.5" ry="12" transform="rotate(144.0 32 32)"/><ellipse cx="32" cy="17" rx="9.5" ry="12" transform="rotate(216.0 32 32)"/><ellipse cx="32" cy="17" rx="9.5" ry="12" transform="rotate(288.0 32 32)"/><circle cx="32" cy="32" r="8"/></svg>',
        '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M8 56l5-17L43 9a6 6 0 0 1 9 0l3 3a6 6 0 0 1 0 9L25 51z"/><path d="M37 16l11 11" stroke="var(--cut)" fill="none" stroke-width="3.5" stroke-linecap="round"/></svg>',
        '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M30 60C30 40 32 22 40 6l3 1.5C36 24 34 42 34 60z"/><ellipse cx="23" cy="42" rx="12" ry="6" transform="rotate(32 23 42)"/><ellipse cx="45" cy="34" rx="12" ry="6" transform="rotate(-32 45 34)"/><ellipse cx="25" cy="23" rx="11" ry="5.5" transform="rotate(36 25 23)"/><ellipse cx="50" cy="16" rx="10" ry="5" transform="rotate(-30 50 16)"/></svg>',
        '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M10 8h36a6 6 0 0 1 6 6v36a6 6 0 0 1-6 6H10z"/><path d="M19 8v48M28 22h15M28 31h15" stroke="var(--cut)" fill="none" stroke-width="3.5" stroke-linecap="round"/></svg>'
    ];

    window.if22Showcase.show('hibi', {
        motifs: MOTIFS,
        device: 'tablet',
        hero: {
            meta: { tr: 'iPad, Android tablet ve telefonlar için', en: 'For iPad, Android tablets and phones' },
            title: { tr: ['Her gün için', 'küçük bir an.'], en: ['A little space', 'for every day.'] },
            notes: { tr: ['Ücretsiz başla', 'Reklam yok', 'Tüm cihazlarında'], en: ['Free to start', 'No ads', 'On all your devices'] },
            shots: ['turn', 'calendar'],
            // Ring binding and month tabs of the open planner.
            scene: function (lang) {
                var months = lang === 'en' ? 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC' : 'OCA ŞUB MAR NİS MAY HAZ TEM AĞU EYL EKİ KAS ARA';
                return '<i class="hb-rings" aria-hidden="true"></i><div class="hb-tabs" aria-hidden="true">' +
                    months.split(' ').map(function (m) { return '<span>' + m + '</span>'; }).join('') + '</div>';
            },
            decor: function (lang) {
                return sticker(FLOWER, 'left:-2%;top:2%;width:12%') +
                    sticker(STAR, 'right:21%;top:-3%;width:10%') +
                    sticker(DAISY, 'right:-2%;bottom:2%;width:12%') +
                    sticker(HEART, 'left:3%;bottom:27%;width:7.5%') +
                    '<i class="hb-washi" style="right:-3%;top:26%;rotate:28deg"></i>' +
                    '<div class="hb-note sc-hand">' + (lang === 'en' ? 'today is<br>a good day' : 'bugün güzel<br>bir gün') + '</div>';
            }
        },
        features: {
            title: { tr: 'Gerçek bir ajanda gibi', en: 'Just like a real planner' },
            sub: { tr: 'Raftan al, kapağını aç, sayfayı çevir.', en: 'Take it off the shelf, open the cover, turn the page.' },
            items: [
                { icon: icon('<path d="M12 6.5C10 5 7 4.5 3.5 4.5v13.5c3.5 0 6.5.5 8.5 2 2-1.5 5-2 8.5-2V4.5C17 4.5 14 5 12 6.5zM12 6.5V20"/>'),
                    title: { tr: 'Kıvrılan sayfalar', en: 'Pages that curl' },
                    text: { tr: 'Sayfalar kâğıt gibi kıvrılarak çevrilir, sesini bile duyarsın. Ay sekmeleriyle istediğin aya tek dokunuşla geçersin.', en: 'Pages curl like paper as you turn them, and you can even hear them. Month tabs take you anywhere with one tap.' } },
                { icon: icon('<path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.5 19 4 20zM14.5 6l3.5 3.5"/>'),
                    title: { tr: 'Kendi el yazın', en: 'Your own handwriting' },
                    text: { tr: 'Kalem, kurşun kalem, fosforlu, silgi, cetvel ve kement. Apple Pencil ile bastırınca kalınlaşan, eğince gölgelenen doğal yazı.', en: 'Pen, pencil, highlighter, eraser, ruler and lasso. With Apple Pencil, press for bolder lines and tilt to shade.' } },
                { icon: icon('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h3M8 17h6"/>'),
                    title: { tr: 'Yıl, ay ve hafta', en: 'Year, month and week' },
                    text: { tr: 'Yıllık takvim, aylık hedefler, haftalık yapılacaklar. Resmi tatiller takvimde hazır.', en: 'A yearly calendar, monthly goals and weekly to-dos. Public holidays are already filled in.' } },
                { icon: icon('<path d="M12 3.5s6 6.3 6 10.7a6 6 0 0 1-12 0C6 9.8 12 3.5 12 3.5zM9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>'),
                    title: { tr: 'Alışkanlık ve su takibi', en: 'Habits and water' },
                    text: { tr: 'Her gün için bir daire, her ay için yeni bir başlangıç. İçtiğin suyu haftalık sayfada işaretle.', en: 'A circle for every day, a fresh start every month. Mark the water you drink on the weekly page.' } },
                { icon: icon('<path d="M20 13.5V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h6.5L20 13.5zM13.5 20v-3.5a3 3 0 0 1 3-3H20M9 9.5h.01M14.5 9.5h.01M9 13a3.5 3.5 0 0 0 3 1.5"/>'),
                    title: { tr: 'Süsle, sana benzesin', en: 'Decorate it your way' },
                    text: { tr: 'Çıkartmalar, washi bantlar ve notlar. Fotoğraflarını polaroid ya da bantlı çerçeveyle yapıştır.', en: 'Stickers, washi tape and notes. Stick your photos on with a polaroid or tape frame.' } },
                { icon: icon('<rect x="3" y="4.5" width="13" height="15" rx="2.5"/><path d="M19 9.5h-1a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2z" fill="var(--t6-bg)"/><path d="M8 16.5h3"/>'),
                    title: { tr: 'Her cihazda seninle', en: 'With you on every device' },
                    text: { tr: 'Tabletinde başladığın sayfaya telefonunda devam et. Ajandaların hesabınla eşitlenir.', en: 'Start a page on your tablet and finish it on your phone. Your planners sync with your account.' } }
            ]
        },
        screens: {
            title: { tr: 'Sayfalara göz at', en: 'Take a look inside' },
            sub: { tr: 'Aylık plandan alışkanlık takibine, hepsi aynı ajandada.', en: 'From the monthly plan to the habit tracker, all in one planner.' },
            items: [
                { img: 'calendar', caption: { tr: 'Aylık takvim', en: 'Monthly calendar' } },
                { img: 'turn', caption: { tr: 'Android tablette sayfa çevirme', en: 'Turning a page on an Android tablet' } },
                { img: 'goals', caption: { tr: 'Aylık hedefler ve alışkanlık takibi', en: 'Monthly goals and habit tracker' } },
                { img: 'year', caption: { tr: 'Yıllık takvim', en: 'Yearly calendar' } },
                { img: 'fan', caption: { tr: 'Yelpaze gibi açılan sayfalar', en: 'Pages that fan open' } },
                { img: 'cover', caption: { tr: 'Kapak seçimi', en: 'Choosing a cover' } },
                { img: 'shelf', caption: { tr: 'Ajanda rafı', en: 'Your shelf' } }
            ]
        },
        extras: [
            {
                title: { tr: 'Kapağını seç', en: 'Pick your cover' },
                sub: { tr: 'Uygulamadaki 12 kapak burada. Birine dokun, masada gör.', en: 'All 12 covers from the app. Tap one to see it on the desk.' },
                html: function (lang) {
                    return '<div class="hb-covers"><div class="hb-desk"><div class="hb-book">' + cover(COVERS[chosenCover]) + '</div>' +
                        '<p class="hb-name" aria-live="polite">' + COVERS[chosenCover][lang] + '</p></div><div class="hb-grid">' +
                        COVERS.map(function (c, i) {
                            return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === chosenCover) + '" aria-label="' + c[lang] + '">' + cover(c) + '</button>';
                        }).join('') + '</div></div>';
                },
                mount: function (el, lang) {
                    var book = el.querySelector('.hb-book'), name = el.querySelector('.hb-name');
                    window.if22Showcase.chooser(el.querySelector('.hb-grid'), function (i) {
                        chosenCover = i;
                        book.innerHTML = cover(COVERS[i]);
                        name.textContent = COVERS[i][lang];
                    });
                }
            },
            {
                title: { tr: 'İhtiyacın olan sayfayı ekle', en: 'Add the pages you need' },
                sub: { tr: 'Hazır sayfa paketlerini ajandanı kurarken ya da sonradan ekleyebilirsin.', en: 'Add ready-made page packs when you set up your planner, or any time later.' },
                html: function (lang) {
                    return '<div class="hb-packs">' + PACKS.map(function (p) {
                        return '<figure' + (p.wide ? ' class="wide"' : '') + '><div class="hb-page"><img src="hibi/pages/' + p.img + '.jpg" alt="" loading="lazy"></div>' +
                            '<figcaption>' + p[lang] + (p.free ? '<span class="free">' + (lang === 'en' ? 'Free' : 'Ücretsiz') + '</span>' : '<span>Hibi Plus</span>') + '</figcaption></figure>';
                    }).join('') + '</div>';
                }
            }
        ],
        faq: {
            title: { tr: 'Merak edilenler', en: 'Good to know' },
            items: [
                { q: { tr: 'Hibi ücretli mi?', en: 'Is Hibi free?' },
                    a: { tr: 'Hibi\'yi ücretsiz indirip iki ajandaya kadar kullanabilirsin. Daha fazlası için isteğe bağlı Hibi Plus aboneliği var.', en: 'Hibi is free to download and you can keep up to two planners. Hibi Plus is an optional subscription if you want more.' } },
                { q: { tr: 'Hibi Plus ile ne geliyor?', en: 'What does Hibi Plus add?' },
                    a: { tr: 'İstediğin kadar ajanda, tarihsiz ve akademik ajandalar, bütün sayfa paketleri ve fotoğraflarının buluta yedeklenmesi. Aylık ya da yıllık alabilir, mağaza ayarlarından istediğin zaman iptal edebilirsin.', en: 'As many planners as you like, undated and academic planners, every page pack and cloud backup for your photos. Choose monthly or yearly, and cancel any time in your store settings.' } },
                { q: { tr: 'Hangi cihazlarda çalışıyor?', en: 'Which devices does it work on?' },
                    a: { tr: 'iPad ve Android tabletlerde, iPhone ve Android telefonlarda. iPad ve iPhone için iOS 15 veya üzeri gerekir.', en: 'iPad and Android tablets, iPhone and Android phones. iPad and iPhone need iOS 15 or later.' } },
                { q: { tr: 'Apple Pencil şart mı?', en: 'Do I need an Apple Pencil?' },
                    a: { tr: 'Hayır, parmağınla da yazıp çizebilirsin. İstersen klavyeyle el yazısı görünümlü notlar da ekleyebilirsin.', en: 'No, you can write and draw with your finger too. You can also type notes that look handwritten.' } },
                { q: { tr: 'Ajandalarım cihazlar arasında eşitleniyor mu?', en: 'Do my planners sync between devices?' },
                    a: { tr: 'Evet. Apple, Google ya da e-posta ile giriş yaptığında ajandaların bütün cihazlarında aynı kalır.', en: 'Yes. Sign in with Apple, Google or email and your planners stay the same on every device.' } },
                { q: { tr: 'Hesabımı nasıl silerim?', en: 'How do I delete my account?' },
                    a: { tr: 'Raftaki profil simgesinden Ayarlar\'ı aç, Hesap bölümünde "Hesabı sil"e dokun. Hesabın ve ajandaların kalıcı olarak silinir.', en: 'Open Settings from the profile icon on your shelf, go to Account and tap "Delete account". Your account and planners are permanently deleted.' } }
            ]
        },
        final: {
            title: { tr: 'İlk ajandanı raftan al', en: 'Take your first planner off the shelf' },
            sub: { tr: '2027 ajandan seni bekliyor.', en: 'Your 2027 planner is waiting.' },
            art: function () {
                return '<div class="hb-shelf" aria-hidden="true">' + [2, 1, 0, 4, 3].map(function (i) { return cover(COVERS[i]); }).join('') + '</div>';
            }
        }
    });
}());
