// Navigation is synchronous. Animation is decorative and can be interrupted at any point.
const canvas = document.getElementById('canvas');
const graph = document.getElementById('graph');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let cleanup;
export function stopDrill() { cleanup?.(); }
for (const type of ['pointerdown', 'wheel', 'keydown']) {
  document.addEventListener(type, stopDrill, { capture: true, passive: true });
}
window.addEventListener('resize', stopDrill);
reduced.addEventListener('change', stopDrill);

function branch(pages, ancestor, page) {
  while (page?.parent && page.parent !== ancestor.id) page = pages.get(page.parent);
  return page?.parent === ancestor.id ? page.id : null;
}

function nodeBox(svg, id) {
  return [...svg.querySelectorAll('.node')].find(n => n.dataset.id === id)?.getBoundingClientRect();
}

export function prepareDrill(pages, from, to) {
  stopDrill();
  const old = graph.firstElementChild;
  if (!old || !from || from === to || reduced.matches || !old.animate ||
      getComputedStyle(canvas).visibility !== 'visible') return;
  const down = branch(pages, from, to);
  const up = down ? null : branch(pages, to, from);
  if (!down && !up) return;
  const before = old.getBoundingClientRect();
  const start = down && nodeBox(old, down);
  return () => {
    const next = graph.firstElementChild;
    const area = canvas.getBoundingClientRect();
    const at = start || nodeBox(next, up);
    if (!at?.width || !area.width || reduced.matches) return;
    const x = at.left + at.width / 2 - area.left;
    const y = at.top + at.height / 2 - area.top;
    if (x < 0 || y < 0 || x > area.width || y > area.height) return;
    const layer = document.createElement('div');
    layer.className = 'drill-overlay';
    layer.inert = true;
    layer.setAttribute('aria-hidden', 'true');
    const live = document.getElementById('graph-stage');
    const sheet = document.createElement('div');
    sheet.className = 'drill-sheet';
    const frame = document.createElement('div');
    frame.className = 'drill-frame';
    // Retire the old SVG outside the live graph. Keep its original scale and pan.
    old.removeAttribute('id');
    old.classList.add('departing');
    for (const el of old.querySelectorAll('[id]')) el.removeAttribute('id');
    Object.assign(old.style, {position:'absolute',left: before.left-area.left+'px', top: before.top-area.top+'px',
      width: before.width+'px', height: before.height+'px'});
    sheet.append(old);
    layer.append(sheet, frame);
    canvas.insertBefore(layer, down ? live : live.nextSibling);
    const detail = down ? live : sheet;
    detail.classList.add('drill-detail');
    const dx = x - area.width/2;
    const dy = y - area.height/2;
    const miniature = 'perspective(1100px) translate('+dx+'px,'+dy+'px) rotateX(28deg) scale(.16)';
    const back = 'perspective(1100px) translateY(-24px) rotateX(15deg) scale(.87)';
    const front = 'perspective(1100px) translateY(0) rotateX(0) scale(1)';
    const animations = [];
    const play = (el, frames, duration = 680) => {
      animations.push(el.animate(frames, { duration, easing: 'cubic-bezier(.34,.02,.18,1)',
        direction: down ? 'normal' : 'reverse', fill: 'both' }));
    };
    cleanup = () => {
      cleanup = null;
      detail.classList.remove('drill-detail');
      layer.remove();
      for (const a of animations) a.cancel();
    };
    try {
      play(down ? sheet : live, [{transform:front,opacity:1},
        {offset:.5,transform:back,opacity:.45},{transform:back,opacity:0}]);
      play(detail, [{transform:miniature,opacity:0},{offset:.14,transform:miniature,opacity:1},
        {offset:.86,transform:front,opacity:1},{transform:front,opacity:1}]);
      const rect = 'translate('+dx+'px,'+dy+'px) scale('+at.width/area.width+','+at.height/area.height+')';
      play(frame,[{transform:rect,opacity:1},{offset:.14,transform:rect,opacity:1},
        {offset:.83,transform:'scale(.99)',opacity:.35},{transform:'scale(1)',opacity:0}]);
      const done = cleanup;
      animations[0].onfinish = () => { if (cleanup === done) done(); };
    } catch { stopDrill(); }
  };
}
