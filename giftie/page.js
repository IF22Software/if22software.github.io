/* Giftie page content. */
(function () {
    'use strict';

    var S = window.if22Showcase, T = S.text, icon = S.icon, sticker = S.sticker;

    // Sample ideas for the page; the app makes its own suggestions.
    var INTERESTS = [
        { name: T('Kitap', 'Books'), ideas: T(['Adına özel kitap mührü', 'Kitaplığa takılan okuma lambası', 'Sevdiği yazarın özel baskısı'], ['A book stamp with their name', 'A clip-on reading lamp', 'A special edition by a favourite author']) },
        { name: T('Kahve', 'Coffee'), ideas: T(['El yapımı seramik fincan', 'Tadım boyu çekirdek seti', 'Evde demleme atölyesi'], ['A handmade ceramic cup', 'A tasting set of beans', 'A home brewing workshop']) },
        { name: T('Müzik', 'Music'), ideas: T(['İlk dinlediğiniz şarkının plağı', 'Birlikte konser bileti', 'Şık bir plak standı'], ['A vinyl of your first song together', 'Concert tickets for two', 'A stylish record stand']) },
        { name: T('Doğa', 'Outdoors'), ideas: T(['Hafif bir kamp hamağı', 'Isıyı koruyan termos', 'Yıldız haritası posteri'], ['A light camping hammock', 'A flask that stays warm', 'A star map poster']) },
        { name: T('Mutfak', 'Cooking'), ideas: T(['Aile tarifleri defteri', 'Dünya baharatları kutusu', 'Birlikte makarna kursu'], ['A family recipe notebook', 'A box of world spices', 'A pasta class for two']) }
    ];
    var chosen = 0;

    var GIFT = '<svg viewBox="0 0 400 420" aria-hidden="true"><rect x="56" y="196" width="288" height="204" rx="22" fill="#FF9F5A"/>' +
        '<g fill="#FFC08F"><circle cx="100" cy="250" r="9"/><circle cx="142" cy="300" r="9"/><circle cx="98" cy="350" r="9"/><circle cx="258" cy="262" r="9"/><circle cx="306" cy="306" r="9"/><circle cx="262" cy="356" r="9"/></g>' +
        '<rect x="174" y="196" width="52" height="204" fill="#E5527A"/><rect x="56" y="196" width="288" height="22" fill="#3A1C2A" opacity=".12"/>' +
        '<g transform="rotate(-5 200 170)"><rect x="36" y="140" width="328" height="66" rx="18" fill="#FFB27A"/><rect x="172" y="140" width="56" height="66" fill="#F06C90"/>' +
        '<path d="M200 138C150 142 84 124 92 78c7-38 78-28 108 60z" fill="#E5527A"/><path d="M200 138c50 4 116-14 108-60-7-38-78-28-108 60z" fill="#E5527A"/>' +
        '<path d="M196 130c-34-4-74-14-70-38 4-20 46-10 70 38zM204 130c34-4 74-14 70-38-4-20-46-10-70 38z" fill="#B93860"/><rect x="178" y="112" width="44" height="40" rx="14" fill="#F06C90"/></g></svg>';
    var HEART = '<svg viewBox="0 0 64 64"><path d="M32 53S10 40 10 25.5C10 17.5 16 13 21.5 13 26 13 30 15.5 32 19.5 34 15.5 38 13 42.5 13 48 13 54 17.5 54 25.5 54 40 32 53 32 53z" fill="#E5527A" stroke="#fff" stroke-width="6" stroke-linejoin="round" paint-order="stroke"/></svg>';
    var BALLOON = '<svg viewBox="0 0 64 96"><path d="M32 58c-4 12 6 20-1 34" fill="none" stroke="#B9A0D8" stroke-width="2.5" stroke-linecap="round"/><path d="M27 61l5-7 5 7z" fill="#8A62D6"/><ellipse cx="32" cy="30" rx="23" ry="27" fill="#A583E6" stroke="#fff" stroke-width="4"/><path d="M20 22c2-6 6-9 11-10" fill="none" stroke="#E5D8FB" stroke-width="4" stroke-linecap="round"/></svg>';
    var SPARK = '<svg viewBox="0 0 64 64"><path d="M32 4c3 17 11 25 28 28-17 3-25 11-28 28-3-17-11-25-28-28 17-3 25-11 28-28z" fill="#FFC845" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/></svg>';

    // Background silhouettes.
    var MOTIFS = [
        '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M6 20h52v12H6zM10 35h44v25H10z"/><path d="M32 19C22 19 13 16 15 8c2-7 13-5 17 11C36 3 47 1 49 8c2 8-7 11-17 11z"/><path d="M32 21v39" stroke="var(--cut)" fill="none" stroke-width="3.5" stroke-linecap="round"/></svg>',
        '<svg viewBox="0 0 64 90"><ellipse cx="32" cy="30" rx="25" ry="29" fill="currentColor"/><path d="M26 65l6-8 6 8z" fill="currentColor"/><path d="M32 64c-5 9 6 14 0 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>',
        '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M32 56S7 41 7 24.5C7 15 14 9 21 9c5 0 9 3 11 7.5C34 12 38 9 43 9c7 0 14 6 14 15.5C57 41 32 56 32 56z"/></svg>',
        '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12l6 9M48 8l-5 10M8 38l11-1M54 32l-9 5M20 56l4-10M46 56l-4-9"/></svg>',
        '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M10 34h44v24H10z"/><path d="M6 34c0-6 5-10 26-10s26 4 26 10c0 5-7 5-8.7 1-2 5-7 5-8.7 0-2 5-7 5-8.6 0-2 5-7 5-8.7 0-2 5-7 5-8.7 0C13 39 6 39 6 34z"/><path d="M30 12h4v12h-4zM32 2c4 4 4 8 0 9-4-1-4-5 0-9z"/></svg>'
    ];

    window.if22Showcase.show('giftie', {
        motifs: MOTIFS,
        order: ['features', 'extras', 'faq'],
        hero: {
            meta: T('iPhone için', 'For iPhone'),
            title: T(['Doğru hediyeyi bulmak', 'artık kolay.'], ['Finding the right gift,', 'made easy.']),
            art: function () { return '<div class="gf-gift">' + GIFT + '</div>'; },
            decor: function (lang) {
                var en = lang === 'en';
                return sticker(HEART, 'left:3%;top:22%;width:13%') + sticker(BALLOON, 'right:1%;top:0;width:16%') + sticker(SPARK, 'left:14%;top:2%;width:10%') +
                    '<div class="gf-tag" style="--k:#E5527A;left:-1%;bottom:15%;rotate:-5deg">' + (en ? 'For my best friend' : 'En yakın arkadaşıma') + '</div>' +
                    '<div class="gf-tag" style="--k:#2FA58D;right:-1%;bottom:33%;rotate:4deg">' + (en ? 'Loves coffee' : 'Kahveyi çok sever') + '</div>';
            }
        },
        features: {
            title: T('"Ne alsam?" derdine son', 'No more "what should I get them?"'),
            sub: T('Kimi mutlu etmek istediğini söyle, fikirler gelsin.', 'Say who you want to make happy and the ideas will come.'),
            items: [
                { icon: icon('<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>'), title: T('Onu anlat', 'Tell us about them'),
                    text: T('Yaşını ve nelerden hoşlandığını yaz.', 'Add their age and what they enjoy.') },
                { icon: icon('<path d="M12 3c1.5 6 4 8 9 9-5 1-7.5 3-9 9-1.5-6-4-8-9-9 5-1 7.5-3 9-9z"/>'), title: T('Fikirleri gör', 'See the ideas'),
                    text: T('Yapay zekâ o kişiye özel hediye önerileri hazırlasın.', 'AI puts together gift ideas made for that person.') },
                { icon: icon('<rect x="4" y="9.5" width="16" height="11" rx="2"/><path d="M3 9.5h18M12 9.5v11M12 9.5C9 9.5 7 8 7.5 6S11 4.5 12 9.5zM12 9.5c3 0 5-1.5 4.5-3.5S13 4.5 12 9.5z"/>'), title: T('Mutlu et', 'Make their day'),
                    text: T('İçine sineni seç, gerisi paketlemek.', 'Pick the one that feels right. All that is left is the wrapping.') }
            ]
        },
        extras: [{
            title: T('Neyi sever?', 'What do they love?'),
            sub: T('Bir ilgi alanı seç, kutulara dokunup fikirleri aç. Bunlar örnektir.', 'Pick an interest, then tap the boxes to unwrap the ideas. These are samples.'),
            html: function (lang) {
                return '<div class="gf-pick"><div class="sc-chips">' + INTERESTS.map(function (x, i) {
                    return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === chosen) + '">' + x.name[lang] + '</button>';
                }).join('') + '</div><ul class="gf-ideas"></ul></div>';
            },
            mount: function (el, lang) {
                function show(i) {
                    chosen = i;
                    el.querySelector('.gf-ideas').innerHTML = INTERESTS[i].ideas[lang].map(function (x) {
                        return '<li><button type="button" aria-expanded="false"><i class="gf-lid" aria-hidden="true"></i><span class="gf-ask">' + (lang === 'en' ? 'Open' : 'Aç') +
                            '</span><span class="gf-idea" aria-live="polite"></span></button></li>';
                    }).join('');
                }
                // A box keeps its idea to itself until it is opened.
                el.querySelector('.gf-ideas').addEventListener('click', function (e) {
                    var box = e.target.closest('button');
                    if (!box || box.getAttribute('aria-expanded') === 'true') return;
                    var n = [].indexOf.call(this.children, box.parentNode);
                    box.setAttribute('aria-expanded', 'true');
                    box.querySelector('.gf-idea').textContent = INTERESTS[chosen].ideas[lang][n];
                });
                S.chooser(el.querySelector('.sc-chips'), show);
                show(chosen);
            }
        }],
        final: {
            title: T('Sıradaki doğum günü kimin?', 'Whose birthday is next?'),
            sub: T('Giftie çok yakında geliyor.', 'Giftie is coming very soon.'),
            art: function () { return '<div style="width:150px;margin:0 auto 20px" aria-hidden="true">' + GIFT + '</div>'; }
        }
    });
}());
