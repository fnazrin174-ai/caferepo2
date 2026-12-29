function navigateTo(pageId, pushToHistory = true) {
  const currentActive = document.querySelector('.page.active');
  const currentId = currentActive ? currentActive.id.replace('page-', '') : 'home';
  if (pushToHistory && pageId !== currentId) pageHistory.push(pageId);

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`page-${pageId}`)?.classList.add('active');
  document.querySelector(`.nav-btn[data-page="${pageId}"]`)?.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBack() {
  if (pageHistory.length > 1) {
    pageHistory.pop();
    navigateTo(pageHistory[pageHistory.length - 1], false);
  } else {
    navigateTo('home', false);
  }
}

let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}