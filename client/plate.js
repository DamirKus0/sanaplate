const plate = document.querySelector('#plate');
const wheel = plate.querySelector('.plate-wheel');
const sectors = [...wheel.querySelectorAll('.sector')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const drawings = [
  [/яйцо|яичница|омлет/i, 'egg'],
  [/авокадо/i, 'avocado'],
  [/хлеб|тост/i, 'bread'],
  [/курин|индейк/i, 'chicken'],
  [/^рис |гречка|каша|киноа|булгур/i, 'rice'],
  [/яблоко/i, 'apple'],
  [/банан/i, 'banana'],
  [/лосось|форель|тунец|треска|скумбрия|минтай|карп/i, 'fish'],
  [/брокколи/i, 'broccoli'],
];

function illustration(item) {
  const name = drawings.find(([pattern]) => pattern.test(item.foodName))?.[1] ?? 'bowl';
  const art = document.createElement('span');
  art.className = 'food-art';
  art.title = item.foodName + ' · ' + item.grams + ' г · ' + Math.round(item.calories) + ' ккал';
  const scale = Math.min(1.12, 0.78 + Math.sqrt(item.grams / 100) * 0.22);
  art.style.setProperty('--size', scale);
  art.innerHTML = '<svg aria-hidden="true"><use href="./foods.svg#' + name + '"/></svg>';
  return art;
}

export function renderPlate(entries, names, add, expand) {
  let filled = 0;
  for (const sector of sectors) {
    const meal = sector.dataset.meal;
    const items = entries.filter(entry => entry.meal === meal);
    const kcal = Math.round(items.reduce((sum, item) => sum + item.calories, 0));
    const label = items.length ? kcal + ' ккал' : 'Добавить';
    sector.setAttribute('aria-label', names[meal] + ', ' + label);
    sector.onclick = () => items.length ? expand(meal) : add(meal);

    const content = document.createElement('span');
    content.className = 'sector-content';
    const title = document.createElement('strong');
    title.textContent = names[meal];
    if (items.length) {
      filled++;
      const food = document.createElement('span');
      food.className = 'food-group';
      food.append(...items.slice(-3).map(illustration));
      const count = document.createElement('span');
      count.className = 'sector-count';
      count.textContent = label;
      if (items.length > 3) count.textContent += ' · +' + (items.length - 3);
      content.append(food, title, count);
    } else {
      const plus = document.createElement('span');
      plus.className = 'sector-plus';
      plus.textContent = '+';
      content.append(plus, title);
    }
    sector.replaceChildren(content);
  }
  const complete = filled === sectors.length;
  if (complete && !plate.classList.contains('complete') && !reducedMotion.matches && !drag) {
    spinTo(Math.round(angle / 90) * 90 + 90);
  }
  plate.classList.toggle('complete', complete);
}

let angle = 0;
let frame;
let drag;

function rotate(value) {
  angle = value;
  wheel.style.setProperty('--angle', angle + 'deg');
}

function spinTo(target) {
  cancelAnimationFrame(frame);
  if (reducedMotion.matches) return rotate(target);
  const start = performance.now();
  const from = angle;
  const duration = Math.min(650, 250 + Math.abs(target - from) * 2);
  function tick(now) {
    const progress = Math.min(1, Math.max(0, now - start) / duration);
    rotate(target + (from - target) * (1 - progress) ** 3);
    if (progress < 1) frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
}

function turn(steps) {
  spinTo((Math.round(angle / 90) + steps) * 90);
}
plate.querySelector('#turn').addEventListener('click', () => turn(1));
plate.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    turn(event.key === 'ArrowRight' ? 1 : -1);
  }
});

function pointerAngle(event) {
  const rect = plate.getBoundingClientRect();
  const dx = event.clientX - rect.left - rect.width / 2;
  const dy = event.clientY - rect.top - rect.height / 2;
  return Math.atan2(dy, dx) * 180 / Math.PI;
}

plate.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0 || event.target.closest('#turn')) return;
  cancelAnimationFrame(frame);
  const target = event.target.closest('button') ?? plate;
  target.setPointerCapture(event.pointerId);
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY,
    last: pointerAngle(event), time: event.timeStamp, speed: 0, moved: false };
});

plate.addEventListener('pointermove', event => {
  if (event.pointerId !== drag?.id) return;
  if (!drag.moved && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 6) return;
  drag.moved = true;
  plate.classList.add('dragging');
  const next = pointerAngle(event);
  // Кратчайший поворот при переходе через границу от 180° к −180°.
  const delta = (next - drag.last + 540) % 360 - 180;
  const speed = delta / Math.max(8, event.timeStamp - drag.time);
  drag.speed = 0.6 * drag.speed + 0.4 * speed;
  drag.last = next;
  drag.time = event.timeStamp;
  rotate(angle + delta);
});

function release(event) {
  if (event.pointerId !== drag?.id) return;
  const glide = !reducedMotion.matches && event.timeStamp - drag.time < 80
    ? Math.max(-70, Math.min(70, drag.speed * 90)) : 0;
  spinTo(Math.round((angle + glide) / 90) * 90);
  plate.classList.remove('dragging');
  if (drag.moved) {
    const stopClick = e => e.stopPropagation();
    plate.addEventListener('click', stopClick, { capture: true, once: true });
    setTimeout(() => plate.removeEventListener('click', stopClick, true), 300);
  }
  drag = null;
}
plate.addEventListener('pointerup', release);
plate.addEventListener('pointercancel', release);
plate.addEventListener('lostpointercapture', release);
