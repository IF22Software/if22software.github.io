/* SpendWise page content. */
(function () {
    'use strict';

    var S = window.if22Showcase, T = S.text, icon = S.icon, sticker = S.sticker;

    var ICONS = {
        play: icon('<rect x="3.5" y="5" width="17" height="12" rx="2.5"/><path d="M10.5 8.7v4.6l4-2.3zM9 20h6"/>'),
        gym: icon('<path d="M7 7v10M4 9.5v5M17 7v10M20 9.5v5M7 12h10"/>'),
        music: icon('<path d="M9 17.5V6l10-2v11.5"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>'),
        cloud: icon('<path d="M7 18.5a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10.6-1A4.5 4.5 0 0 1 17 18.5H7z"/>'),
        wifi: icon('<path d="M3.5 9.5a12 12 0 0 1 17 0M6.5 13a8 8 0 0 1 11 0M9.5 16.3a3.8 3.8 0 0 1 5 0M12 19.5h.01"/>'),
        bolt: icon('<path d="M13 3L5.5 13.5H11L10 21l8-11h-5.5L13 3z"/>'),
        bell: icon('<path d="M6 10a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4S6 15 6 10zM10 19.5a2.2 2.2 0 0 0 4 0"/>')
    };
    // Sample amounts; visitors overwrite them with their own.
    var SUBSCRIPTIONS = [
        { tr: 'Dizi platformu', en: 'TV streaming', icon: 'play', color: '#F2453A', amount: 300, on: true },
        { tr: 'Spor salonu', en: 'Gym', icon: 'gym', color: '#2FB866', amount: 2500, on: true },
        { tr: 'Müzik', en: 'Music', icon: 'music', color: '#AF52DE', amount: 100, on: true },
        { tr: 'Bulut depolama', en: 'Cloud storage', icon: 'cloud', color: '#0A84FF', amount: 50, on: false },
        { tr: 'İnternet', en: 'Internet', icon: 'wifi', color: '#FF9500', amount: 700, on: false }
    ];

    var DUE = {
        2: { tr: 'İnternet', en: 'Internet', icon: 'wifi', color: '#FFB020' },
        5: { tr: 'Elektrik', en: 'Power', icon: 'bolt', color: '#6BE39D' },
        7: { tr: 'Müzik', en: 'Music', icon: 'music', color: '#D9A6F2' },
        10: { tr: 'Bulut', en: 'Cloud', icon: 'cloud', color: '#8CC6FF' },
        13: { tr: 'Spor', en: 'Gym', icon: 'gym', color: '#FF9C8F' }
    };

    function lira(n, lang) { return '₺' + Math.round(n).toLocaleString(lang === 'en' ? 'en-GB' : 'tr-TR'); }
    function dot(name, color) { return '<span class="sw-dot" style="--dot:' + color + '">' + ICONS[name] + '</span>'; }

    var COIN = '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" fill="#FFC845" stroke="#fff" stroke-width="5"/><circle cx="32" cy="32" r="19" fill="none" stroke="#E09A12" stroke-width="2.5"/><path d="M28 45V20M22 31l15-7M22 37.5l15-7M28 45c8 0 14-5 14-12" fill="none" stroke="#A86B00" stroke-width="4" stroke-linecap="round"/></svg>';
    var LEAF = '<svg viewBox="0 0 64 64"><path d="M10 54C6 26 24 9 55 9c1 30-15 47-39 41" fill="#48C97E" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke"/><path d="M10 56C17 40 28 29 42 21" fill="none" stroke="#127A48" stroke-width="3.5" stroke-linecap="round"/></svg>';

    // Background silhouettes.
    var MOTIFS = [
        '<svg viewBox="0 0 64 64" fill="currentColor"><circle cx="32" cy="32" r="28"/><path d="M28 48V16M20 31l18-9M20 39l18-9M28 48c9 0 16-6 16-14" stroke="var(--cut)" fill="none" stroke-width="4.5" stroke-linecap="round"/></svg>',
        '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M12 4h40v56l-6.7-5-6.6 5L32 55l-6.7 5-6.6-5L12 60z"/><path d="M21 18h22M21 28h22M21 38h12" stroke="var(--cut)" fill="none" stroke-width="4" stroke-linecap="round"/></svg>',
        '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M37 3L12 36h16l-4 25 28-35H35z"/></svg>',
        '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M32 4s20 21 20 36a20 20 0 0 1-40 0C12 25 32 4 32 4z"/></svg>',
        '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M10 54C6 26 24 9 55 9c1 30-15 47-39 41"/><path d="M12 56C19 40 28 30 42 21" stroke="var(--cut)" fill="none" stroke-width="3.5" stroke-linecap="round"/></svg>'
    ];

    window.if22Showcase.show('spendwise', {
        motifs: MOTIFS,
        hero: {
            meta: T('iPhone ve iPad için', 'For iPhone and iPad'),
            title: T(['Faturalar ve abonelikler,', 'tek yerde.'], ['Bills and subscriptions,', 'in one place.']),
            notes: T(['Ücretsiz başla', 'Tamamen Türkçe', 'iCloud ile eşitlenir'], ['Free to start', 'Made for lira', 'Syncs with iCloud']),
            shots: ['subs', 'home'],
            // Two weeks of due dates.
            scene: function (lang) {
                var days = '';
                for (var d = 1; d <= 14; d++) {
                    var due = DUE[d];
                    days += '<span' + (due ? ' class="due" style="--dot:' + due.color + '"' : '') + '><b>' + d + '</b>' + (due ? ICONS[due.icon] + '<small>' + due[lang] + '</small>' : '') + '</span>';
                }
                return '<div class="sw-days" aria-hidden="true">' + days + '</div>';
            },
            decor: function (lang) {
                var en = lang === 'en';
                return sticker(COIN, 'left:-1%;top:3%;width:14%') + sticker(LEAF, 'right:-2%;top:42%;width:12%') +
                    '<div class="sw-note" style="left:-3%;bottom:14%;rotate:-3deg">' + dot('bell', '#FF9500') + '<div>' + (en ? 'Electricity bill' : 'Elektrik faturası') + '<small>' + (en ? 'Due in 3 days' : 'Son ödemeye 3 gün') + '</small></div></div>';
            }
        },
        features: {
            title: T('Son ödeme tarihi artık sürpriz değil', 'No more surprise due dates'),
            sub: T('Ekle, hatırlatmanı kur, gerisini SpendWise düşünsün.', 'Add it, set a reminder and let SpendWise do the remembering.'),
            items: [
                { icon: ICONS.bell, title: T('Zamanında hatırlatma', 'Reminders in time'),
                    text: T('Son ödeme gününden 1 ila 14 gün önce bildirim al, gecikme yaşama.', 'Get notified 1 to 14 days before the due date, so nothing is ever late.') },
                { icon: icon('<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h3"/>'),
                    title: T('Fatura ve abonelik bir arada', 'Bills and subscriptions together'),
                    text: T('Elektrik, su, doğalgaz, internet, dizi platformu, spor salonu. Hepsi kategorisinde.', 'Electricity, water, gas, internet, streaming, the gym. Each in its own category.') },
                { icon: icon('<path d="M5 20V11M12 20V4M19 20v-6"/>'), title: T('Harcama grafikleri', 'Spending charts'),
                    text: T('Paran hangi kategoriye gidiyor, aylık ve yıllık olarak gör.', 'See where your money goes by category, month by month and year by year.') },
                { icon: icon('<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="M3.5 10h17M7 15h4"/>'),
                    title: T('Ödeme yöntemlerin', 'Your payment methods'),
                    text: T('Hangi faturayı hangi kartla ödediğini kaydet, geçmişine istediğin an dön.', 'Note which card paid which bill and look back at your history any time.') },
                { icon: ICONS.cloud, title: T('iCloud ile eşitleme', 'iCloud sync'),
                    text: T('Kayıtların yedeklenir ve bütün Apple cihazlarında aynı kalır.', 'Your records are backed up and stay the same on all your Apple devices.') },
                { icon: icon('<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="16" height="7" rx="2"/>'),
                    title: T('Ana ekran widget\'ı', 'Home Screen widget'),
                    text: T('Yaklaşan ödemelerini uygulamayı açmadan gör.', 'See upcoming payments without opening the app.') }
            ]
        },
        screens: {
            title: T('Uygulamaya göz at', 'Take a look inside'),
            items: [
                { img: 'home', caption: T('Bu ayın özeti', 'This month at a glance') },
                { img: 'subs', caption: T('Aboneliklerin', 'Your subscriptions') },
                { img: 'bill', caption: T('Fatura ayrıntısı', 'Bill details') },
                { img: 'stats', caption: T('İstatistikler', 'Statistics') },
                { img: 'add', caption: T('Yeni fatura ekleme', 'Adding a bill') }
            ]
        },
        extras: [{
            title: T('Aboneliklerin yılda ne tutuyor?', 'What do your subscriptions cost a year?'),
            sub: T('Tutarlar örnek. Kendi rakamlarını yaz, yıllık toplamı gör.', 'The amounts are examples. Type in your own to see the yearly total.'),
            html: function (lang) {
                var en = lang === 'en';
                return '<div class="sc-duo"><div class="sc-panel">' + SUBSCRIPTIONS.map(function (s, i) {
                    return '<label class="sw-item"><input type="checkbox" data-i="' + i + '"' + (s.on ? ' checked' : '') + '>' + dot(s.icon, s.color) + '<b>' + s[lang] + '</b>' +
                        '<span class="sw-amount"><input type="number" inputmode="numeric" min="0" max="999999" value="' + s.amount + '" data-i="' + i + '" aria-label="' + s[lang] + (en ? ', per month' : ', aylık tutar') + '"></span></label>';
                }).join('') + '</div><div class="sw-receipt"><h3>' + (en ? 'Your subscriptions' : 'Aboneliklerin') + '</h3>' +
                    '<p class="sw-line">' + (en ? 'Active' : 'Aktif abonelik') + '<b data-out="count"></b></p>' +
                    '<p class="sw-line">' + (en ? 'Per month' : 'Aylık') + '<b data-out="month"></b></p>' +
                    '<p class="sw-line">' + (en ? 'Per day' : 'Günlük') + '<b data-out="day"></b></p>' +
                    '<p class="sw-year" aria-live="polite">' + (en ? 'Per year' : 'Yıllık') + '<b data-out="year"></b></p></div></div>';
            },
            mount: function (el, lang) {
                function out(name, value) { el.querySelector('[data-out="' + name + '"]').textContent = value; }
                function update() {
                    var active = SUBSCRIPTIONS.filter(function (s) { return s.on; });
                    var month = active.reduce(function (sum, s) { return sum + s.amount; }, 0);
                    out('count', active.length);
                    out('month', lira(month, lang));
                    out('day', lira(month * 12 / 365, lang));
                    out('year', lira(month * 12, lang));
                }
                el.addEventListener('input', function (e) {
                    var s = SUBSCRIPTIONS[e.target.dataset.i];
                    if (e.target.type === 'checkbox') s.on = e.target.checked;
                    else s.amount = Math.max(0, Math.min(999999, +e.target.value || 0));
                    update();
                });
                update();
            }
        }],
        faq: {
            title: T('Merak edilenler', 'Good to know'),
            items: [
                { q: T('SpendWise ücretli mi?', 'Is SpendWise free?'),
                    a: T('Ücretsiz indirip kullanabilirsin. Reklamları kaldırmak istersen tek seferlik bir satın alma var.', 'It is free to download and use. A one-time purchase removes the ads if you like.') },
                { q: T('Banka hesabımı bağlamam gerekiyor mu?', 'Do I need to connect my bank account?'),
                    a: T('Hayır. Faturalarını ve aboneliklerini kendin eklersin.', 'No. You add your bills and subscriptions yourself.') },
                { q: T('Ne kadar önceden hatırlatıyor?', 'How early does it remind me?'),
                    a: T('Son ödeme gününden 1 ila 14 gün öncesini seçebilirsin.', 'You can choose anywhere from 1 to 14 days before the due date.') },
                { q: T('Hangi cihazlarda çalışıyor?', 'Which devices does it work on?'),
                    a: T('iOS 17 veya üzeri yüklü iPhone ve iPad\'lerde.', 'iPhone and iPad with iOS 17 or later.') }
            ]
        },
        final: {
            title: T('İlk faturanı ekle', 'Add your first bill'),
            sub: T('Bir sonraki son ödeme gününü SpendWise hatırlasın.', 'Let SpendWise remember the next due date.'),
            art: function (lang) { return '<div class="sw-stamp" aria-hidden="true">' + (lang === 'en' ? 'PAID' : 'ÖDENDİ') + '</div>'; }
        }
    });
}());
