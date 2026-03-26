/* =============================================
   FOOD MAB — script.js
   ============================================= */

const DEFAULT_DATA = {
    whatsapp:  '5511999999999',
    storeName: 'Food Mab',
    status:    'open',
    hours:     'Terça a Domingo, 18h às 23h',
    address:   'Rua das Pizzas, 123, Centro, São Paulo – SP',
    instagram: 'https://www.instagram.com/food.mab',
    about: [
        'Na Food Mab, cada pizza conta uma história de dedicação e paixão pela culinária. Desde os nossos primeiros fornos, mantemos o compromisso de entregar sabor e qualidade em cada fatia.',
        'Usamos apenas ingredientes frescos e selecionados, combinados com receitas tradicionais e um toque de criatividade que faz toda a diferença.'
    ],
    menu: {
        salgadas: [
            { id:'s1', name:'Margherita Especial',  emoji:'🍕', description:'Molho de tomate artesanal, mussarela de búfala, manjericão fresco e azeite extra virgem', badge:'best', badgeText:'Mais Pedida', priceG:'49,90', priceM:'39,90' },
            { id:'s2', name:'Pepperoni Supreme',    emoji:'🥓', description:'Pepperoni importado, mussarela especial e orégano selecionado', badge:'', badgeText:'', priceG:'54,90', priceM:'44,90' },
            { id:'s3', name:'Calabresa Gourmet',    emoji:'🍖', description:'Calabresa artesanal defumada, cebola caramelizada e pimentões grelhados', badge:'new', badgeText:'Novidade', priceG:'47,90', priceM:'37,90' },
            { id:'s4', name:'Frango com Catupiry',  emoji:'🍗', description:'Frango desfiado temperado, catupiry original cremoso e milho verde', badge:'', badgeText:'', priceG:'52,90', priceM:'42,90' },
            { id:'s5', name:'Vegetariana',           emoji:'🥬', description:'Abobrinha, berinjela, tomate cereja, rúcula fresca e parmesão', badge:'', badgeText:'', priceG:'51,90', priceM:'41,90' },
            { id:'s6', name:'Quatro Queijos',        emoji:'🧄', description:'Mussarela, catupiry, gorgonzola e parmesão com toque de azeite', badge:'promo', badgeText:'Promoção', priceG:'55,90', priceM:'45,90' }
        ],
        doces: [
            { id:'d1', name:'Chocolate com Morango', emoji:'🍫', description:'Chocolate belga derretido, morangos frescos fatiados e leite condensado', badge:'best', badgeText:'Favorita', priceG:'44,90', priceM:'34,90' },
            { id:'d2', name:'Banana com Canela',      emoji:'🍌', description:'Banana caramelizada, canela, doce de leite e granola crocante', badge:'', badgeText:'', priceG:'42,90', priceM:'32,90' },
            { id:'d3', name:'Romeu e Julieta',        emoji:'🍓', description:'Goiabada cremosa, mussarela especial e raspas de limão siciliano', badge:'new', badgeText:'Novidade', priceG:'43,90', priceM:'33,90' }
        ],
        bebidas: [
            { id:'b1', name:'Refrigerante Lata',  emoji:'🥤', description:'Coca-Cola, Guaraná, Fanta — 350ml gelado', badge:'', badgeText:'', priceF:'6,00' },
            { id:'b2', name:'Cerveja Long Neck',  emoji:'🍺', description:'Heineken, Budweiser ou Stella Artois — 355ml', badge:'', badgeText:'', priceF:'11,00' },
            { id:'b3', name:'Água Mineral',        emoji:'💧', description:'Com ou sem gás — 500ml', badge:'', badgeText:'', priceF:'4,00' },
            { id:'b4', name:'Suco Natural',        emoji:'🧃', description:'Laranja, maracujá ou limão — 400ml', badge:'', badgeText:'', priceF:'12,00' }
        ],
        combos: [
            { id:'c1', name:'Combo Família', emoji:'🎉', description:'2 pizzas grandes à sua escolha + 2 refrigerantes 2L', badge:'promo', badgeText:'Economize R$ 15', priceOld:'124,80', priceNew:'109,90' },
            { id:'c2', name:'Combo Casal',   emoji:'💑', description:'1 pizza grande + 1 pizza doce média + 2 cervejas long neck', badge:'new', badgeText:'Lançamento', priceOld:'88,80', priceNew:'79,90' },
            { id:'c3', name:'Combo Solo',    emoji:'🍕', description:'1 pizza média + 1 refrigerante lata + 1 suco natural', badge:'promo', badgeText:'Economize R$ 10', priceOld:'63,90', priceNew:'53,90' }
        ]
    }
};

