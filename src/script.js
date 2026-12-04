
document.addEventListener('click', function (e) {
  document.querySelectorAll('.user-menu[open]').forEach(function (menu) {
    if (!menu.contains(e.target)) menu.removeAttribute('open');
  });
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.user-menu[open]').forEach(function (menu) { menu.removeAttribute('open'); });
  }
});
