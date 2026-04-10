function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function init() {
  const id = parseInt(getParam('id')) || 0;
  const movie = MOVIES.find(m => m.id === id) || MOVIES[0];

  if (!movie) return;

  document.title = movie.title + ' — MyStream';
  document.getElementById('player-title').textContent = movie.title;
  document.getElementById('player-desc').textContent = movie.description;
  document.getElementById('player-year').textContent = movie.year;
  document.getElementById('player-genre').textContent = movie.genre;
  document.getElementById('player-duration').textContent = movie.duration;

  const frame = document.getElementById('video-frame');
  frame.src = `https://drive.google.com/file/d/${movie.driveId}/preview`;

  const related = MOVIES.filter(m => m.id !== id);
  const grid = document.getElementById('related-grid');
  grid.innerHTML = related.map(m => `
    <a class="movie-card" href="player.html?id=${m.id}">
      <div class="card-thumb">
        <img src="${m.thumbnail}" alt="${m.title}" loading="lazy">
        <div class="card-overlay"><span class="play-icon">&#9654;</span></div>
      </div>
      <div class="card-info">
        <h3>${m.title}</h3>
        <p>${m.year} &bull; ${m.genre} &bull; ${m.duration}</p>
      </div>
    </a>
  `).join('');
}

init();
