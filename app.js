function buildCard(movie) {
  return `
    <a class="movie-card" href="player.html?id=${movie.id}">
      <div class="card-thumb">
        <img src="${movie.thumbnail}" alt="${movie.title}" loading="lazy">
        <div class="card-overlay">
          <span class="play-icon">&#9654;</span>
        </div>
      </div>
      <div class="card-info">
        <h3>${movie.title}</h3>
        <p>${movie.year} &bull; ${movie.genre} &bull; ${movie.duration}</p>
      </div>
    </a>
  `;
}

function init() {
  const grid = document.getElementById('movie-grid');
  grid.innerHTML = MOVIES.map(buildCard).join('');

  const hero = MOVIES[0];
  if (hero) {
    document.getElementById('hero-title').textContent = hero.title;
    document.getElementById('hero-desc').textContent = hero.description;
    document.getElementById('hero-play-btn').href = `player.html?id=${hero.id}`;
    document.querySelector('.hero').style.backgroundImage =
      `linear-gradient(to right, #000 30%, transparent 100%), url('${hero.thumbnail}')`;
  }
}

init();