function loadData() {
    try {
        const saved = localStorage.getItem('foodmab_config');
        if (saved) return JSON.parse(saved);
    } catch(e) {}
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

const DATA = loadData();

function waLink(msg) {
    const num = (DATA.whatsapp || '').replace(/\D/g,'');
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(msg);
}
function defaultWaLink() {
    return waLink('Olá, ' + DATA.storeName + '! Gostaria de fazer um pedido. 🍕');
}

function applyGlobalData() {
    document.querySelectorAll('[data-wa-default]').forEach(el => { el.href = defaultWaLink(); });
    document.querySelectorAll('[data-field="hours"]').forEach(el => { el.textContent = DATA.hours; });
    document.querySelectorAll('[data-field="address"]').forEach(el => { el.innerHTML = DATA.address; });
    document.querySelectorAll('[data-field="instagram"]').forEach(el => { el.href = DATA.instagram; });

    var aboutEl = document.getElementById('about-text');
    if (aboutEl) aboutEl.innerHTML = DATA.about.map(function(p){ return '<p>' + p + '</p>'; }).join('');

    var heroBadge = document.getElementById('hero-status');
    if (heroBadge) {
        if (DATA.status === 'open') {
            heroBadge.innerHTML = '<span class="badge-dot"></span> Aberto agora &nbsp;•&nbsp; ' + DATA.hours;
            heroBadge.style.cssText = 'border-color:rgba(37,211,102,0.3);color:#25D366;background:rgba(37,211,102,0.12)';
        } else {
            heroBadge.innerHTML = '<span class="badge-dot" style="background:#E53935"></span> Fechado no momento &nbsp;•&nbsp; ' + DATA.hours;
            heroBadge.style.cssText = 'border-color:rgba(229,57,53,0.3);color:#E53935;background:rgba(229,57,53,0.1)';
        }
    }

    var contactWaText = document.getElementById('contact-wa-text');
    if (contactWaText) {
        var n = DATA.whatsapp.replace(/\D/g,'');
        contactWaText.textContent = n.replace(/(\d{2})(\d{1})(\d{4})(\d{4})/,'($1) $2$3-$4');
    }
}

var WA_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';

function renderMenu() {
    renderCategory('salgadas', false, false);
    renderCategory('doces',    false, false);
    renderCategory('bebidas',  true,  false);
    renderCategory('combos',   false, true);
}

function renderCategory(cat, isBebida, isCombo) {
    var grid = document.querySelector('#tab-' + cat + ' .menu-grid');
    if (!grid) return;
    var items = (DATA.menu && DATA.menu[cat]) ? DATA.menu[cat] : [];
    grid.innerHTML = items.map(function(item) {
        var badge = (item.badge && item.badgeText) ? '<span class="card-badge ' + item.badge + '">' + item.badgeText + '</span>' : '';
        var priceHTML, price, label;

        if (isCombo) {
            priceHTML = '<div class="card-sizes card-sizes--combo"><span class="price-old">De R$ ' + item.priceOld + '</span><span class="price-new">Por R$ ' + item.priceNew + '</span></div>';
            price = item.priceNew; label = 'Pedir combo';
        } else if (isBebida) {
            priceHTML = '<div class="card-sizes"><span>R$ ' + item.priceF + '</span></div>';
            price = item.priceF; label = 'Adicionar';
        } else {
            priceHTML = '<div class="card-sizes">' + (item.priceG ? '<span>G: R$ ' + item.priceG + '</span>' : '') + (item.priceM ? '<span>M: R$ ' + item.priceM + '</span>' : '') + '</div>';
            price = item.priceG || item.priceM; label = 'Pedir agora';
        }

        return '<div class="menu-card fade-in">' + badge + '<div class="card-image' + (isBebida ? ' card-image--sm' : '') + '" style="--emoji:\'' + item.emoji + '\'"></div><div class="card-body"><h3>' + item.name + '</h3><p>' + item.description + '</p>' + priceHTML + '<button class="btn btn-order" data-pizza="' + item.name + '" data-preco="R$ ' + price + '">' + WA_SVG + ' ' + label + '</button></div></div>';
    }).join('');
}

function setupOrderButtons() {
    document.addEventListener('click', function(e) {
        var btn = e.target.closest('.btn-order');
        if (!btn) return;
        var msg = 'Olá, ' + DATA.storeName + '! Quero pedir:\n\n🍕 *' + btn.dataset.pizza + '* — ' + btn.dataset.preco + '\n\nPoderia confirmar disponibilidade e prazo de entrega?';
        window.open(waLink(msg), '_blank', 'noopener,noreferrer');
    });
}

function setupTabs() {
    var tabBtns   = document.querySelectorAll('.tab-btn');
    var tabPanels = document.querySelectorAll('.tab-content');
    tabBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            tabBtns.forEach(function(b){ b.classList.remove('active'); b.setAttribute('aria-selected','false'); });
            tabPanels.forEach(function(p){ p.classList.remove('active'); });
            btn.classList.add('active'); btn.setAttribute('aria-selected','true');
            var panel = document.getElementById('tab-' + btn.dataset.tab);
            if (panel) {
                panel.classList.add('active');
                panel.querySelectorAll('.fade-in:not(.visible)').forEach(function(el){ setTimeout(function(){ el.classList.add('visible'); }, 50); });
            }
        });
    });
}

