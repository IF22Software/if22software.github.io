/* Pairplot page content. */
(function () {
    'use strict';

    var S = window.if22Showcase, T = S.text, icon = S.icon;

    var PARTNER_SCORE = 5;
    var myScore = 0;

    var LOCK = icon('<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2"/>');
    var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.8l2.8 5.8 6.4.9-4.6 4.4 1.1 6.3L12 17.2l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z"/></svg>';

    function seat(x, color, shade) {
        return '<rect x="' + (x - 14) + '" y="296" width="34" height="92" rx="17" fill="' + shade + '"/><rect x="' + (x + 146) + '" y="296" width="34" height="92" rx="17" fill="' + shade + '"/>' +
            '<path d="M' + x + ' 372V218a56 56 0 0 1 56-56h54a56 56 0 0 1 56 56v154z" fill="' + color + '"/><rect x="' + (x + 6) + '" y="330" width="154" height="62" rx="20" fill="' + shade + '"/>' +
            '<path d="M' + (x + 26) + ' 392v28M' + (x + 140) + ' 392v28" stroke="#1D1613" stroke-width="12" stroke-linecap="round"/>';
    }
    var SCENE = '<svg viewBox="0 0 500 500" aria-hidden="true"><defs><linearGradient id="ppBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9B5" stop-opacity=".95"/><stop offset="1" stop-color="#FFE9B5" stop-opacity="0"/></linearGradient></defs>' +
        '<rect x="20" y="24" width="460" height="430" rx="44" fill="#1D1613"/><path d="M216 60h68l150 330H66z" fill="url(#ppBeam)" opacity=".5"/><circle cx="250" cy="60" r="20" fill="#FFE9B5"/>' +
        '<path d="M20 412h460v0a42 42 0 0 1-42 42H62a42 42 0 0 1-42-42z" fill="#33251E"/>' + seat(72, '#D03A26', '#A22A1A') + seat(262, '#F0B53A', '#C98F1C') +
        '<path d="M224 292h52l-7 78h-38z" fill="#fff"/><path d="M234 292h9l-2 78h-7zM257 292h9l-6 78h-7z" fill="#D03A26"/>' +
        '<g fill="#FFF3CF"><circle cx="230" cy="286" r="12"/><circle cx="247" cy="278" r="14"/><circle cx="266" cy="285" r="12"/><circle cx="256" cy="268" r="10"/></g></svg>';

    // Background silhouettes.
    var MOTIFS = [
        '<svg viewBox="0 0 64 64"><path fill="currentColor" fill-rule="evenodd" d="M32 4a28 28 0 1 0 0 56 28 28 0 0 0 0-56zm0 7.5a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM18.5 25a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm27 0a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM32 38.5a7 7 0 1 1 0 14 7 7 0 0 1 0-14z"/></svg>',
        '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M6 26h52v28a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z"/><path d="M5 14L54 4l2.5 11L7 24z"/><path d="M19 11l6 9M33 8l6 9" stroke="var(--cut)" fill="none" stroke-width="3.5" stroke-linecap="round"/></svg>',
        '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M12 27h40l-6 33H18z"/><circle cx="18" cy="20" r="8"/><circle cx="30" cy="13" r="9"/><circle cx="43" cy="17" r="9"/><path d="M26 31l2 25M38 31l-2 25" stroke="var(--cut)" fill="none" stroke-width="3.5" stroke-linecap="round"/></svg>',
        '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M4 16h56v10a6 6 0 0 0 0 12v10H4V38a6 6 0 0 0 0-12z"/><path d="M41 21v4M41 30v4M41 39v4" stroke="var(--cut)" fill="none" stroke-width="3.5" stroke-linecap="round"/></svg>'
    ];

    window.if22Showcase.show('pairplot', {
        motifs: MOTIFS,
        order: ['extras', 'features', 'faq'],
        hero: {
            meta: T('iPhone ve Android için', 'For iPhone and Android'),
            title: T(['İki koltuk,', 'tek seans.'], ['Two seats,', 'one screening.']),
            notes: T(['Reklam yok', 'Yalnızca ikiniz için'], ['No ads', 'Just for the two of you']),
            art: function () { return '<div class="pp-scene">' + SCENE + '</div>'; },
            decor: function (lang) {
                var en = lang === 'en';
                return '<div class="pp-ticket" style="--tone:#F0B53A;right:-1%;top:4%;rotate:7deg">' + (en ? 'Tonight' : 'Bu akşam') + '<small>' + (en ? 'Row 1, seats 1 and 2' : '1. sıra, 1 ve 2 numara') + '</small></div>' +
                    '<div class="pp-ticket" style="--tone:#F4CFC4;left:-2%;bottom:5%;rotate:-5deg">' + (en ? 'Added to your list' : 'Listenize eklendi') + '<small>' + (en ? 'You both see it now' : 'Artık ikiniz de görüyorsunuz') + '</small></div>';
            }
        },
        features: {
            title: T('"Ne izlesek?" bitti', 'No more "what should we watch?"'),
            sub: T('Ortak listeniz hep hazır, hep güncel.', 'Your shared list is always ready and up to date.'),
            items: [
                { icon: icon('<path d="M4 9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1.5a1.5 1.5 0 0 0 0 3V15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1.5a1.5 1.5 0 0 0 0-3zM14 7v2M14 11v2M14 15v2"/>'), title: T('Kodla eşleş', 'Pair with a code'),
                    text: T('6 haneli davet kodunu gönder, partnerin girsin. Hepsi bu.', 'Send a 6-digit invite code and have your partner enter it. That is all.') },
                { icon: icon('<path d="M4 6.5h10M4 12h10M4 17.5h6M18 10v8M14 14h8"/>'), title: T('Tek ortak liste', 'One shared list'),
                    text: T('Biriniz ne eklerse diğeri anında görür.', 'Whatever one of you adds, the other sees instantly.') },
                { icon: LOCK, title: T('Gizli puanlar', 'Hidden scores'),
                    text: T('Puanlar ikiniz de verene kadar kapalı kalır. Kimse kimseden etkilenmez.', 'Scores stay closed until you have both rated, so nobody sways anybody.') },
                { icon: icon('<rect x="3.5" y="5" width="17" height="12" rx="2.5"/><path d="M8 21h8M7.5 13.5v-3M12 13.5v-5M16.5 13.5v-2"/>'), title: T('Kim hangi bölümde?', 'Who is on which episode?'),
                    text: T('Dizide nerede kaldığınızı görün. Gizlice ileri gitmek yok.', 'See where each of you is in a series. No sneaking ahead.') },
                { icon: icon('<path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1"/>'), title: T('Bağlantıdan ekle', 'Add from a link'),
                    text: T('Bir film bağlantısını Pairplot ile paylaş, listeye eklensin.', 'Share a film link with Pairplot and it goes on the list.') },
                { icon: icon('<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="16" height="7" rx="2"/>'), title: T('Ana ekran widget\'ı', 'Home Screen widget'),
                    text: T('Sırada ne olduğunu uygulamayı açmadan gör.', 'See what is up next without opening the app.') }
            ]
        },
        extras: [{
            title: T('Önce sen puanla', 'You rate first'),
            sub: T('Partnerin puanını çoktan verdi. Görmek için yıldızlara dokun.', 'Your partner has already rated. Tap the stars to see their score.'),
            html: function (lang) {
                var en = lang === 'en';
                return '<div class="pp-reveal"><h3>' + (en ? 'The Friday night film' : 'Cuma gecesi filmi') + '</h3><p data-status aria-live="polite"></p>' +
                    '<div class="pp-seats"><div class="pp-seat" style="--tone:#E8604C"><span>' + (en ? 'You' : 'Sen') + '</span><b data-seat="me"></b></div>' +
                    '<div class="pp-seat" style="--tone:#F0B53A"><span>' + (en ? 'Your partner' : 'Partnerin') + '</span><b data-seat="partner"></b></div></div>' +
                    '<div class="pp-stars">' + [1, 2, 3, 4, 5].map(function (n) {
                        return '<button type="button" data-n="' + n + '" aria-label="' + (en ? n + ' out of 5' : '5 üzerinden ' + n) + '">' + STAR + '</button>';
                    }).join('') + '</div></div>';
            },
            mount: function (el, lang) {
                var en = lang === 'en';
                var me = el.querySelector('[data-seat="me"]'), partner = el.querySelector('[data-seat="partner"]');
                function status() {
                    if (!myScore) return en ? 'Your partner\'s score is locked.' : 'Partnerinin puanı kilitli.';
                    if (myScore === PARTNER_SCORE) return en ? 'Same score. A perfect pair!' : 'Aynı puan. Tam uyum!';
                    if (PARTNER_SCORE - myScore === 1) return en ? 'So close!' : 'Neredeyse aynı!';
                    return en ? 'This one needs a talk.' : 'Bunu bir konuşmanız lazım.';
                }
                function draw() {
                    me.innerHTML = myScore || '?';
                    partner.innerHTML = myScore ? PARTNER_SCORE : LOCK;
                    partner.classList.toggle('open', !!myScore);
                    el.querySelector('[data-status]').textContent = status();
                    el.querySelectorAll('.pp-stars button').forEach(function (b) { b.classList.toggle('on', +b.dataset.n <= myScore); });
                }
                el.querySelector('.pp-stars').addEventListener('click', function (e) {
                    var b = e.target.closest('button');
                    if (!b) return;
                    myScore = +b.dataset.n;
                    draw();
                });
                draw();
            }
        }],
        faq: {
            title: T('Merak edilenler', 'Good to know'),
            items: [
                { q: T('Ne zaman çıkıyor?', 'When is it coming out?'),
                    a: T('Çok yakında App Store ve Google Play\'de.', 'Very soon, on the App Store and Google Play.') },
                { q: T('Partnerim iPhone, ben Android kullanıyorum. Olur mu?', 'My partner has an iPhone and I have an Android phone. Will it work?'),
                    a: T('Evet. Pairplot iki platformda da çalışır, listeniz ortaktır.', 'Yes. Pairplot works on both and you share the same list.') },
                { q: T('Listemizi başkası görebilir mi?', 'Can anyone else see our list?'),
                    a: T('Hayır. Listeniz, puanlarınız ve ilerlemeniz diğer kullanıcılara kapalıdır.', 'No. Your list, scores and progress are not visible to other users.') },
                { q: T('Eşleşmeyi bitirirsem liste silinir mi?', 'If I end the pairing, is the list deleted?'),
                    a: T('Hayır, ortak listeniz arşivlenir.', 'No, your shared list is archived.') },
                { q: T('Film bilgileri nereden geliyor?', 'Where does the film information come from?'),
                    a: T('The Movie Database\'den (TMDB). Pairplot TMDB API\'sini kullanır ancak TMDB tarafından onaylanmış ya da sertifikalandırılmış değildir.', 'From The Movie Database. This application uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB.') }
            ]
        },
        final: {
            title: T('Yanındaki koltuk dolu mu?', 'Is the seat next to you taken?'),
            sub: T('Mısırı hazırlayın, az kaldı.', 'Get the popcorn ready, it will not be long.')
        }
    });
}());
