/* Net Sayacım page content. */
(function () {
    'use strict';

    var S = window.if22Showcase, T = S.text, icon = S.icon, sticker = S.sticker;

    // TYT: questions per subject; four wrong answers cancel one right answer.
    var WRONG_PENALTY = 0.25;
    var TYT = [
        { tr: 'Türkçe', en: 'Turkish', count: 40, right: 32, wrong: 5 },
        { tr: 'Sosyal', en: 'Social studies', count: 20, right: 15, wrong: 3 },
        { tr: 'Matematik', en: 'Maths', count: 40, right: 30, wrong: 4 },
        { tr: 'Fen', en: 'Science', count: 20, right: 14, wrong: 2 }
    ];

    function net(s) { return s.right - s.wrong * WRONG_PENALTY; }
    function format(n, lang) { return n.toLocaleString(lang === 'en' ? 'en-GB' : 'tr-TR', { minimumFractionDigits: 2 }); }

    var TICK = '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" fill="#18A566" stroke="#fff" stroke-width="5"/><path d="M20 33l8.5 8.5L45 25" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var FLAME = '<svg viewBox="0 0 64 64"><path d="M34 6c3 10 17 16 17 32a19 19 0 0 1-38 1c0-8 5-12 7-19 4 2 5 5 6 8 5-6 8-13 8-22z" fill="#F0872B" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke"/><path d="M33 34c2 5 8 7 8 13a9 9 0 0 1-18 0c0-6 7-7 10-13z" fill="#FFD27A"/></svg>';
    var PENCIL = '<svg viewBox="0 0 64 64"><g transform="rotate(40 32 32)" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><path d="M25 14h14v32l-7 12-7-12z" fill="#FFCB3D"/><path d="M25 6h14v8H25z" fill="#EF7B8E"/></g><g transform="rotate(40 32 32)"><path d="M25 46h14l-7 12z" fill="#F6E3C5"/><path d="M29.7 54h4.6L32 58z" fill="#1E1F3B"/></g></svg>';

    // Filled-in answers of the sheet behind the phone.
    var ANSWERS = 'BDACEABDCEADBECABDCEABDC';
    function options(answer) {
        return 'ABCDE'.split('').map(function (o) { return '<i' + (o === answer ? ' class="on"' : '') + '>' + o + '</i>'; }).join('');
    }

    // Background silhouettes.
    var MOTIFS = [
        '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M8 56l5-17L43 9a6 6 0 0 1 9 0l3 3a6 6 0 0 1 0 9L25 51z"/><path d="M37 16l11 11" stroke="var(--cut)" fill="none" stroke-width="3.5" stroke-linecap="round"/></svg>',
        '<svg viewBox="0 0 92 40"><g fill="none" stroke="currentColor" stroke-width="5"><circle cx="16" cy="20" r="11"/><circle cx="76" cy="20" r="11"/></g><circle cx="46" cy="20" r="13.5" fill="currentColor"/></svg>',
        '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 36h9l9 18L38 10h20"/></svg>',
        '<svg viewBox="0 0 64 64"><path fill="currentColor" fill-rule="evenodd" d="M8 6v52h52zM18 30l18 18H18z"/></svg>',
        '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 34l15 15L54 17"/></svg>'
    ];

    window.if22Showcase.show('netsayacim', {
        motifs: MOTIFS,
        order: ['extras', 'features', 'screens', 'faq'],
        hero: {
            meta: T('iPhone, iPad ve Android için', 'For iPhone, iPad and Android'),
            title: T(['Netlerini', 'tek bakışta gör.'], ['Your scores,', 'at a glance.']),
            notes: T(['Ücretsiz başla', 'TYT, AYT, KPSS, ALES'], ['Free to start', 'TYT, AYT, KPSS, ALES']),
            // The strip on the cover of an exam booklet.
            scene: function (lang) {
                var en = lang === 'en';
                return '<div class="ns-cover" aria-hidden="true"><b>A</b><span>' + (en ? 'TYT practice exam' : 'TYT deneme sınavı') + '</span><span>' +
                    (en ? '120 questions' : '120 soru') + '</span><span>' + (en ? '165 minutes' : '165 dakika') + '</span></div>';
            },
            art: function () {
                return '<div class="ns-sheet" aria-hidden="true">' + ANSWERS.split('').map(function (a, i) {
                    return '<p><b>' + (i + 1) + '</b>' + options(a) + '</p>';
                }).join('') + '</div><div class="sc-device phone front"><img src="netsayacim/screens/home.jpg" alt="Net Sayacım"></div>';
            },
            decor: function (lang) {
                return sticker(TICK, 'left:-3%;top:-3%;width:13%') + sticker(PENCIL, 'right:-1%;bottom:10%;width:15%') +
                    sticker(FLAME, 'right:-3%;top:10%;width:11%') +
                    '<div class="ns-chip" style="left:-2%;bottom:17%;rotate:-4deg"><b>101,25</b>' + (lang === 'en' ? 'best score' : 'en yüksek net') + '</div>';
            }
        },
        features: {
            extra: function (i) { return '<span class="ns-options" aria-hidden="true">' + options('CAEBDA'[i]) + '</span>'; },
            title: T('Hesabı biz yapalım, sen çalış', 'We do the maths, you do the studying'),
            sub: T('Deneme sonucundan eksik konuna kadar hepsi bir arada.', 'From exam results to weak topics, all in one place.'),
            items: [
                { icon: icon('<rect x="5" y="3.5" width="14" height="17" rx="3"/><path d="M9 8.5h6M9 12.5h6M9 16.5h3"/>'),
                    title: T('Ders ders deneme', 'Exam by exam, subject by subject'),
                    text: T('Doğru, yanlış ve boş sayını gir. Netin ve TYT/AYT tahminin kendiliğinden hesaplansın.', 'Enter right, wrong and blank answers. Your net score and TYT/AYT estimate are worked out for you.') },
                { icon: icon('<path d="M4 19.5h16M5 15l4.5-4.5 3.5 3L19 7M15 7h4v4"/>'),
                    title: T('Gelişim grafikleri', 'Progress charts'),
                    text: T('Denemeden denemeye nasıl yükseldiğini grafikte izle.', 'Watch your score climb from one practice exam to the next.') },
                { icon: icon('<path d="M4.5 6.5l1.5 1.5 3-3M4.5 13l1.5 1.5 3-3M4.5 19.5L6 21l3-3M13 7h7M13 13.5h7M13 20h7"/>'),
                    title: T('Konu takibi', 'Topic tracking'),
                    text: T('Biten, çalışılan ve tekrar isteyen konularını işaretle, eksiğini hemen gör.', 'Mark topics as done, in progress or needing review, and spot the gaps right away.') },
                { icon: icon('<path d="M4 8.5a2 2 0 0 1 2-2h2l1.5-2.5h5L16 6.5h2a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8.5z"/><circle cx="12" cy="12.5" r="3.3"/>'),
                    title: T('Çözemediğin sorular', 'Questions you missed'),
                    text: T('Fotoğrafını çek, klasörüne koy. Tekrar vakti gelince hepsi elinin altında.', 'Snap a photo and file it away. When it is time to review, they are all there.') },
                { icon: icon('<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5L7 21l5-2.7L17 21l-1.5-7.5"/>'),
                    title: T('Hedef ve rozetler', 'Goals and badges'),
                    text: T('Hedef netini belirle, serini sürdür, ilerledikçe rozetleri aç.', 'Set a target score, keep your streak going and unlock badges on the way.') },
                { icon: icon('<path d="M6 10a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4S6 15 6 10zM10 19.5a2.2 2.2 0 0 0 4 0"/>'),
                    title: T('Hatırlatıcılar', 'Reminders'),
                    text: T('Düzenli çalışmak için bildirim kur, deneme gününü unutma.', 'Set reminders to study regularly and never forget exam day.') }
            ]
        },
        screens: {
            title: T('Uygulamaya göz at', 'Take a look inside'),
            items: [
                { img: 'home', caption: T('Serin ve kalan gün', 'Your streak and countdown') },
                { img: 'trials', caption: T('Bütün denemelerin', 'All your practice exams') },
                { img: 'topics', caption: T('Konu takibi', 'Topic tracking') },
                { img: 'photos', caption: T('Çözemediğin sorular', 'Questions you missed') },
                { img: 'profile', caption: T('Hedefin ve rozetlerin', 'Your goal and badges') }
            ]
        },
        extras: [{
            title: T('TYT netini hesapla', 'Work out a TYT score'),
            sub: T('Doğru ve yanlışını yaz, netini hemen gör. Uygulama bunu her denemen için saklar.', 'Type in right and wrong answers to see the net score. The app keeps this for every exam you take.'),
            html: function (lang) {
                var en = lang === 'en';
                return '<div class="sc-duo"><div class="sc-panel ns-table"><div class="ns-row top"><span></span><span>' + (en ? 'Right' : 'Doğru') + '</span><span>' + (en ? 'Wrong' : 'Yanlış') + '</span><span>Net</span></div>' +
                    TYT.map(function (s, i) {
                        function input(key, label) {
                            return '<input type="number" inputmode="numeric" min="0" max="' + s.count + '" value="' + s[key] + '" data-i="' + i + '" data-key="' + key + '" aria-label="' + s[lang] + ', ' + label + '">';
                        }
                        return '<div class="ns-row"><b>' + s[lang] + '<small>' + s.count + (en ? ' questions' : ' soru') + '</small></b>' +
                            input('right', en ? 'right' : 'doğru') + input('wrong', en ? 'wrong' : 'yanlış') + '<output></output></div>';
                    }).join('') + '</div><div class="sc-panel ns-result"><p class="sc-label">' + (en ? 'Your TYT net score' : 'TYT netin') + '</p>' +
                    '<p class="ns-total" aria-live="polite"><span></span> <small>/ 120</small></p><div class="ns-bars">' +
                    TYT.map(function (s) { return '<div><span>' + s[lang] + '</span><div class="ns-bar"><i style="background:var(--right)"></i><i style="background:var(--wrong)"></i></div></div>'; }).join('') +
                    '</div><p class="ns-key sc-small"><span style="--k:var(--right)">' + (en ? 'Right' : 'Doğru') + '</span><span style="--k:var(--wrong)">' + (en ? 'Wrong' : 'Yanlış') + '</span><span style="--k:var(--blank)">' + (en ? 'Blank' : 'Boş') + '</span></p></div></div>';
            },
            mount: function (el, lang) {
                var outputs = el.querySelectorAll('output'), bars = el.querySelectorAll('.ns-bar'), total = el.querySelector('.ns-total span');
                function update() {
                    TYT.forEach(function (s, i) {
                        outputs[i].textContent = format(net(s), lang);
                        bars[i].children[0].style.width = s.right / s.count * 100 + '%';
                        bars[i].children[1].style.width = s.wrong / s.count * 100 + '%';
                    });
                    total.textContent = format(TYT.reduce(function (sum, s) { return sum + net(s); }, 0), lang);
                }
                el.addEventListener('input', function (e) {
                    var s = TYT[e.target.dataset.i], key = e.target.dataset.key;
                    var room = s.count - s[key === 'right' ? 'wrong' : 'right'];
                    var value = Math.max(0, Math.min(room, Math.floor(+e.target.value) || 0));
                    s[key] = value;
                    if (e.target.value !== '' && +e.target.value !== value) e.target.value = value;
                    update();
                });
                update();
            }
        }],
        faq: {
            title: T('Merak edilenler', 'Good to know'),
            items: [
                { q: T('Hangi sınavlar için kullanabilirim?', 'Which exams does it cover?'),
                    a: T('TYT, AYT, KPSS ve ALES için hazırlandı. Sınavını uygulamanın içinden değiştirebilirsin.', 'It is made for the Turkish TYT, AYT, KPSS and ALES exams. You can switch exams inside the app.') },
                { q: T('Net nasıl hesaplanıyor?', 'How is the net score calculated?'),
                    a: T('Dört yanlış bir doğruyu götürür: net, doğru sayından yanlış sayının dörtte biri çıkarılarak bulunur.', 'Four wrong answers cancel one right answer: a quarter of your wrong answers is subtracted from the right ones.') },
                { q: T('Ücretli mi?', 'Is it free?'),
                    a: T('Ücretsiz indirip kullanabilirsin. İsteğe bağlı Pro üyelik reklamları kaldırır ve sınırsız soru fotoğrafı eklemeni sağlar.', 'It is free to download and use. The optional Pro membership removes ads and lets you add unlimited question photos.') },
                { q: T('Hangi cihazlarda çalışıyor?', 'Which devices does it work on?'),
                    a: T('iPhone, iPad ve Android cihazlarda. iPhone ve iPad için iOS 15 veya üzeri gerekir.', 'iPhone, iPad and Android devices. iPhone and iPad need iOS 15 or later.') }
            ]
        },
        final: {
            title: T('Sıradaki denemeni kaydet', 'Log your next practice exam'),
            sub: T('Yükselişini görmeye bugünden başla.', 'Start watching your score climb today.'),
            art: function (lang) {
                return '<div class="ns-graded" aria-hidden="true"><small>' + (lang === 'en' ? 'Next exam' : 'Sıradaki deneme') + '</small><b>120</b>' +
                    '<svg viewBox="0 0 200 110" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"><path d="M128 10C70 2 14 22 12 56c-2 32 50 46 98 43 48-3 82-24 78-54C184 18 130 6 84 16"/></svg></div>';
            }
        }
    });
}());
