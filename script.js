// ===== Initialize Animated Background =====
VANTA.NET({
  el: "#vanta-bg",
  color: 0x7c3aed,
  backgroundColor: 0xf9fafb,
  points: 12,
  maxDistance: 20,
  spacing: 15,
});

// ===== DOM ELEMENTS =====
const countrySelect = document.getElementById('country-select');
const flag = document.getElementById('country-flag');
const name = document.getElementById('country-name');
const songsLink = document.getElementById('spotify-songs-link');
const artistsLink = document.getElementById('spotify-artists-link');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');


// ===== COUNTRY DATA =====
const countries = {
  us: { name: 'United States', flag: 'https://flagcdn.com/w80/us.png' },
  in: { name: 'India', flag: 'https://flagcdn.com/w80/in.png' }
};

// ===== COUNTRY SELECTION HANDLER =====
countrySelect.addEventListener('change', () => {
  const selected = countrySelect.value;
  const country = countries[selected];

  // Update flag and country name
  flag.src = country.flag;
  name.textContent = country.name;

  // Update Spotify URLs
  const baseUrl = `https://charts.spotify.com/charts/view/regional-${selected}-weekly/latest`;
  songsLink.href = baseUrl;
  artistsLink.href = baseUrl.replace('regional', 'artist');
});

// ===== Initialize Feather Icons =====
feather.replace();
