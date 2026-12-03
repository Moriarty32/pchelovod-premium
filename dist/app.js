(() => {
  'use strict';
  const products = {
    linden: { name: 'Липовый мёд', price: 700, weight: '500 г', image: 'linden.webp', description: 'Светлый мёд с мягким цветочным ароматом и деликатным послевкусием. Попробуйте с творогом, тостом или травяным чаем.', composition: 'Концепция продукта: липовый мёд, 500 г.' },
    buckwheat: { name: 'Гречишный мёд', price: 750, weight: '500 г', image: 'buckwheat.webp', description: 'Тёмный янтарный мёд с ярким ароматом и насыщенными терпкими нотами. Особенно интересен в сочетании с выдержанным сыром, орехами и печёными яблоками.', composition: 'Концепция продукта: гречишный мёд, 500 г.' },
    comb: { name: 'Сотовый мёд', price: 950, weight: '500 г', image: 'comb.webp', description: 'Мёд в натуральных восковых сотах. Необычная текстура и первозданный вкус — для неспешной дегустации маленькими кусочками.', composition: 'Концепция продукта: мёд в восковых сотах, 500 г.' },
    gift: { name: 'Подарочный набор', price: 1900, weight: '3 × 250 г', image: 'gift.webp', description: 'Три баночки мёда в подарочной коробке. Тёплый, красивый жест для близких, друзей или коллег. Наполнение набора согласовывается с продавцом.', composition: 'Концепция набора: 3 баночки мёда по 250 г, подарочная коробка.' }
  };
  const $ = (s, root = document) => root.querySelector(s);
  const money = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';
  const storageKey = 'pchelovod-cart-v1';
  let cart = {};
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    for (const id of Object.keys(products)) if (Number.isInteger(saved?.[id]) && saved[id] > 0) cart[id] = Math.min(99, saved[id]);
  } catch { /* Local storage may be unavailable in private browsers. */ }
  const cartDialog = $('#cart-dialog');
  const contentDialog = $('#content-dialog');
  let toastTimer;
  function toast(message) {
    const el = $('#toast');el.textContent = message;el.classList.add('visible');
    clearTimeout(toastTimer);toastTimer = setTimeout(() => el.classList.remove('visible'), 2600);
  }
  function total() { return Object.entries(cart).reduce((sum, [id, quantity]) => sum + products[id].price * quantity, 0); }
  function persist() { try { localStorage.setItem(storageKey, JSON.stringify(cart)); } catch {} }
  function renderCart() {
    const count = Object.values(cart).reduce((sum, n) => sum + n, 0);
    const badge = $('.cart-count');badge.textContent = count;badge.hidden = !count;
    $('.cart-trigger').setAttribute('aria-label', count ? `Открыть корзину, товаров: ${count}` : 'Открыть корзину');
    $('#cart-footer').hidden = !count;
    if (!count) {
      $('#cart-items').innerHTML = '<div class="empty-cart"><svg aria-hidden="true"><use href="#i-bag"/></svg><h3>ЗДЕСЬ БУДЕТ ВАШ МЁД</h3><p>Начните с любимого вкуса.<br>Или откройте для себя новый.</p><button class="button" id="empty-catalog">Посмотреть мёд</button></div>';
      $('#empty-catalog').onclick = () => {cartDialog.close();$('#honey').scrollIntoView({behavior: 'smooth'});};
    } else {
      $('#cart-items').innerHTML = Object.entries(cart).map(([id, quantity]) => {
        const p = products[id];
        return `<article class="cart-item"><img src="assets/${p.image}" alt="${p.name}" width="76" height="84"><div><h3>${p.name.toUpperCase()}</h3><p class="cart-item-meta">${p.weight} · ${money(p.price)} / шт.</p><div class="cart-item-row"><div class="quantity"><button data-quantity="${id}" data-delta="-1" aria-label="Уменьшить количество: ${p.name}">−</button><span aria-live="polite">${quantity}</span><button data-quantity="${id}" data-delta="1" aria-label="Увеличить количество: ${p.name}" ${quantity >= 99 ? 'disabled' : ''}>+</button></div><span class="cart-item-price">${money(p.price * quantity)}</span></div><button class="remove-item" data-remove="${id}" aria-label="Удалить: ${p.name}">Удалить</button></div></article>`;
      }).join('');
    }
    $('#cart-total').textContent = money(total());
  }
  function add(id) {
    if (!products[id]) return;
    if ((cart[id] || 0) >= 99) { toast('В корзине уже 99 штук этого товара');return; }
    cart[id] = (cart[id] || 0) + 1;persist();renderCart();toast(`${products[id].name} — в корзине`);
    document.querySelectorAll(`.add-button[data-add="${id}"]`).forEach(button => {
      button.classList.add('added');button.innerHTML = '<svg aria-hidden="true"><use href="#i-check"/></svg>';
      setTimeout(() => {button.classList.remove('added');button.innerHTML = '<svg aria-hidden="true"><use href="#i-plus"/></svg>';},1200);
    });
  }
  function showContent(html) {
    if (cartDialog.open) cartDialog.close();
    if (contentDialog.open) contentDialog.close();
    $('#content-body').innerHTML = html;contentDialog.showModal();
  }
  document.addEventListener('click', event => {
    const addButton = event.target.closest('[data-add]');
    if (addButton) add(addButton.dataset.add);
    const detail = event.target.closest('[data-detail]');
    if (detail) {
      const p = products[detail.dataset.detail];
      showContent(`<img class="detail-image" src="assets/${p.image}" alt="${p.name}"><p class="eyebrow">ВЫБЕРИТЕ СВОЙ ХАРАКТЕР</p><h2 id="content-title">${p.name.toUpperCase()}</h2><p>${p.description}</p><p>${p.composition}</p><p class="dialog-notice">Демонстрационная карточка. Состав, происхождение, наличие и цена требуют подтверждения продавцом.</p><div class="detail-buy"><span class="price">${money(p.price)} <small>/ ${p.weight}</small></span><button class="button" data-add="${detail.dataset.detail}">В корзину</button></div>`);
    }
    const quantity = event.target.closest('[data-quantity]');
    if (quantity) {
      const id = quantity.dataset.quantity;
      cart[id] = Math.min(99, (cart[id] || 0) + Number(quantity.dataset.delta));
      if (cart[id] <= 0) delete cart[id];
      persist();renderCart();
      const delta = quantity.dataset.delta;
      const replacement = $(`[data-quantity="${id}"][data-delta="${delta}"]`);
      (replacement || $('[data-close]',cartDialog)).focus();
    }
    const remove = event.target.closest('[data-remove]');
    if (remove) {delete cart[remove.dataset.remove];persist();renderCart();($('[data-remove]',cartDialog) || $('[data-close]',cartDialog)).focus();}
    if (event.target.closest('[data-close]')) event.target.closest('dialog').close();
  });
  $('.cart-trigger').addEventListener('click', () => {renderCart();cartDialog.showModal();});
  for (const dialog of [cartDialog,contentDialog]) {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
  }
  const menuButton = $('.menu-trigger');
  function closeMenu() { $('#mobile-nav').hidden = true;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Открыть меню'); }
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    $('#mobile-nav').hidden = expanded;menuButton.setAttribute('aria-expanded',String(!expanded));menuButton.setAttribute('aria-label',expanded ? 'Открыть меню' : 'Закрыть меню');
  });
  $('#mobile-nav').addEventListener('click', event => {if(event.target.closest('a')) closeMenu();});
  document.addEventListener('keydown', event => {if(event.key === 'Escape') closeMenu();});
  window.matchMedia('(min-width: 801px)').addEventListener('change', event => {if(event.matches) closeMenu();});
  $('#apiary-more').addEventListener('click', () => showContent('<p class="eyebrow">ФИЛОСОФИЯ ПЧЕЛОВОДА</p><h2 id="content-title">У ПРИРОДЫ<br>СВОЙ РИТМ.</h2><p>Пасека начинается с внимания к пчёлам: к состоянию семей, погоде, цветению растений и запасам корма. Каждый сезон складывается по-своему.</p><p>В этой концепции мы показываем спокойную, личную историю бренда. Фотографии пасеки — визуализация, созданная с помощью ИИ.</p><p class="dialog-notice">Перед запуском здесь появятся реальные фотографии, местоположение пасеки и рассказ владельца о своём хозяйстве.</p>'));
  $('.privacy-link').addEventListener('click', () => showContent('<p class="eyebrow">ПРОЗРАЧНО И ПОНЯТНО</p><h2 id="content-title">О ДЕМОНСТРАЦИИ</h2><p>Это дизайн-концепция сайта ПЧЕЛОВОД для согласования с заказчиком. Изображения созданы с помощью ИИ по референсу и предоставленной фотографии.</p><p>Цены, ассортимент, тексты и условия являются демонстрационными. Реальные заказы, оплата и отправка персональных данных не подключены.</p><p>Корзина сохраняется только в локальном хранилище вашего браузера. Вы можете удалить товары в корзине или очистить данные сайта в настройках браузера. Сайт не использует аналитику, рекламные cookies или внешние шрифтовые сервисы.</p>'));
  let orderText = '';
  $('#checkout').addEventListener('click', () => {
    const entries = Object.entries(cart);
    if (!entries.length) return;
    orderText = 'ПЧЕЛОВОД — состав заказа\n\n' + entries.map(([id,n]) => `${products[id].name} (${products[id].weight}) × ${n} — ${money(products[id].price * n)}`).join('\n') + '\n\nИтого: ' + money(total()) + '\nДоставка согласовывается отдельно.\n\nДемонстрация. Заказ не отправлен, оплата не произведена.';
    showContent(`<p class="eyebrow">ПОЧТИ ПОЗНАКОМИЛИСЬ</p><h2 id="content-title">ВАШ ЗАКАЗ</h2><p class="dialog-notice">Это демонстрация. Заказ не отправляется продавцу, оплата не принимается. Сохраните состав, чтобы обсудить его с заказчиком.</p><ul class="order-list">${entries.map(([id,n]) => `<li><span>${products[id].name}<br><small>${products[id].weight} × ${n}</small></span><strong>${money(products[id].price*n)}</strong></li>`).join('')}</ul><div class="order-total"><span>Итого</span><strong>${money(total())}</strong></div><div class="order-actions"><button class="button" id="copy-order">Скопировать состав</button><button class="button button-secondary" id="back-cart">Назад в корзину</button></div>`);
    $('#copy-order').addEventListener('click', async () => {
      try {await navigator.clipboard.writeText(orderText);toast('Состав заказа скопирован');}
      catch {
        if (!$('#order-text')) {
          const label = document.createElement('label');label.htmlFor = 'order-text';label.textContent = 'Состав заказа — выделите и скопируйте:';
          const area = document.createElement('textarea');area.id = 'order-text';area.className = 'order-text';area.value = orderText;area.readOnly = true;
          $('#content-body').append(label,area);area.focus();area.select();
        } else {$('#order-text').focus();$('#order-text').select();}
      }
    });
    $('#back-cart').addEventListener('click', () => {contentDialog.close();cartDialog.showModal();});
  });
  $('#year').textContent = String(new Date().getFullYear());
  renderCart();
})();
