
var selectedCategory = 'ranks';
var selectedIndex = 1;
var selectedTerm = 'На месяц';
var dialogReturnFocus = null;

var products = {
    ranks: [
        {name:'Цербер',price:14},
        {name:'Маркиз',price:39},
        {name:'Граф',price:59},
        {name:'Орион',price:99},
        {name:'Визирь',price:149},
        {name:'Феникс',price:239},
        {name:'Рыцарь',price:329},
        {name:'Правитель',price:529},
        {name:'Властелин',price:879},
        {name:'Император',price:1299}
    ],
    cases: [
        {name:'Стартовый кейс',price:19},
        {name:'Кейс исследователя',price:49},
        {name:'Кейс героя',price:99},
        {name:'Коллекция сезона',price:149}
    ],
    shards: [
        {name:'100 осколков',price:29},
        {name:'300 осколков',price:69},
        {name:'700 осколков',price:129},
        {name:'1500 осколков',price:249}
    ],
    other: [
        {name:'Цветной ник',price:29},
        {name:'Эффект появления',price:49},
        {name:'Набор эмоций',price:79}
    ]
};

function termPrice(item) {
    return selectedTerm === 'Навсегда' ? item.price * 5 : item.price;
}

function renderProducts() {
    var list = document.getElementById('product-list');
    if (!list) return;

    list.innerHTML = '';

    products[selectedCategory].forEach(function(item, index) {
        var row = document.createElement('div');
        row.className = 'product-row' + (index === selectedIndex ? ' chosen' : '');
        row.setAttribute('role', 'button');
        row.tabIndex = 0;
        row.innerHTML = '<span></span><span class="product-price"></span>';

        row.children[0].textContent = item.name;
        row.children[1].textContent = 'от ' + item.price + ' ₽ ›';

        function choose() {
            selectedIndex = index;
            renderProducts();
        }

        row.addEventListener('click', choose);

        row.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                choose();
            }
        });

        list.appendChild(row);
    });

    var p = products[selectedCategory][selectedIndex];

    document.getElementById('preview-name').textContent = p.name;
    document.getElementById('product-name').textContent = p.name;

    document.getElementById('preview-image').src =
        selectedCategory === 'cases'
            ? 'assets/images/chest.webp'
            : 'assets/images/player.webp';

    document.getElementById('preview-image').alt =
        selectedCategory === 'cases'
            ? 'Сундук с кейсом'
            : 'Персонаж BloodMine';

    var details = selectedCategory === 'ranks'
        ? '<li>Название в чате — <span>' + p.name + '</span></li><li>Оформление профиля — <span>цвет и стиль</span></li><li>Дополнительный набор — <span>предметы</span></li><li>Коллекция эффектов — <span>для персонажа</span></li>'
        : '<li>Выбранный набор — <span>' + p.name + '</span></li><li>Описание игровой коллекции</li><li>Содержимое можно посмотреть в каталоге</li>';

    document.getElementById('product-description').innerHTML =
        '<ul>' + details + '</ul>';

    document.getElementById('choose-product').textContent =
        'Выбрать за ' + termPrice(p) + ' ₽';
}

function setCategory(category) {
    if (!products[category]) return;

    selectedCategory = category;
    selectedIndex = 0;

    document.querySelectorAll('.tab').forEach(function(t) {
        var a = t.getAttribute('data-category') === category;
        t.classList.toggle('active', a);
        t.setAttribute('aria-pressed', String(a));
    });

    renderProducts();
}

function setTerm(el, term) {
    selectedTerm = term;

    document.querySelectorAll('.terms span').forEach(function(t) {
        var a = t === el;
        t.classList.toggle('selected', a);
        t.setAttribute('aria-pressed', String(a));
    });

    document.getElementById('choose-product').textContent =
        'Выбрать за ' +
        termPrice(products[selectedCategory][selectedIndex]) + ' ₽';
}

function openDialog(title, text) {
    var d = document.getElementById('dialog');
    if (!d) return;

    dialogReturnFocus = document.activeElement;

    document.getElementById('dialog-title').textContent = title;
    document.getElementById('dialog-text').textContent = text;

    d.classList.add('visible');

    var c = d.querySelector('.modal-close');
    if (c) c.focus();
}

function closeDialog() {
    var d = document.getElementById('dialog');
    if (!d) return;

    d.classList.remove('visible');

    if (dialogReturnFocus && dialogReturnFocus.focus) {
        dialogReturnFocus.focus();
    }
}

function selectProduct() {
    var p = products[selectedCategory][selectedIndex];

    openDialog(
        p.name,
        'Вы выбрали «' + p.name + '», срок: ' +
        selectedTerm.toLowerCase() + ', цена: ' +
        termPrice(p) +
        ' ₽. Это демонстрация каталога: оплата и выдача игровых товаров недоступны.'
    );
}

function showReward(name) {
    openDialog(
        name,
        'Пример награды «' + name +
        '». Здесь можно изучить оформление коллекции. Получение предметов на игровом сервере не подключено.'
    );
}

function toggleRule(el) {
    var r = el.parentNode;
    var opened = r.classList.toggle('open');

    el.setAttribute('aria-expanded', String(opened));

    var b = el.querySelector('b');
    if (b) b.textContent = opened ? '−' : '+';
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        var d = document.getElementById('dialog');

        if (d && d.classList.contains('visible')) {
            closeDialog();
        }
    }

    if ((e.key === 'Enter' || e.key === ' ') &&
        e.target.classList.contains('modal-close')) {
        e.preventDefault();
        closeDialog();
    }

    if ((e.key === 'Enter' || e.key === ' ') &&
        e.target.classList.contains('rule-heading')) {
        e.preventDefault();
        toggleRule(e.target);
    }

    if ((e.key === 'Enter' || e.key === ' ') &&
        e.target.classList.contains('tab')) {
        e.preventDefault();
        setCategory(e.target.getAttribute('data-category'));
    }

    if ((e.key === 'Enter' || e.key === ' ') &&
        e.target.matches('.terms span')) {
        e.preventDefault();
        setTerm(e.target, e.target.textContent.trim());
    }
});

renderProducts();

var dialog = document.getElementById('dialog');

if (dialog) {
    dialog.addEventListener('click', function(e) {
        if (e.target === this) closeDialog();
    });
}
