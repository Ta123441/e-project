// Small JavaScript for the menu, visitor counter and bottom ticker.
const menu = document.getElementById('navMenu');
document.getElementById('menuToggle').addEventListener('click', function () {
  menu.classList.toggle('open');
  this.setAttribute('aria-expanded', menu.classList.contains('open'));
});

// This counter is stored in this browser only (not a shared website-wide count).
let visits = Number(localStorage.getItem('alpineVisits') || 0) + 1;
localStorage.setItem('alpineVisits', visits);
document.getElementById('visitorCount').textContent = visits;

document.getElementById('year').textContent = new Date().getFullYear();
function updateTicker(locationText) {
  const now = new Date();
  document.getElementById('tickerText').textContent =
    'Date: ' + now.toLocaleDateString() + ' | Time: ' + now.toLocaleTimeString() + ' | Location: ' + locationText;
}
updateTicker('Checking location...');
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    function (position) {
      updateTicker(position.coords.latitude.toFixed(2) + ', ' + position.coords.longitude.toFixed(2));
    },
    function () { updateTicker('Location unavailable'); }
  );
} else updateTicker('Geolocation not supported');
setInterval(function () {
  const text = document.getElementById('tickerText').textContent.split(' | Location: ');
  updateTicker(text[1] || 'Location unavailable');
}, 1000);

// Close the mobile menu after selecting a section.
menu.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    menu.classList.remove('open');
    document.getElementById('menuToggle').setAttribute('aria-expanded', 'false');
  });
});