function setupHeader() {
    var header = document.getElementById('header');
    if (!header) return;
    window.addEventListener('scroll', function(){ header.classList.toggle('scrolled', window.scrollY > 40); }, { passive:true });
}

function setupMobileNav() {
    var toggle   = document.getElementById('navToggle');
    var navLinks = document.getElementById('navLinks');
    if (!toggle || !navLinks) return;
    toggle.addEventListener('click', function() {
        var open = toggle.classList.toggle('active');
        navLinks.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
    });
    navLinks.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
            toggle.classList.remove('active'); navLinks.classList.remove('active');
            toggle.setAttribute('aria-expanded','false'); document.body.style.overflow = '';
        });
    });
    window.addEventListener('resize', function() {
        if (window.innerWidth >= 768) {
            toggle.classList.remove('active'); navLinks.classList.remove('active'); document.body.style.overflow = '';
        }
    });
}

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (!target) return;
            e.preventDefault();
            var offset = (document.getElementById('header') || {offsetHeight:72}).offsetHeight;
            window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior:'smooth' });
        });
    });
}

function setupScrollTop() {
    var btn = document.getElementById('scrollTop');
    if (!btn) return;
    window.addEventListener('scroll', function(){ btn.classList.toggle('visible', window.scrollY > 500); }, { passive:true });
    btn.addEventListener('click', function(){ window.scrollTo({ top:0, behavior:'smooth' }); });
}

function setupFadeIn() {
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(e) { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold:0.1, rootMargin:'0px 0px -40px 0px' });
    document.querySelectorAll('.fade-in').forEach(function(el){ observer.observe(el); });
}

document.addEventListener('DOMContentLoaded', function() {
    renderMenu();
    applyGlobalData();
    setupOrderButtons();
    setupTabs();
    setupHeader();
    setupMobileNav();
    setupSmoothScroll();
    setupScrollTop();
    setupFadeIn();
});
