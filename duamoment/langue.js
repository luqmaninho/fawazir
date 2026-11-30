// Garde la langue choisie en bas de page, pour que l'accueil français ne renvoie pas vers une autre langue.
document.querySelectorAll('.langues a').forEach(function (a) {
  a.addEventListener('click', function () { try { localStorage.setItem('duamoment.langue', a.lang); } catch (e) {} });
});
