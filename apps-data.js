/* App catalogue (sorted newest first by `added` at the bottom) — drives the floating logos (index), the grid (apps) and the detail pages (app.html?app=…).
   Screenshots live in screens/<id>/1.jpg … <screens>.jpg (pulled from the App Store listing). */
window.IF22_APPS = [
    {
        id: 'pairplot',
        added: '2026-11-09',
        name: 'Pairplot',
        logo: 'logos/pairplot.png',
        color: '#E3A92B',
        status: 'soon',
        platforms: ['iPhone', 'Android'],
        tagline: {
            tr: 'İki koltuk, tek seans.',
            en: 'Two seats, one screening.'
        },
        desc: {
            tr: 'Partnerinle ortak film ve dizi listeni kur. Biri ne eklerse diğeri anında görür; puanlar ikiniz de verene kadar gizli kalır, sonra birlikte açılır.',
            en: 'Build a shared film and TV list with your partner. Whatever one of you adds, the other sees instantly; scores stay hidden until you have both rated, then open together.'
        },
        features: {
            tr: ['6 haneli davet koduyla eşleşme', 'Anında güncellenen ortak liste', 'İkiniz de verene kadar gizli puanlar', 'Dizide kim hangi bölümde', 'Bağlantıdan paylaşarak ekleme', 'Ana ekran widget\'ı'],
            en: ['Pair up with a 6-digit invite code', 'A shared list that updates instantly', 'Scores hidden until you have both rated', 'See who is on which episode', 'Add titles by sharing a link', 'Home Screen widget']
        },
        links: {},
        screens: 0,
        legal: [
            { key: 'privacy', href: 'pairplot_privacy_policy.html' },
            { key: 'terms', href: 'pairplot_terms.html' },
            { key: 'deletion', href: 'pairplot_data_deletion.html' }
        ]
    },
    {
        id: 'hibi',
        added: '2026-10-23',
        name: 'Hibi 日々',
        logo: 'logos/hibi.png',
        color: '#F3E3C7',
        status: 'live',
        platforms: ['iPhone', 'iPad', 'Android'],
        tagline: {
            tr: 'Her gün için küçük bir an.',
            en: 'A little space for every day.'
        },
        desc: {
            tr: 'Sayfaları parmağınla çevirdiğin, kalemle yazıp çizdiğin, kapağını ve kâğıdını kendin seçtiğin bir dijital ajanda. Günlük planların, hedeflerin, notların ve anıların tek bir rafta.',
            en: 'A digital planner where you turn pages with your finger, write and draw with a pen, and pick your own cover and paper. Your daily plans, goals, notes and memories, all on one shelf.'
        },
        features: {
            tr: ['Kâğıt gibi kıvrılan, sesli sayfa çevirme', 'Apple Pencil ile doğal el yazısı', 'Yıllık, aylık ve haftalık planlar', 'Alışkanlık ve su takibi', 'Çıkartma, washi bant ve polaroid fotoğraflar', 'Tüm cihazlarda eşitleme'],
            en: ['Page turns that curl like paper, with sound', 'Natural handwriting with Apple Pencil', 'Yearly, monthly and weekly plans', 'Habit and water tracking', 'Stickers, washi tape and polaroid photos', 'Sync across all your devices']
        },
        links: {
            appstore: 'https://apps.apple.com/tr/app/hibi-%E6%97%A5%E3%80%85-dijital-ajanda/id6825963069',
            play: 'https://play.google.com/store/apps/details?id=com.if22software.hibi'
        },
        screens: 7,
        legal: [
            { key: 'privacy', href: 'hibi_privacy_policy.html' },
            { key: 'terms', href: 'hibi_terms.html' },
            { key: 'deletion', href: 'hibi_data_deletion.html' }
        ]
    },
    {
        id: 'pawfecttime',
        added: '2026-10-28',
        name: 'Pawfect Time',
        logo: 'logos/pawfecttime.png',
        color: '#F7BBAE',
        status: 'live',
        platforms: ['iPhone', 'iPad', 'Apple Watch'],
        tagline: {
            tr: 'Evcil dostlarının bakımı, tek yerde.',
            en: 'All your pets\' care in one place.'
        },
        desc: {
            tr: 'Mama, kum ve bakım görevleri, ilaç dozları, aşılar, kilo takibi ve günlük; zamanında hatırlatmalar. Verilerin yalnızca cihazında ve kendi iCloud\'unda.',
            en: 'Feeding, litter and grooming tasks, medication doses, vaccinations, weight tracking and a diary, with timely reminders. Your data stays on your device and in your own iCloud.'
        },
        features: {
            tr: ['Mama, kum ve bakım görevleri', 'İlaç dozları ve aşı takvimi', 'Kilo takibi ve günlük', 'Zamanında hatırlatmalar', 'Ailenle paylaş', 'Widget, Apple Watch ve Siri'],
            en: ['Feeding, litter and grooming tasks', 'Medication doses and vaccinations', 'Weight tracking and a diary', 'Timely reminders', 'Share with your family', 'Widgets, Apple Watch and Siri']
        },
        links: {
            appstore: 'https://apps.apple.com/app/pawfect-time/id6827670572'
        },
        screens: 6,
        legal: [
            { key: 'privacy', href: 'pawfecttime_privacy_policy.html' },
            { key: 'terms', href: 'pawfecttime_terms.html' },
            { key: 'deletion', href: 'pawfecttime_data_deletion.html', label: 'apps.dataDeletion' },
            { key: 'site', href: 'pawfecttime/', label: 'apps.pawfecttime.site' }
        ]
    },
    {
        id: 'netsayacim',
        added: '2026-06-16',
        name: 'Net Sayacım',
        logo: 'logos/netsayacim.png',
        color: '#9C97F2',
        status: 'live',
        platforms: ['iPhone', 'Android'],
        tagline: {
            tr: 'Netlerini tek bakışta gör.',
            en: 'See your exam scores at a glance.'
        },
        desc: {
            tr: 'TYT, AYT, KPSS ve ALES\'e hazırlananlar için net takip ve deneme analiz uygulaması. Her denemeden sonra netlerini gir, gelişimini grafiklerle izle.',
            en: 'A score tracker and practice-exam analyser for students preparing for TYT, AYT, KPSS and ALES. Log your results after every exam and watch your progress on charts.'
        },
        features: {
            tr: ['Ders ders deneme takibi', 'Otomatik net ve TYT/AYT tahmini', 'Konu bazlı zayıf nokta analizi', 'Gelişim grafikleri', 'Çözemediğin soruların fotoğrafını klasörle', 'Rozetler ve hatırlatıcılar'],
            en: ['Subject-by-subject exam tracking', 'Automatic score and TYT/AYT estimate', 'Find weak topics', 'Progress charts', 'Save photos of questions you missed', 'Badges and reminders']
        },
        links: {
            appstore: 'https://apps.apple.com/tr/app/net-sayac%C4%B1m-s%C4%B1nav-takibi/id6783307079',
            play: 'https://play.google.com/store/apps/details?id=com.if22software.net_sayacim'
        },
        screens: 6,
        legal: [
            { key: 'privacy', href: 'netsayacim_privacy_policy.html' },
            { key: 'terms', href: 'netsayacim_terms.html' },
            { key: 'deletion', href: 'netsayacim_data_deletion.html' }
        ]
    },
    {
        id: 'pomoquest',
        added: '2026-04-30',
        name: 'PomoQuest',
        logo: 'logos/pomoquest.png',
        color: '#FFB3CF',
        status: 'live',
        platforms: ['iPhone'],
        tagline: {
            tr: 'Odaklanmak bir maceraya dönüşüyor.',
            en: 'Focusing turns into an adventure.'
        },
        desc: {
            tr: 'Pomodoro tekniğini oyunla birleştiren odaklanma uygulaması. Her seans XP ve coin kazandırır; seviye atla, pixel art avatarını giydir, günlük görevleri tamamla.',
            en: 'A focus app that turns the Pomodoro technique into a game. Every session earns XP and coins: level up, dress your pixel-art avatar and finish daily quests.'
        },
        features: {
            tr: ['25, 45 ve 60 dakikalık seanslar', 'XP ve seviye sistemi', 'Pixel art avatar ve kıyafetler', 'Günlük görevler, haftalık meydan okuma', 'Yağmur, kafe ve lo-fi sesler', 'Canlı Etkinlik ve widget'],
            en: ['25, 45 and 60 minute sessions', 'XP and levels', 'Pixel-art avatar and outfits', 'Daily quests and weekly challenges', 'Rain, café and lo-fi sounds', 'Live Activity and widget']
        },
        links: {
            appstore: 'https://apps.apple.com/tr/app/pomoquest/id6764025307'
        },
        screens: 5,
        legal: [
            { key: 'privacy', href: 'pomoquest_privacy_policy.html' }
        ]
    },
    {
        id: 'spendwise',
        added: '2026-05-10',
        name: 'SpendWise',
        logo: 'logos/spendwise.png',
        color: '#9BE59B',
        status: 'live',
        platforms: ['iPhone'],
        tagline: {
            tr: 'Faturalar ve abonelikler, tek yerde.',
            en: 'Bills and subscriptions, in one place.'
        },
        desc: {
            tr: 'Elektrik, su, internet gibi faturalarını ve tüm dijital aboneliklerini takip et. Son ödeme tarihi yaklaşınca bildirim al, harcamalarını grafiklerle gör. Tamamen Türkçe, TL bazlı.',
            en: 'Track your utility bills and every digital subscription. Get notified before due dates and see your spending on charts. Built for Turkey, in lira.'
        },
        features: {
            tr: ['Fatura ve abonelikleri kategorile', '1–14 gün önceden hatırlatma', 'Aylık ve yıllık harcama grafikleri', 'Ödeme geçmişi', 'iCloud ile senkronizasyon', 'Ana ekran widget\'ı'],
            en: ['Organise bills and subscriptions', 'Reminders 1–14 days ahead', 'Monthly and yearly spending charts', 'Payment history', 'iCloud sync', 'Home screen widget']
        },
        links: {
            appstore: 'https://apps.apple.com/tr/app/spendwise-harcama-takibi/id6767567712'
        },
        screens: 5,
        legal: [
            { key: 'privacy', href: 'spendwise_privacy_policy.html' },
            { key: 'terms', href: 'spendwise_terms.html' }
        ]
    },
    {
        id: 'dreamoracle',
        added: '2026-03-25',
        name: 'Dream Oracle',
        logo: 'logos/dreamoracle.png',
        color: '#C3B5FF',
        status: 'live',
        platforms: ['iPhone'],
        tagline: {
            tr: 'Rüyalarının şifresini çöz.',
            en: 'Decode your dreams.'
        },
        desc: {
            tr: 'Rüyanı anlat, yapay zeka sana özel bir yorum yazsın. Psikolojik, İslami, Şamanik ya da bilimsel; dört farklı yorumlama stili.',
            en: 'Describe your dream and AI writes an interpretation just for you, in one of four styles: psychological, Islamic, shamanic or scientific.'
        },
        features: {
            tr: ['Yapay zeka destekli rüya yorumu', '4 farklı yorumlama stili', 'Rüya günlüğü', 'Anonim ve gizlilik odaklı'],
            en: ['AI-powered dream interpretation', 'Four interpretation styles', 'Dream journal', 'Anonymous and privacy-first']
        },
        links: {
            appstore: 'https://apps.apple.com/tr/app/dream-oracle-r%C3%BCya-kahini/id6759988615'
        },
        screens: 5,
        legal: [
            { key: 'privacy', href: 'https://docs.google.com/document/u/2/d/e/2PACX-1vSI9sQMsHO62MEwDjXHwFXK-LKktwKJ1ZGJ9RWYuU6cbdVOMV4fRl_Cix9upjBhRHihJ8L7-PS8oJds/pub' }
        ]
    },
    {
        id: 'checkmybite',
        added: '2026-04-25',
        name: 'CheckMyBite',
        initials: 'CB',
        color: '#8FD3FF',
        status: 'soon',
        platforms: ['iPhone'],
        tagline: {
            tr: 'Fotoğrafını çek, içinde ne var öğren.',
            en: 'Snap a photo, see what\'s inside.'
        },
        desc: {
            tr: 'Ürünlerin içerikleri, alerjenler ve besin değerleri hakkında anında bilgi al. Özel beslenme tercihleri veya hassasiyetleri olanlar için tasarlandı.',
            en: 'Get instant information about ingredients, allergens and nutritional values. Designed for people with special dietary preferences or sensitivities.'
        },
        features: { tr: [], en: [] },
        links: {},
        screens: 0,
        legal: [
            { key: 'privacy', href: 'checkmybite_privacy_policy.html' },
            { key: 'terms', href: 'checkmybite_terms.html' }
        ]
    },
    {
        id: 'giftie',
        added: '2026-04-03',
        name: 'Giftie',
        initials: 'GI',
        color: '#FF9F5A',
        status: 'soon',
        platforms: ['iPhone'],
        tagline: {
            tr: 'Doğru hediyeyi bulmak artık kolay.',
            en: 'Finding the right gift, made easy.'
        },
        desc: {
            tr: 'Sevdiklerin için kişiselleştirilmiş hediye önerileri.',
            en: 'Personalised gift ideas for the people you love.'
        },
        features: { tr: [], en: [] },
        links: {},
        screens: 0,
        legal: [
            { key: 'privacy', href: 'giftie_privacy_policy.html' }
        ]
    }
];

// Newest first everywhere the list is shown.
window.IF22_APPS.sort(function (a, b) { return a.added < b.added ? 1 : a.added > b.added ? -1 : 0; });
