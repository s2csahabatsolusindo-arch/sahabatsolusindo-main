(function(){
  // Hero carousel
  const track = document.getElementById('hero-track');
  const dots = document.querySelectorAll('#hero-dots .dot');
  const car = document.getElementById('hero-carousel');
  if (track && car) {
    let index = 0;
    const total = track.children.length;
    const go = (i) => {
      index = (i + total) % total;
      const w = track.firstElementChild.clientWidth;
      track.scrollTo({ left: index * w, behavior: 'smooth' });
      dots.forEach((d, k) => d.classList.toggle('active', k === index));
    };
    car.querySelectorAll('.car-nav').forEach(btn => {
      btn.addEventListener('click', () => go(index + Number(btn.dataset.dir)));
    });
    dots.forEach(d => d.addEventListener('click', () => go(Number(d.dataset.index))));
    setInterval(() => go(index + 1), 4000);
  }

  // Clients scroller
  const cs = document.getElementById('clients-scroll');
  const prev = document.getElementById('clients-prev');
  const next = document.getElementById('clients-next');
  if (cs && prev && next) {
    prev.addEventListener('click', () => cs.scrollBy({ left: -cs.offsetWidth * 0.75, behavior: 'smooth' }));
    next.addEventListener('click', () => cs.scrollBy({ left:  cs.offsetWidth * 0.75, behavior: 'smooth' }));
  }
})();
