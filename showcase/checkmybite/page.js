/* CheckMyBite page content. Byte is the app's own mascot. */
(function () {
    'use strict';

    var S = window.if22Showcase, T = S.text, icon = S.icon;
    var DIR = 'showcase/checkmybite/';

    var PREFERENCES = [
        { id: 'gluten', name: T('Gluten', 'Gluten') },
        { id: 'milk', name: T('Süt', 'Milk') },
        { id: 'egg', name: T('Yumurta', 'Egg') },
        { id: 'soy', name: T('Soya', 'Soy') },
        { id: 'peanut', name: T('Fıstık', 'Peanut') },
        { id: 'sesame', name: T('Susam', 'Sesame') },
        { id: 'vegan', name: T('Vegan besleniyorum', 'I eat vegan') }
    ];
    var INGREDIENTS = [
        { name: T('buğday unu', 'wheat flour'), hits: ['gluten'] },
        { name: T('şeker', 'sugar'), hits: [] },
        { name: T('ayçiçek yağı', 'sunflower oil'), hits: [] },
        { name: T('yağsız süt tozu', 'skimmed milk powder'), hits: ['milk', 'vegan'] },
        { name: T('yağı azaltılmış kakao', 'fat-reduced cocoa'), hits: [] },
        { name: T('yumurta tozu', 'egg powder'), hits: ['egg', 'vegan'] },
        { name: T('emülgatör (soya lesitini)', 'emulsifier (soy lecithin)'), hits: ['soy'] },
        { name: T('kabartıcı', 'raising agent'), hits: [] },
        { name: T('tuz', 'salt'), hits: [] }
    ];
    var picked = { milk: true };

    var CHECK = icon('<path d="M5 12.5l4.5 4.5L19 7.5"/>');
    var ALERT = icon('<path d="M12 6v7M12 17.5h.01"/>');
    function tag(style, color, mark, label) { return '<div class="cb-tag" style="' + style + '"><i style="--k:' + color + '">' + mark + '</i>' + label + '</div>'; }

    window.IF22_SHOWCASE.checkmybite = {
        hero: {
            meta: T('iPhone için', 'For iPhone'),
            title: T(['Fotoğrafını çek,', 'içinde ne var öğren.'], ['Snap a photo,', 'see what\'s inside.']),
            notes: T(['16 alerjen', '15 beslenme tercihi'], ['16 allergens', '15 dietary preferences']),
            art: function () { return '<img class="cb-byte" src="' + DIR + 'byte.webp" alt="Byte">'; },
            decor: function (lang) {
                var en = lang === 'en';
                return tag('left:-2%;top:14%;rotate:-5deg', '#DC4040', ALERT, en ? 'Contains milk' : 'Süt içeriyor') +
                    tag('right:-2%;top:44%;rotate:4deg', '#12A574', CHECK, en ? 'Gluten-free' : 'Glutensiz') +
                    tag('left:4%;bottom:9%;rotate:3deg', '#12A574', CHECK, en ? 'Suits your diet' : 'Beslenmene uygun');
            }
        },
        features: {
            title: T('Etiketi Byte okusun', 'Let Byte read the label'),
            sub: T('Küçük harflerle uğraşma, sonucu birkaç saniyede gör.', 'Skip the fine print and see the result in seconds.'),
            items: [
                { icon: icon('<path d="M4 8.5a2 2 0 0 1 2-2h2l1.5-2.5h5L16 6.5h2a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="12.5" r="3.3"/>'), title: T('Fotoğrafla ve analiz et', 'Snap and analyse'),
                    text: T('İçerik etiketinin fotoğrafını çek, gerisini yapay zekâ okusun.', 'Take a photo of the ingredients label and let AI do the reading.') },
                { icon: icon('<path d="M12 3l7.5 3v5.5c0 4.5-3 8-7.5 9.5-4.5-1.5-7.5-5-7.5-9.5V6z"/><path d="M12 8.5v4M12 15.5h.01"/>'), title: T('Alerjen uyarısı', 'Allergen alerts'),
                    text: T('Alerjenlerini bir kez seç, ürün içeriyorsa hemen fark et.', 'Choose your allergens once and know right away if a product contains them.') },
                { icon: icon('<path d="M10 20C5 17 4 10 6 4c6 0 12 3 12 9 0 4-3 7-8 7zM8 20c1-5 3-8 6-10"/>'), title: T('Sana göre beslenme', 'Your way of eating'),
                    text: T('Vegan, glutensiz, laktozsuz, keto ya da helal öncelikli. Sonuç tercihlerine göre değişir.', 'Vegan, gluten-free, lactose-free, keto or halal first. The result adapts to your choices.') },
                { icon: icon('<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>'), title: T('Tarama geçmişi', 'Scan history'),
                    text: T('Baktığın ürünler kayıtlı kalır. Geri dön, karşılaştır.', 'The products you check are saved, so you can come back and compare.') }
            ]
        },
        extras: [{
            title: T('Byte\'a sor', 'Ask Byte'),
            sub: T('Dikkat ettiklerini seç, Byte örnek etikette bulsun.', 'Choose what you avoid and Byte will find it on this sample label.'),
            html: function (lang) {
                var en = lang === 'en';
                return '<div class="sc-duo"><div class="cb-label"><h3>' + (en ? 'Chocolate biscuit' : 'Çikolatalı bisküvi') + '</h3><p data-list></p></div>' +
                    '<div class="sc-panel cb-side"><div><p class="sc-label">' + (en ? 'What do you avoid?' : 'Nelere dikkat ediyorsun?') + '</p><div class="sc-chips">' +
                    PREFERENCES.map(function (p) { return '<button type="button" data-id="' + p.id + '" aria-pressed="' + !!picked[p.id] + '">' + p.name[lang] + '</button>'; }).join('') +
                    '</div></div><div class="cb-verdict" aria-live="polite"><img alt=""><p></p></div>' +
                    '<p class="sc-small">' + (en ? 'Sample product. If you have an allergy, always read the label yourself too.' : 'Örnek ürün. Alerjin varsa etiketi her zaman kendin de kontrol et.') + '</p></div></div>';
            },
            mount: function (el, lang) {
                var en = lang === 'en', verdict = el.querySelector('.cb-verdict');
                function update() {
                    var found = 0;
                    el.querySelector('[data-list]').innerHTML = (en ? 'Ingredients: ' : 'İçindekiler: ') + INGREDIENTS.map(function (x) {
                        var hit = x.hits.some(function (h) { return picked[h]; });
                        if (hit) found++;
                        return hit ? '<mark>' + x.name[lang] + '</mark>' : x.name[lang];
                    }).join(', ') + '.';
                    var any = PREFERENCES.some(function (p) { return picked[p.id]; });
                    verdict.classList.toggle('alert', found > 0);
                    verdict.querySelector('img').src = DIR + (found ? 'caution' : any ? 'happy' : 'byte') + '.webp';
                    verdict.querySelector('p').innerHTML = found
                        ? '<b>' + (en ? 'Careful!' : 'Dikkat!') + '</b>' + (en ? found + (found === 1 ? ' ingredient does' : ' ingredients do') + ' not suit you.' : found + ' içerik sana uygun değil.')
                        : any ? '<b>' + (en ? 'Looks good' : 'Sorun görünmüyor') + '</b>' + (en ? 'Nothing you avoid is on this label.' : 'Seçtiklerin bu etikette yok.')
                            : '<b>' + (en ? 'I am ready' : 'Hazırım') + '</b>' + (en ? 'Choose something to start.' : 'Başlamak için bir şey seç.');
                }
                el.querySelector('.sc-chips').addEventListener('click', function (e) {
                    var b = e.target.closest('button');
                    if (!b) return;
                    picked[b.dataset.id] = !picked[b.dataset.id];
                    b.setAttribute('aria-pressed', picked[b.dataset.id]);
                    update();
                });
                update();
            }
        }],
        faq: {
            title: T('Merak edilenler', 'Good to know'),
            items: [
                { q: T('Ne zaman çıkıyor?', 'When is it coming out?'), a: T('Çok yakında App Store\'da.', 'Very soon, on the App Store.') },
                { q: T('Sonuçlara tamamen güvenebilir miyim?', 'Can I rely on the results completely?'),
                    a: T('Analizi yapay zekâ yapar ve yanılabilir; bu yüzden her sonuçta bir güven skoru görürsün. Ciddi bir alerjin varsa etiketi mutlaka kendin de oku.', 'AI does the analysis and it can be wrong, which is why each result shows a confidence score. If you have a serious allergy, always read the label yourself too.') },
                { q: T('Ücretli olacak mı?', 'Will it be free?'),
                    a: T('Günlük tarama hakkıyla ücretsiz kullanılabilecek. Premium üyelik sınırsız tarama ve reklamsız kullanım sunacak.', 'It will be free with a daily number of scans. Premium will offer unlimited scans and no ads.') }
            ]
        },
        final: {
            title: T('Byte seninle alışverişe hazır', 'Byte is ready to go shopping'),
            sub: T('Az kaldı, çok yakında görüşürüz.', 'Not long now. See you very soon.'),
            art: function () { return '<img class="cb-wave" src="' + DIR + 'happy.webp" alt="">'; }
        }
    };
}());
