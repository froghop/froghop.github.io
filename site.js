const entries = [...document.querySelectorAll('.entry')];
const buttons = [...document.querySelectorAll('.filter-btn')];
const recentNews = document.getElementById('recent-news');

function matches(entry, filter) {
  return filter === 'all' || entry.dataset.type.split(' ').includes(filter);
}

buttons.forEach(btn => {
  btn.querySelector('.count').textContent =
    '(' + entries.filter(e => matches(e, btn.dataset.filter)).length + ')';

  btn.addEventListener('click', () => {
    buttons.forEach(b => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });

    entries.forEach(e => e.hidden = !matches(e, btn.dataset.filter));
  });
});


if (recentNews) {
  fetch('news.html')
    .then(response => response.text())
    .then(html => {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const items = [...doc.querySelectorAll('.news-item')];
      recentNews.innerHTML = items.slice(0, 4)
        .map(item => item.outerHTML).join('');
    });
}