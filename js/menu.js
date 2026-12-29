let activeCategory = 'All';

function filterMenu(category, btnEl) {
  activeCategory = category;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  renderMenu();
}

function toggleAddItemForm() {
  document.getElementById('addItemPanel').classList.toggle('open');
}

function renderMenu() {
  const grid = document.getElementById('menuGrid');
  const filtered = activeCategory === 'All' ? menuItems : menuItems.filter(i => i.category === activeCategory);
  grid.innerHTML = filtered.map(item => `
    <article class="menu-card">
      <div class="menu-photo-wrap">
        <span class="category-tag">${item.category}</span>
        ${item.photo ? `<img src="${item.photo}" alt="${item.name}" />` : `<div class="photo-placeholder"><span>${item.emoji || '☕'}</span><div>Upload a Photo</div></div>`}
        <label class="upload-photo-btn">📷 Upload Photo<input type="file" accept="image/*" onchange="handleCardPhotoUpload(event, ${item.id})" /></label>
      </div>
      <div class="menu-card-body">
        <div class="menu-card-top"><h3>${item.name}</h3><span class="menu-price">₹${item.price.toFixed(0)}</span></div>
        <p class="menu-desc">${item.desc}</p>
        <button class="btn-bill" onclick="addToCart(${item.id})">+ Add to Bill</button>
      </div>
    </article>
  `).join('');
  if (typeof populateFavoriteItemDropdown === 'function') populateFavoriteItemDropdown();
}

function handleCardPhotoUpload(event, itemId) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const item = menuItems.find(m => m.id === itemId);
    if (item) { item.photo = e.target.result; saveState(); renderMenu(); showToast(`Photo updated for ${item.name}!`); }
  };
  reader.readAsDataURL(file);
}

function addNewMenuItem(event) {
  event.preventDefault();
  const name = document.getElementById('newItemName').value.trim();
  const category = document.getElementById('newItemCategory').value;
  const price = parseFloat(document.getElementById('newItemPrice').value);
  const desc = document.getElementById('newItemDesc').value.trim();
  const file = document.getElementById('newItemPhoto').files[0];
  const saveItem = (photo = '') => {
    menuItems.unshift({ id: Date.now(), name, category, price, desc, emoji: '☕', photo });
    saveState(); renderMenu(); document.getElementById('newItemForm').reset(); toggleAddItemForm();
  };
  if (file) {
    const reader = new FileReader();
    reader.onload = e => saveItem(e.target.result);
    reader.readAsDataURL(file);
  } else saveItem();
}

window.addEventListener('DOMContentLoaded', renderMenu);