/* Dream Oracle page content. */
(function () {
    'use strict';

    var S = window.if22Showcase, T = S.text, icon = S.icon, sticker = S.sticker;

    // Hand-written samples that show how the four styles differ.
    var STYLES = [
        { name: T('Psikolojik', 'Psychological'), glow: '#8B7BFF', title: T('Jung\'un gözüyle', 'Through Jung\'s eyes'),
            text: T('Orman, henüz tanımadığın yanlarını; kapı ise geçmeye hazırlandığın bir eşiği anlatıyor olabilir. Bulamadığın anahtar, cevabı dışarıda aradığını düşündürür.', 'The forest may stand for parts of yourself you have yet to meet, and the door for a threshold you are getting ready to cross. The missing key hints that you are looking for the answer outside yourself.') },
        { name: T('İslami', 'Islamic'), glow: '#3FC7A0', title: T('Geleneksel tabirlerle', 'Through traditional readings'),
            text: T('Geleneksel tabirlerde kapı çoğu zaman yeni bir imkâna, anahtar ise o imkâna ulaşmanın yoluna yorulur. Anahtarı aramak, sabır isteyen bir işe işaret sayılabilir.', 'Traditional readings often take a door as a new opportunity and a key as the way to reach it. Searching for the key can point to something that asks for patience.') },
        { name: T('Eski Türk', 'Old Turkic'), glow: '#F0803C', title: T('Şamanik sembollerle', 'Through shamanic symbols'),
            text: T('Orman ruhların yurdu, nehir ise iki dünya arasındaki sınırdır. Arkandan yükselen suyun sesi, geride bıraktığın bir şeyin seni çağırdığını söyler.', 'The forest is the home of spirits and the river a border between two worlds. The water rising behind you says that something you left behind is calling.') },
        { name: T('Modern', 'Modern'), glow: '#4FA3FF', title: T('Güncel hayattan', 'Through everyday life'),
            text: T('Anahtarı bulamamak, ertelediğin bir karar ya da yetişmeyen bir iş yüzünden yaşadığın gerginliği yansıtıyor olabilir. Bugün zihnini en çok ne meşgul etti?', 'Not finding the key may reflect tension over a decision you are putting off or work that is piling up. What was on your mind most today?') }
    ];
    var chosenStyle = 0;

    var MOON = '<svg viewBox="0 0 64 64"><path d="M42 8a25 25 0 1 0 14 34A20 20 0 0 1 42 8z" fill="#F5C65B" stroke="#fff" stroke-width="4.5" stroke-linejoin="round" paint-order="stroke"/></svg>';
    var STAR = '<svg viewBox="0 0 64 64"><path d="M32 4c3 17 11 25 28 28-17 3-25 11-28 28-3-17-11-25-28-28 17-3 25-11 28-28z" fill="#F5C65B" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/></svg>';
    var CLOUD = '<svg viewBox="0 0 90 56"><path d="M24 50a17 17 0 0 1-2-34 22 22 0 0 1 42-2 18 18 0 0 1 4 36z" fill="#B9ADF2" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke"/></svg>';
    var BALL = '<svg viewBox="0 0 240 250" aria-hidden="true"><defs><radialGradient id="doBall" cx=".36" cy=".3"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".35" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#0A0A22" stop-opacity=".6"/></radialGradient></defs>' +
        '<path d="M66 200h108l16 34H50z" fill="#C98F22"/><path d="M58 192h124a8 8 0 0 1 0 16H58a8 8 0 0 1 0-16z" fill="#F5C65B"/>' +
        '<circle class="glow" cx="120" cy="104" r="92"/><circle cx="120" cy="104" r="92" fill="url(#doBall)"/>' +
        '<g fill="#FFF3CF"><path d="M120 62c4 24 14 34 38 38-24 4-34 14-38 38-4-24-14-34-38-38 24-4 34-14 38-38z"/><circle cx="74" cy="138" r="4"/><circle cx="166" cy="140" r="5"/><circle cx="160" cy="60" r="3.5"/></g></svg>'.replace('.5', '.5');

    window.IF22_SHOWCASE.dreamoracle = {
        hero: {
            meta: T('iPhone ve iPad için', 'For iPhone and iPad'),
            title: T(['Rüyalarının', 'şifresini çöz.'], ['Decode', 'your dreams.']),
            notes: T(['Ücretsiz başla', 'Dört yorum stili', 'Rüya günlüğü'], ['Free to start', 'Four reading styles', 'Dream journal']),
            shots: ['journal', 'reading'],
            decor: function () {
                return sticker(MOON, 'left:-1%;top:0;width:15%') + sticker(STAR, 'right:-1%;top:38%;width:11%') +
                    sticker(CLOUD, 'left:-3%;bottom:15%;width:25%') + sticker(STAR, 'left:49%;bottom:3%;width:8%');
            }
        },
        features: {
            title: T('Gece gördüğünü sabah anla', 'Understand by morning what you saw at night'),
            sub: T('Rüyanı yaz, kâhin yorumlasın.', 'Write down your dream and let the oracle read it.'),
            items: [
                { icon: icon('<path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.5 19 4 20zM14.5 6l3.5 3.5"/>'), title: T('Sana özel yorum', 'A reading just for you'),
                    text: T('Hazır tabir listesi değil. Yapay zekâ, senin anlattığın ayrıntılardan yeni bir yorum yazar.', 'Not a ready-made dictionary. AI writes a new reading from the details you tell it.') },
                { icon: icon('<circle cx="6" cy="7" r="2"/><circle cx="17" cy="5.5" r="2"/><circle cx="18.5" cy="16.5" r="2"/><circle cx="8" cy="18.5" r="2"/><path d="M8 6.7l7-.9M17.2 7.5l1.1 7M16.5 17l-6.5 1.2M7.7 16.5L6.3 9"/>'), title: T('Sembol sembol', 'Symbol by symbol'),
                    text: T('Rüyandaki kapı, orman ya da nehir ne anlatıyor? Her imgeyi ayrı ayrı oku.', 'What do the door, the forest or the river mean? Read each image on its own.') },
                { icon: icon('<path d="M12 6.5C10 5 7 4.5 3.5 4.5V18c3.5 0 6.5.5 8.5 2 2-1.5 5-2 8.5-2V4.5C17 4.5 14 5 12 6.5zM12 6.5V20"/>'), title: T('Rüya günlüğü', 'Dream journal'),
                    text: T('Bütün rüyaların bir arada. Her sabah bir sayfa ekle, serini sürdür.', 'All your dreams in one place. Add a page each morning and keep your streak.') },
                { icon: icon('<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>'), title: T('Uyku sesleri', 'Sleep sounds'),
                    text: T('Yağmur, okyanus, orman ve rüzgâr. Kapanma zamanlayıcısını kur, uykuya dal.', 'Rain, ocean, forest and wind. Set the sleep timer and drift off.') },
                { icon: icon('<circle cx="6" cy="12" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M8.2 10.8l6.6-3.6M8.2 13.2l6.6 3.6"/>'), title: T('Hikâyende paylaş', 'Share to your story'),
                    text: T('Yorumunu tek dokunuşla hikâye ya da kare kart olarak paylaş.', 'Turn your reading into a story or a square card with one tap.') },
                { icon: icon('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/>'), title: T('Ay seninle büyür', 'The moon grows with you'),
                    text: T('Serin uzadıkça rozetin yeni aydan dolunaya ulaşır.', 'As your streak grows, your badge goes from new moon to full moon.') }
            ]
        },
        screens: {
            title: T('Kâhinin odasına bak', 'Step into the oracle\'s room'),
            items: [
                { img: 'write', caption: T('Rüyanı yaz', 'Write your dream') },
                { img: 'reading', caption: T('Kâhin okuyor', 'The oracle is reading') },
                { img: 'symbols', caption: T('Semboller ve anlam', 'Symbols and meaning') },
                { img: 'advice', caption: T('Tavsiye ve şanslı sayılar', 'Advice and lucky numbers') },
                { img: 'journal', caption: T('Rüya günlüğü', 'Dream journal') },
                { img: 'sleep', caption: T('Uyku sesleri', 'Sleep sounds') },
                { img: 'moon', caption: T('Ay rozetleri', 'Moon badges') },
                { img: 'share', caption: T('Paylaşım kartı', 'Share card') }
            ]
        },
        extras: [{
            title: T('Aynı rüya, dört bakış', 'One dream, four readings'),
            sub: T('Bir stil seç, yorumun nasıl değiştiğini gör. Buradakiler kısa örneklerdir.', 'Pick a style and see how the reading changes. These are short samples.'),
            html: function (lang) {
                return '<div class="sc-duo"><div class="do-stage"><div class="do-ball">' + BALL + '</div></div><div class="sc-panel do-read"><p class="do-dream">' +
                    (lang === 'en' ? 'I was walking in a misty forest. In front of me stood an old wooden door, but I could not find the key.' : 'Sisli bir ormanda yürüyordum. Önümde eski, ahşap bir kapı vardı ama anahtarını bulamadım.') +
                    '</p><div class="sc-chips">' + STYLES.map(function (s, i) {
                        return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === chosenStyle) + '">' + s.name[lang] + '</button>';
                    }).join('') + '</div><div class="do-answer" aria-live="polite"><h3></h3><p></p></div></div></div>';
            },
            mount: function (el, lang) {
                function show(i) {
                    chosenStyle = i;
                    el.querySelector('.do-answer h3').textContent = STYLES[i].title[lang];
                    el.querySelector('.do-answer p').textContent = STYLES[i].text[lang];
                    el.querySelector('.do-ball').style.setProperty('--glow', STYLES[i].glow);
                }
                S.chooser(el.querySelector('.sc-chips'), show);
                show(chosenStyle);
            }
        }],
        faq: {
            title: T('Merak edilenler', 'Good to know'),
            items: [
                { q: T('Yorumları kim yazıyor?', 'Who writes the readings?'),
                    a: T('Yapay zekâ, anlattığın rüyaya ve seçtiğin stile göre yazar. Eğlence ve kendini tanıma içindir, kesin bilgi ya da tıbbi tavsiye değildir.', 'AI writes them from your dream and the style you choose. They are for fun and self-reflection, not facts or medical advice.') },
                { q: T('Ücretli mi?', 'Is it free?'),
                    a: T('Ücretsiz indirip kullanabilirsin. Kâhin\'in Gözü aboneliği reklamları kaldırır, kilitli stilleri ve sınırsız yorumu açar; istediğin zaman iptal edebilirsin.', 'It is free to download and use. The Oracle\'s Eye subscription removes ads and unlocks the remaining styles and unlimited readings; you can cancel any time.') },
                { q: T('Rüyalarım gizli mi?', 'Are my dreams private?'),
                    a: T('Rüyaların anonim olarak işlenir ve yalnızca cihazında ya da hesabında saklanır.', 'Your dreams are processed anonymously and kept only on your device or in your account.') },
                { q: T('Hangi cihazlarda çalışıyor?', 'Which devices does it work on?'),
                    a: T('iOS 15 veya üzeri yüklü iPhone ve iPad\'lerde.', 'iPhone and iPad with iOS 15 or later.') }
            ]
        },
        final: {
            title: T('Dün gece ne gördün?', 'What did you dream last night?'),
            sub: T('Unutmadan yaz, kâhin yorumlasın.', 'Write it down before it fades and let the oracle read it.')
        }
    };
}());
