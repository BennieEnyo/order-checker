const menu = [
  { name: 'Amala', price: 3.5 },
  { name: 'Jollof Rice', price: 2.5 },
  { name: 'Akpu', price: 5.0 }
];

for (let i = 0; i < menu.length; i++) {
  const item = menu[i];
  const qtyStr = prompt(`How many ${item.name} do you want?`);
  const qty = parseInt(qtyStr, 10) || 0;
  const total = qty * item.price;
  console.log(`${qty} x ${item.name} @ #${item.price.toFixed(2)} = #${total.toFixed(2)}`);
  alert(`Total for ${item.name}: #${total.toFixed(2)}`);
}
