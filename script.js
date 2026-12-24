// 첫 화면의 크기를 창에 맞추고, 마우스를 따라 시점을 조금 돌린다.
{
  const world = document.getElementById('world');
  const hero = document.querySelector('.hero');

  const fit = () => {
    const narrow = innerWidth <= 860;
    const byWidth = innerWidth / (narrow ? 660 : 1280);
    const byHeight = hero.clientHeight / (narrow ? 1080 : 800);
    world.style.setProperty('--s', Math.min(byWidth, byHeight, 1.25).toFixed(3));
  };
  fit();
  addEventListener('resize', fit);

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!still && matchMedia('(hover: hover)').matches) {
    hero.addEventListener('pointermove', (e) => {
      const x = e.clientX / innerWidth - 0.5;
      const y = e.clientY / hero.clientHeight - 0.5;
      world.style.setProperty('--turn', `${(x * 10).toFixed(2)}deg`);
      world.style.setProperty('--tilt', `${(-8 - y * 5).toFixed(2)}deg`);
    });
  }
}
