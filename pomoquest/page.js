/* PomoQuest page content. The avatar is drawn on a 20×24 pixel grid. */
(function () {
    'use strict';

    var S = window.if22Showcase, T = S.text, icon = S.icon, sticker = S.sticker;

    var SKIN = '#F6C9A0', DARK = '#2A1F45', HAIR = '#5A3A2B', GOLD = '#FFC845';
    // Each layer is a list of [x, y, width, height, color].
    var FACE = [[6, 8, 8, 7, SKIN], [5, 10, 1, 2, SKIN], [14, 10, 1, 2, SKIN], [8, 10, 1, 2, DARK], [11, 10, 1, 2, DARK], [7, 12, 1, 1, '#F09A8A'], [12, 12, 1, 1, '#F09A8A'], [9, 13, 2, 1, '#B5524A']];
    var BALD = [[6, 7, 8, 1, HAIR], [5, 8, 2, 2, HAIR], [7, 8, 6, 1, HAIR], [13, 8, 2, 2, HAIR]];
    var LEGS = [[7, 21, 2, 2, '#3A4A7A'], [11, 21, 2, 2, '#3A4A7A'], [6, 23, 3, 1, DARK], [11, 23, 3, 1, DARK]];
    var HATS = [
        { name: T('Şapkasız', 'No hat'), px: BALD },
        { name: T('Mezuniyet kepi', 'Graduation cap'), px: BALD.concat([[3, 5, 14, 2, '#3A3F63'], [6, 4, 8, 1, '#4C5280'], [6, 7, 8, 1, '#2C3050'], [16, 6, 1, 4, GOLD], [15, 10, 2, 1, GOLD]]) },
        { name: T('Ninja maskesi', 'Ninja mask'), px: [[5, 7, 10, 3, '#2F3350'], [5, 12, 10, 3, '#2F3350'], [5, 8, 10, 1, '#E5484D'], [15, 8, 2, 1, '#E5484D'], [16, 9, 2, 1, '#E5484D']] },
        { name: T('Büyücü şapkası', 'Wizard hat'), px: [[3, 7, 14, 1, '#4D2E9C'], [5, 6, 10, 1, GOLD], [6, 4, 8, 2, '#6B45C9'], [7, 2, 6, 2, '#6B45C9'], [9, 1, 4, 1, '#6B45C9'], [11, 0, 3, 1, '#6B45C9'], [8, 4, 2, 1, GOLD], [5, 8, 1, 3, HAIR], [14, 8, 1, 3, HAIR]] }
    ];
    var OUTFITS = [
        { name: T('Günlük', 'Casual'), px: LEGS.concat([[6, 15, 8, 6, '#3FC7BA'], [4, 15, 2, 4, '#3FC7BA'], [14, 15, 2, 4, '#3FC7BA'], [4, 19, 2, 1, SKIN], [14, 19, 2, 1, SKIN], [9, 15, 2, 1, SKIN], [6, 18, 8, 1, '#E9FBF8']]) },
        { name: T('Ninja', 'Ninja'), px: [[7, 21, 2, 2, '#23263D'], [11, 21, 2, 2, '#23263D'], [6, 23, 3, 1, '#16182B'], [11, 23, 3, 1, '#16182B'], [6, 15, 8, 6, '#2F3350'], [4, 15, 2, 5, '#2F3350'], [14, 15, 2, 5, '#2F3350'], [6, 19, 8, 1, '#E5484D'], [12, 20, 1, 2, '#E5484D'], [9, 15, 2, 2, '#454A70']] },
        { name: T('Büyücü cübbesi', 'Wizard robe'), px: [[6, 15, 8, 3, '#6B45C9'], [5, 18, 10, 3, '#6B45C9'], [4, 21, 12, 2, '#6B45C9'], [4, 23, 12, 1, GOLD], [4, 15, 2, 3, '#7F5BE0'], [14, 15, 2, 3, '#7F5BE0'], [3, 18, 2, 2, '#7F5BE0'], [15, 18, 2, 2, '#7F5BE0'], [3, 20, 1, 1, SKIN], [16, 20, 1, 1, SKIN], [9, 15, 2, 8, '#4D2E9C'], [6, 18, 8, 1, GOLD]] }
    ];
    var chosen = { hat: 3, outfit: 2 };

    function pixels(list) {
        return list.map(function (p) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="' + p[2] + '" height="' + p[3] + '" fill="' + p[4] + '"/>'; }).join('');
    }
    function avatar(hat, outfit) {
        return '<svg viewBox="2 0 16 24" shape-rendering="crispEdges" aria-hidden="true">' + pixels(OUTFITS[outfit].px) + pixels(FACE) + pixels(HATS[hat].px) + '</svg>';
    }
    function chips(kind, list, lang) {
        return '<div class="sc-chips" data-kind="' + kind + '">' + list.map(function (x, i) {
            return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === chosen[kind]) + '">' + x.name[lang] + '</button>';
        }).join('') + '</div>';
    }

    var COIN = '<svg viewBox="0 0 12 12" shape-rendering="crispEdges">' + pixels([[3, 0, 6, 12, '#E09A12'], [1, 1, 10, 10, '#E09A12'], [0, 3, 12, 6, '#E09A12'], [3, 1, 6, 10, GOLD], [2, 2, 8, 8, GOLD], [1, 3, 10, 6, GOLD], [5, 3, 2, 6, '#FFF0B8']]) + '</svg>';
    var HEART = '<svg viewBox="0 0 13 12" shape-rendering="crispEdges">' + pixels([[1, 1, 5, 6, '#F06A8A'], [7, 1, 5, 6, '#F06A8A'], [0, 2, 13, 4, '#F06A8A'], [2, 6, 9, 2, '#F06A8A'], [3, 8, 7, 1, '#F06A8A'], [4, 9, 5, 1, '#F06A8A'], [5, 10, 3, 1, '#F06A8A'], [2, 3, 2, 1, '#FFD3DD'], [2, 4, 1, 1, '#FFD3DD']]) + '</svg>';
    var STAR = '<svg viewBox="0 0 13 13" shape-rendering="crispEdges">' + pixels([[6, 0, 1, 13, GOLD], [5, 2, 3, 9, GOLD], [4, 4, 5, 5, GOLD], [2, 5, 9, 3, GOLD], [0, 6, 13, 1, GOLD], [6, 4, 1, 3, '#FFF0B8']]) + '</svg>';

    // Background silhouettes.
    var MOTIFS = [
        '<svg viewBox="0 0 13 13" fill="currentColor" shape-rendering="crispEdges"><rect x="1" y="1" width="5" height="6"/><rect x="7" y="1" width="5" height="6"/><rect x="0" y="2" width="13" height="4"/><rect x="2" y="6" width="9" height="2"/><rect x="3" y="8" width="7" height="1"/><rect x="4" y="9" width="5" height="1"/><rect x="5" y="10" width="3" height="1"/></svg>',
        '<svg viewBox="0 0 13 13" fill="currentColor" shape-rendering="crispEdges"><rect x="6" y="0" width="1" height="13"/><rect x="5" y="2" width="3" height="9"/><rect x="4" y="4" width="5" height="5"/><rect x="2" y="5" width="9" height="3"/><rect x="0" y="6" width="13" height="1"/></svg>',
        '<svg viewBox="0 0 14 14" fill="currentColor" shape-rendering="crispEdges"><rect x="6" y="0" width="2" height="2"/><rect x="3" y="2" width="8" height="1"/><rect x="5" y="3" width="4" height="1"/><rect x="3" y="4" width="1" height="1"/><rect x="10" y="4" width="1" height="1"/><rect x="2" y="5" width="3" height="1"/><rect x="9" y="5" width="3" height="1"/><rect x="1" y="6" width="12" height="5"/><rect x="2" y="11" width="10" height="1"/><rect x="3" y="12" width="8" height="1"/><rect x="6" y="4" width="2" height="2"/><rect x="5" y="5" width="4" height="1"/></svg>',
        '<svg viewBox="0 0 13 13" fill="currentColor" shape-rendering="crispEdges"><rect x="10" y="0" width="3" height="1"/><rect x="9" y="1" width="4" height="1"/><rect x="8" y="2" width="4" height="1"/><rect x="7" y="3" width="4" height="1"/><rect x="6" y="4" width="4" height="1"/><rect x="5" y="5" width="4" height="1"/><rect x="4" y="6" width="4" height="1"/><rect x="1" y="6" width="2" height="2"/><rect x="2" y="7" width="5" height="1"/><rect x="2" y="8" width="4" height="1"/><rect x="3" y="9" width="2" height="2"/><rect x="5" y="9" width="2" height="1"/><rect x="1" y="10" width="2" height="1"/><rect x="0" y="11" width="2" height="2"/></svg>'
    ];

    window.if22Showcase.show('pomoquest', {
        motifs: MOTIFS,
        order: ['features', 'extras', 'screens', 'faq'],
        hero: {
            layout: 'flip',
            meta: T('iPhone ve iPad için', 'For iPhone and iPad'),
            title: T(['Odaklanmak', 'bir maceraya dönüşüyor.'], ['Focusing turns', 'into an adventure.']),
            notes: T(['Ücretsiz başla', '25, 45 ve 60 dakikalık seanslar'], ['Free to start', '25, 45 and 60 minute sessions']),
            shots: ['avatar', 'focus'],
            decor: function () {
                return sticker(COIN, 'left:1%;top:4%;width:12%') + sticker(HEART, 'right:-1%;top:36%;width:11%') + sticker(STAR, 'left:46%;bottom:1%;width:11%') +
                    '<div class="pq-reward" style="left:-2%;bottom:20%;rotate:-4deg">' + STAR + '+120 XP</div>' +
                    '<div class="pq-reward" style="left:4%;bottom:9%;rotate:3deg">' + COIN + '+25 coin</div>';
            }
        },
        features: {
            title: T('Her seans seni güçlendirir', 'Every session makes you stronger'),
            sub: T('Zamanlayıcıyı başlat, odaklan, ödülünü topla.', 'Start the timer, focus, collect your reward.'),
            items: [
                { icon: icon('<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M9.5 2.5h5M12 2.5v3"/>'), title: T('Pomodoro zamanlayıcı', 'Pomodoro timer'),
                    text: T('25, 45 ya da 60 dakika. Süren kilit ekranında ve ana ekranında da görünür.', '25, 45 or 60 minutes. Your timer also shows on the Lock Screen and Home Screen.') },
                { icon: icon('<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>'), title: T('XP ve seviyeler', 'XP and levels'),
                    text: T('Tamamladığın her seans XP ve coin kazandırır, seni sonraki seviyeye taşır.', 'Each session you finish earns XP and coins and moves you closer to the next level.') },
                { icon: icon('<path d="M4 6h16M4 6v12.5h16V6M8 3.5V6M16 3.5V6M8.5 12.5l2.5 2.5 4.5-4.5"/>'), title: T('Günlük görevler', 'Daily quests'),
                    text: T('Her gün 3 yeni görev, her hafta yeni bir meydan okuma.', 'Three new quests every day and a new challenge every week.') },
                { icon: icon('<path d="M12 3l7.5 3v5.5c0 4.5-3 8-7.5 9.5-4.5-1.5-7.5-5-7.5-9.5V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>'), title: T('Seri koruması', 'Streak shield'),
                    text: T('Günlük serini kur. Bir gün kaçırırsan kalkanın serini korur.', 'Build a daily streak. If you miss a day, your shield keeps it safe.') },
                { icon: icon('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3.5" y="13.5" width="4" height="6" rx="1.8"/><rect x="16.5" y="13.5" width="4" height="6" rx="1.8"/>'), title: T('Ortam sesleri', 'Ambient sounds'),
                    text: T('Yağmur, kafe ya da lo-fi. Dış sesleri kapat, işine dön.', 'Rain, a café or lo-fi. Shut out the noise and get back to work.') },
                { icon: icon('<path d="M5 20V11M12 20V4M19 20v-6"/>'), title: T('Haftalık istatistik', 'Weekly stats'),
                    text: T('Ne kadar ve neye odaklandığını grafikte gör.', 'See how long you focused, and on what, in one chart.') }
            ]
        },
        screens: {
            title: T('Oyuna göz at', 'Take a look inside'),
            items: [
                { img: 'focus', caption: T('Odaklanma', 'Focus') },
                { img: 'reward', caption: T('Seans ödülü', 'Session reward') },
                { img: 'avatar', caption: T('Avatarın', 'Your avatar') },
                { img: 'stats', caption: T('İstatistikler', 'Statistics') },
                { img: 'badges', caption: T('Rozetler', 'Badges') },
                { img: 'shop', caption: T('Mağaza', 'Shop') }
            ]
        },
        extras: [{
            title: T('Kahramanını giydir', 'Dress your hero'),
            sub: T('Burada hepsi açık. Uygulamada odaklandıkça kazanırsın.', 'Everything is unlocked here. In the app you earn it by focusing.'),
            html: function (lang) {
                var en = lang === 'en';
                return '<div class="sc-duo"><div class="pq-room"><span class="pq-name">' + (en ? 'Focus master' : 'Odaklanma ustası') + '</span><div class="pq-hero">' + avatar(chosen.hat, chosen.outfit) + '</div></div>' +
                    '<div class="sc-panel pq-pick"><div><p class="sc-label">' + (en ? 'Hat' : 'Şapka') + '</p>' + chips('hat', HATS, lang) + '</div>' +
                    '<div><p class="sc-label">' + (en ? 'Outfit' : 'Kıyafet') + '</p>' + chips('outfit', OUTFITS, lang) + '</div></div></div>';
            },
            mount: function (el) {
                el.querySelectorAll('.sc-chips').forEach(function (row) {
                    S.chooser(row, function (i) {
                        chosen[row.dataset.kind] = i;
                        el.querySelector('.pq-hero').innerHTML = avatar(chosen.hat, chosen.outfit);
                    });
                });
            }
        }],
        faq: {
            title: T('Merak edilenler', 'Good to know'),
            items: [
                { q: T('Pomodoro tekniği nedir?', 'What is the Pomodoro technique?'),
                    a: T('Belirli bir süre tek bir işe odaklanıp ardından kısa bir mola vermektir. PomoQuest her seansın sonunda seni molaya yönlendirir.', 'You focus on one thing for a set time, then take a short break. PomoQuest sends you on a break at the end of each session.') },
                { q: T('PomoQuest ücretli mi?', 'Is PomoQuest free?'),
                    a: T('Ücretsiz indirip oynayabilirsin. Reklamsız kullanım için tek seferlik bir satın alma var.', 'It is free to download and play. A one-time purchase removes the ads.') },
                { q: T('Coinleri nerede kullanıyorum?', 'What are coins for?'),
                    a: T('Mağazada şapka, kıyafet ve tema almak ya da sandık açmak için.', 'For hats, outfits and themes in the shop, or for opening chests.') },
                { q: T('Hangi cihazlarda çalışıyor?', 'Which devices does it work on?'),
                    a: T('iOS 17 veya üzeri yüklü iPhone ve iPad\'lerde.', 'iPhone and iPad with iOS 17 or later.') }
            ]
        },
        final: {
            title: T('Maceran 25 dakika uzakta', 'Your adventure is 25 minutes away'),
            sub: T('İlk seansını başlat, ilk XP\'ni kazan.', 'Start your first session and earn your first XP.')
        }
    });
}());
