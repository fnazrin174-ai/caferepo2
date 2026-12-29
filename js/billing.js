function addToCart(itemId) {
  const item = menuItems.find(m => m.id === itemId);
  if (!item) return;
  const existing = cart.find(c => c.id === itemId);
  existing ? existing.qty += 1 : cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
  saveState(); updateCartUI(); showToast(`Added ${item.name} to your bill`);
}

function changeQty(itemId, delta) {
  const entry = cart.find(c => c.id === itemId);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) cart = cart.filter(c => c.id !== itemId);
  saveState(); updateCartUI();
}

function removeFromCart(itemId) { cart = cart.filter(c => c.id !== itemId); saveState(); updateCartUI(); }
function clearCart() { cart = []; saveState(); updateCartUI(); showToast('Bill cleared.'); }

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('navCartBadge').textContent = totalCount;
  document.getElementById('bottomCartBadge').textContent = totalCount;
  const cartList = document.getElementById('cartList');
  cartList.innerHTML = cart.length === 0
    ? `<div class="cart-empty">Your bill is currently empty.</div>`
    : cart.map(item => `
      <div class="cart-item">
        <div><strong>${item.name}</strong><div style="font-size:0.82rem;color:#5a6e7f;">₹${item.price.toFixed(2)} each</div></div>
        <div class="qty-control"><button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button><span>${item.qty}</span><button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button></div>
        <div class="cart-item-total">₹${(item.price * item.qty).toFixed(2)}</div>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
      </div>
    `).join('');
  updateReceipt();
}

function updateReceipt() {
  document.getElementById('recCustomer').textContent = document.getElementById('customerName').value.trim() || 'Walk-in Guest';
  document.getElementById('recTable').textContent = document.getElementById('tableNumber').value.trim() || '—';
  document.getElementById('recDate').textContent = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  const recItems = document.getElementById('receiptItems');
  recItems.innerHTML = cart.length === 0
    ? `<tr><td colspan="3" style="text-align:center;color:#7b8794;">No items added yet</td></tr>`
    : cart.map(i => `<tr><td>${i.name}</td><td style="text-align:center;">${i.qty}</td><td style="text-align:right;">₹${(i.price * i.qty).toFixed(2)}</td></tr>`).join('');
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const gst = subtotal * 0.05;
  document.getElementById('recSubtotal').textContent = `₹${subtotal.toFixed(2)}`;
  document.getElementById('recGst').textContent = `₹${gst.toFixed(2)}`;
  document.getElementById('recGrandTotal').textContent = `₹${(subtotal + gst).toFixed(2)}`;
}

async function downloadReceiptPDF() {
  const receiptEl = document.getElementById('receiptPrintable');
  if (typeof window.html2canvas === 'function' && window.jspdf?.jsPDF) {
    const canvas = await window.html2canvas(receiptEl, { scale: 2, backgroundColor: '#ffffff' });
    const pdf = new window.jspdf.jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const w = Math.min(pdf.internal.pageSize.getWidth() - 30, 120);
    const h = (canvas.height * w) / canvas.width;
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', (pdf.internal.pageSize.getWidth() - w) / 2, 18, w, h);
    pdf.save('Frost_and_Brew_Receipt.pdf');
    showToast('Receipt PDF downloaded!');
  } else window.print();
}

function printReceipt() { window.print(); }
window.addEventListener('DOMContentLoaded', updateCartUI);