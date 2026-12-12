const YM_ID = 115043521;

function track(eventName, params = {}) {
  if (typeof gtag === 'function') {
    gtag('event', eventName, params);
  }
  if (typeof ym === 'function') {
    ym(YM_ID, 'reachGoal', eventName, params);
  }
}

let count = 0;
let total = 0;

track('view_item_list', { item_list_name: 'Восток' });

document.querySelectorAll('.add').forEach(btn => {
  btn.addEventListener('click', () => {
    const dish = btn.closest('.dish');
    const price = Number(dish.dataset.price);
    count += 1;
    total += price;
    document.getElementById('count').textContent = count;
    document.getElementById('total').textContent = total;

    track('add_to_cart', {
      currency: 'KZT',
      value: price,
      items: [{ item_name: dish.dataset.name, price: price, quantity: 1 }]
    });
  });
});

document.getElementById('toCheckout').addEventListener('click', () => {
  if (count === 0) return;
  document.getElementById('checkout').style.display = 'block';

  track('begin_checkout', { currency: 'KZT', value: total, items_count: count });
});

document.getElementById('pay').addEventListener('click', () => {
  const paymentType = document.getElementById('payment').value;

  track('add_payment_info', { currency: 'KZT', value: total, payment_type: paymentType });

  const orderId = 'ORD-' + Date.now();
  document.getElementById('checkout').style.display = 'none';
  document.getElementById('success').style.display = 'block';
  document.getElementById('orderId').textContent = orderId;

  track('purchase', {
    transaction_id: orderId,
    currency: 'KZT',
    value: total,
    payment_type: paymentType
  });
});