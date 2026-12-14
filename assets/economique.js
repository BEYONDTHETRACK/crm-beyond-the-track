// Bascule de la cle de repartition des charges partagees (donnees d'exemple).
(function () {
  var ca = [4200, 1150, 640, 0], fixes = [48, 49, 29, 0], pct = [0.4, 0.3, 0.2, 0.1];
  var total = 5990, partagees = 200;
  function eur(n) { return Math.round(n).toLocaleString('fr-FR') + ' \u20ac'; }
  function rendu(mode) {
    for (var i = 0; i < 4; i++) {
      var k = mode === 'fixe' ? pct[i] : ca[i] / total;
      var part = k * partagees;
      document.getElementById('k' + i).textContent = Math.round(k * 100) + ' %';
      document.getElementById('p' + i).textContent = eur(part);
      document.getElementById('r' + i).textContent = eur(ca[i] - fixes[i] - part);
    }
    document.getElementById('bFixe').classList.toggle('on', mode === 'fixe');
    document.getElementById('bPro').classList.toggle('on', mode === 'pro');
    document.getElementById('modeNote').textContent = mode === 'fixe'
      ? 'Mode actuel : pourcentage fixe, r\u00e9gl\u00e9 \u00e0 la main pour chaque marque.'
      : 'Mode actuel : prorata du chiffre d\'affaires du mois. Une marque sans recette ne porte aucune charge partag\u00e9e.';
    var labels = document.querySelectorAll('.modeLabel');
    for (var j = 0; j < labels.length; j++) labels[j].textContent = mode === 'fixe' ? 'Pourcentage fixe' : 'Prorata du CA';
  }
  document.getElementById('bFixe').addEventListener('click', function () { rendu('fixe'); });
  document.getElementById('bPro').addEventListener('click', function () { rendu('pro'); });
  rendu('fixe');
})();
