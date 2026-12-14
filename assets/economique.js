// Bascule de la cle de repartition des charges partagees.
(function () {
  function rendu(mode) {
    document.getElementById('bFixe').classList.toggle('on', mode === 'fixe');
    document.getElementById('bPro').classList.toggle('on', mode === 'pro');
    var c = document.querySelectorAll('.cle');
    for (var i = 0; i < c.length; i++) c[i].textContent = mode === 'fixe' ? '\u00c0 d\u00e9finir' : '\u2014';
    document.getElementById('modeNote').textContent = mode === 'fixe'
      ? 'Mode actuel : pourcentage fixe, \u00e0 r\u00e9gler \u00e0 la main pour chaque marque.'
      : 'Mode actuel : prorata du chiffre d\'affaires du mois. Calcul\u00e9 d\u00e8s qu\'il y a des recettes.';
  }
  document.getElementById('bFixe').addEventListener('click', function () { rendu('fixe'); });
  document.getElementById('bPro').addEventListener('click', function () { rendu('pro'); });
  rendu('fixe');
})();
