/*
  CodeLingo — script.js
  Só uma coisinha: o menu do perfil (canto direito) fecha sozinho
  quando a pessoa clica fora dele ou aperta Esc.
  (abrir e fechar ao clicar no perfil já é automático, pela tag <details>)
*/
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
