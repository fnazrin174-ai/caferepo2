let selectedRating = 5;

function setupStarRating() {
  const stars = document.querySelectorAll('#starSelector .star-btn');
  const paint = (limit, cls) => stars.forEach(s => s.classList.toggle(cls, Number(s.dataset.value) <= limit));
  stars.forEach(star => {
    const val = Number(star.dataset.value);
    star.addEventListener('mouseenter', () => paint(val, 'hovered'));
    star.addEventListener('mouseleave', () => paint(0, 'hovered'));
    star.addEventListener('click', () => { selectedRating = val; paint(selectedRating, 'active'); });
  });
  paint(selectedRating, 'active');
}

function populateFavoriteItemDropdown() {
  const select = document.getElementById('fbItem');
  if (!select) return;
  select.innerHTML = menuItems.map(i => `<option value="${i.name}">${i.name}</option>`).join('');
}

function renderFeedback() {
  document.getElementById('reviewCount').textContent = feedbacks.length;
  document.getElementById('reviewsGrid').innerHTML = feedbacks.map(fb => `
    <div class="review-card">
      <div class="review-top"><strong>${fb.name}</strong><span class="review-stars">${'★'.repeat(fb.rating)}${'☆'.repeat(5 - fb.rating)}</span></div>
      <div class="review-fav">Favorite: ${fb.item}</div>
      <p>"${fb.comment}"</p>
      <div style="margin-top:10px;font-size:0.75rem;color:#5a6e7f;">${fb.date}</div>
    </div>
  `).join('');
}

function submitFeedback(event) {
  event.preventDefault();
  feedbacks.unshift({
    id: Date.now(),
    name: document.getElementById('fbName').value.trim(),
    item: document.getElementById('fbItem').value,
    rating: selectedRating,
    comment: document.getElementById('fbComment').value.trim(),
    date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
  });
  saveState(); renderFeedback(); event.target.reset();
}

window.addEventListener('DOMContentLoaded', () => {
  setupStarRating();
  populateFavoriteItemDropdown();
  renderFeedback();
});