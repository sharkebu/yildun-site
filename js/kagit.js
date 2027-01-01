/* Kapaklar: JavaScript yoksa kapak hiç görünmez, yazı açık durur. */
document.querySelectorAll('.kapak').forEach(function (k) {
  var b = k.querySelector('button'), ic = k.querySelector('.ic');
  b.hidden = false;
  ic.setAttribute('aria-hidden', 'true');
  b.addEventListener('click', function () {
    var acik = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', acik);
    ic.setAttribute('aria-hidden', !acik);
  });
});
