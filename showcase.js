/* Renders the app pages (/<id>/). Each <id>/page.js calls if22Showcase.show(id, page) with
   { device, motifs, order, hero, features, screens, extras, faq, final } and { tr, en } texts;
   the palette and the app's own card style are in <id>/style.css. */
(function () {
    'use strict';

    var STORE_ICONS = {
        appstore: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.7.9-3.4.9-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.7 2.3-1.6 2.8-.4 6.9 1.1 9.1.8 1.1 1.7 2.4 2.9 2.3 1.1 0 1.6-.7 3-.7s1.8.7 3 .7c1.2 0 2-1.1 2.8-2.2.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.6-1-2.6-3.7ZM14.2 5.8c.6-.8 1-1.8.9-2.8-.9 0-2 .6-2.6 1.3-.6.7-1.1 1.7-.9 2.7 1 .1 2-.5 2.6-1.2Z"/></svg>',
        play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#34A853" d="M4.2 21.6 13 12.8l2.7 2.7L5.6 21.3c-.5.3-1 .4-1.4.3Z"/><path fill="#4285F4" d="M4.2 2.4c-.3.3-.5.7-.5 1.3v16.6c0 .6.2 1 .5 1.3L13.4 12 4.2 2.4Z"/><path fill="#EA4335" d="M5.6 2.7 15.7 8.5 13 11.2 4.2 2.4c.4-.1.9 0 1.4.3Z"/><path fill="#FBBC04" d="m15.7 8.5 3.9 2.2c1 .6 1 2 0 2.6l-3.9 2.2L12.2 12l3.5-3.5Z"/></svg>'
    };
    var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    var LEGAL_KEYS = { privacy: 'apps.privacy', terms: 'apps.terms', deletion: 'apps.deletion' };

    function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
    function arrow(path) {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"/></svg>';
    }

    // Building blocks for the page.js files.
    function text(tr, en) { return { tr: tr, en: en }; }
    function icon(d) {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
    }
    function sticker(svg, style) { return '<div class="sc-float" style="' + style + '" aria-hidden="true">' + svg + '</div>'; }
    // Single-choice chip row: marks the clicked button and hands over its index.
    function chooser(row, onPick) {
        row.addEventListener('click', function (e) {
            var b = e.target.closest('button');
            if (!b) return;
            row.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
            b.setAttribute('aria-pressed', 'true');
            onPick(+b.dataset.i);
        });
    }

    function tile(app) {
        return '<div class="sc-tile">' + (app.logo ? '<img src="' + app.logo + '" alt="">' : esc(app.initials)) + '</div>';
    }

    function render(root, app, page) {
        var apps = window.IF22_APPS;
        var device = page.device || 'phone';
        var t = window.if22i18n.t, lang = window.if22i18n.lang();
        function L(v) { return v[lang] || v.tr; }

        function head(s) {
            return '<div class="sc-head">' + (s.kicker ? '<p class="sc-kicker">' + esc(L(s.kicker)) + '</p>' : '') +
                '<h2>' + esc(L(s.title)) + '</h2>' + (s.sub ? '<p>' + esc(L(s.sub)) + '</p>' : '') + '</div>';
        }
        function frame(img, alt, cls, lazy) {
            return '<div class="sc-device ' + device + (cls ? ' ' + cls : '') + '"><img src="' + dir + img + '.jpg" alt="' + esc(alt) + '"' + (lazy ? ' loading="lazy"' : '') + '></div>';
        }

        var stores = ['appstore', 'play'].filter(function (k) { return app.links[k]; }).map(function (k) {
            return '<a class="sc-store" href="' + app.links[k] + '" target="_blank" rel="noopener noreferrer">' + STORE_ICONS[k] + esc(t('app.' + k)) + '</a>';
        }).join('') || '<span class="badge badge-soon">' + esc(t('app.soonNote')) + '</span>';
        var dir = app.id + '/screens/';
        var hero = page.hero;

        // Faint silhouettes from the app's world, scattered behind every section.
        var motifCount = 0;
        function motifs(n) {
            var out = '';
            while (n--) {
                out += '<i class="sc-motif m' + (motifCount % 6) + '" aria-hidden="true">' + page.motifs[motifCount % page.motifs.length] + '</i>';
                motifCount++;
            }
            return out;
        }

        var html = '<section class="sc-hero"><i class="sc-blob b1"></i><i class="sc-blob b2"></i>' + motifs(2) + '<div class="sc-wrap">' +
            '<a class="sc-back" href="apps.html">' + esc(t('app.back')) + '</a>' +
            '<div class="sc-hero-grid ' + (hero.layout || '') + '"><div>' +
                '<div class="sc-id">' + tile(app) + '<div><b>' + esc(app.name) + '</b><span>' + esc(L(hero.meta)) + '</span></div></div>' +
                '<h1>' + esc(L(hero.title)[0]) + (L(hero.title)[1] ? ' <span class="sc-hand">' + esc(L(hero.title)[1]) + '</span>' : '') + '</h1>' +
                '<p class="sc-lead">' + esc(L(app.desc)) + '</p>' +
                '<div class="sc-cta">' + stores + '</div>' +
                (hero.notes ? '<ul class="sc-notes">' + L(hero.notes).map(function (n) { return '<li>' + CHECK + esc(n) + '</li>'; }).join('') + '</ul>' : '') +
            '</div><div class="sc-stage ' + (hero.shots ? device : hero.art ? 'art' : 'logo') + '">' +
                (hero.shots ? frame(hero.shots[0], '', 'back') + frame(hero.shots[1], app.name, 'front') + (hero.shots[2] ? frame(hero.shots[2], '', 'side') : '') : hero.art ? hero.art(lang) : tile(app)) +
                (hero.decor ? hero.decor(lang) : '') +
            '</div>' + (hero.scene ? hero.scene(lang) : '') + '</div></div></section>';

        var sections = {
            features: function () {
                return '<section class="sc-section sc-feature-band">' + motifs(3) + head(page.features) + '<div class="sc-wrap sc-features">' +
                    page.features.items.map(function (f, i) {
                        return '<article class="sc-card"><i class="sc-card-motif" aria-hidden="true">' + page.motifs[i % page.motifs.length] + '</i>' +
                            '<div class="sc-ic">' + f.icon + '</div><div><h3>' + esc(L(f.title)) + '</h3><p>' + esc(L(f.text)) + '</p>' + (page.features.extra ? page.features.extra(i) : '') + '</div></article>';
                    }).join('') + '</div></section>';
            },
            screens: function () {
                if (!page.screens) return '';
                return '<section class="sc-section">' + motifs(2) + head(page.screens) + '<div class="sc-rail ' + device + '" tabindex="0" role="group" aria-label="' + esc(t('app.screens')) + '">' +
                    page.screens.items.map(function (s) {
                        return '<figure>' + frame(s.img, L(s.caption), '', true) + '<figcaption>' + esc(L(s.caption)) + '</figcaption></figure>';
                    }).join('') + '</div><div class="sc-rail-ctrl">' +
                    '<button class="sc-round" data-dir="-1" aria-label="' + esc(t('app.prev')) + '">' + arrow('M15 5l-7 7 7 7') + '</button>' +
                    '<button class="sc-round" data-dir="1" aria-label="' + esc(t('app.next')) + '">' + arrow('M9 5l7 7-7 7') + '</button></div></section>';
            },
            extras: function () {
                return page.extras.map(function (x, i) {
                    return '<section class="sc-section" data-extra="' + i + '">' + motifs(3) + head(x) + '<div class="sc-wrap">' + x.html(lang) + '</div></section>';
                }).join('');
            },
            faq: function () {
                if (!page.faq) return '';
                return '<section class="sc-section">' + motifs(3) + head(page.faq) + '<div class="sc-wrap"><div class="sc-faq">' +
                    page.faq.items.map(function (q) {
                        return '<details><summary>' + esc(L(q.q)) + '</summary><p>' + esc(L(q.a)) + '</p></details>';
                    }).join('') + '</div></div></section>';
            }
        };
        (page.order || ['features', 'screens', 'extras', 'faq']).forEach(function (name) { html += sections[name](); });

        html += '<section class="sc-section sc-final">' + motifs(3) + '<div class="sc-wrap">' + (page.final.art ? page.final.art(lang) : tile(app)) +
            '<h2>' + esc(L(page.final.title)) + '</h2><p>' + esc(L(page.final.sub)) + '</p><div class="sc-cta">' + stores + '</div></div></section>';

        html += '<div class="sc-wrap"><div class="sc-links"><nav aria-label="' + esc(t('app.legal')) + '"><h2>' + esc(t('app.legal')) + '</h2><ul>' +
            app.legal.map(function (l) { return '<li><a href="' + l.href + '">' + esc(t(l.label || LEGAL_KEYS[l.key])) + '</a></li>'; }).join('') +
            '</ul></nav><nav aria-label="' + esc(t('app.more')) + '"><h2>' + esc(t('app.more')) + '</h2><ul>' +
            apps.filter(function (a) { return a.id !== app.id; }).map(function (a) {
                return '<li><a class="app" href="' + a.id + '/"><i style="background:' + a.color + '">' +
                    (a.logo ? '<img src="' + a.logo + '" alt="">' : esc(a.initials)) + '</i>' + esc(a.name) + '</a></li>';
            }).join('') + '</ul></nav></div></div>';

        root.innerHTML = html;

        var rail = root.querySelector('.sc-rail');
        root.querySelectorAll('.sc-rail-ctrl button').forEach(function (b) {
            b.addEventListener('click', function () { rail.scrollBy({ left: b.dataset.dir * (rail.firstElementChild.offsetWidth + 28), behavior: 'smooth' }); });
        });
        page.extras.forEach(function (x, i) {
            if (x.mount) x.mount(root.querySelector('[data-extra="' + i + '"]'), lang);
        });
    }

    function show(id, page) {
        document.addEventListener('DOMContentLoaded', function () {
            var app = window.IF22_APPS.filter(function (a) { return a.id === id; })[0];
            function draw() { render(document.getElementById('page'), app, page); }
            draw();
            document.addEventListener('if22:lang', draw);
        });
    }

    window.if22Showcase = { show: show, text: text, icon: icon, sticker: sticker, chooser: chooser };
}());
