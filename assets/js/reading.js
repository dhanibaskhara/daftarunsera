(() => {
  const list = document.getElementById('reading-grid');
  const pool = document.getElementById('reading-pool');
  if (!list || !pool?.content) return;
  const cards = [...list.children, ...pool.content.querySelectorAll('li')];
  const take = list.children.length;
  for (let i = 0; i < take; i++) {
    const next = i + Math.floor(Math.random() * (cards.length - i));
    [cards[i], cards[next]] = [cards[next], cards[i]];
  }
  list.replaceChildren(...cards.slice(0, take));
})();