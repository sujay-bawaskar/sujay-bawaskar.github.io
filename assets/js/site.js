const chips = document.querySelector('.chips');

if (chips) {
  const buttons = [...chips.querySelectorAll('button')];
  const rows = [...document.querySelectorAll('.rows > li')];
  const count = document.getElementById('count');
  chips.hidden = false;

  const show = (topic) => {
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.topic === topic));
    for (const r of rows) r.hidden = topic !== '' && !r.dataset.topics.split(' ').includes(topic);
    const shown = rows.filter((r) => !r.hidden).length;
    count.textContent = `${shown} ${shown === 1 ? 'role' : 'roles'} shown`;
  };

  chips.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (button) show(button.dataset.topic);
  });
  for (const hex of document.querySelectorAll('.hex a')) {
    hex.addEventListener('click', () => show(hex.dataset.topic));
  }
}

const print = document.getElementById('print');
if (print) {
  print.hidden = false;
  print.addEventListener('click', () => window.print());
}
