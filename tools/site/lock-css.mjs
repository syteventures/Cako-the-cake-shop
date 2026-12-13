// Locked view for laptops and PCs: the whole site is laid out as on a 1920 x 928 browser window, then scaled
// to the real window width with `html { zoom }`, so every laptop and monitor shows the same picture.
// From the normal stylesheet this builds a second copy "solved" for 1920 x 928: width/height media queries are
// decided (kept or dropped) and vw/vh units become px. The normal copy is used on phones, tablets and touch screens.
import postcss from 'postcss';

export const LOCK = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
const W = 1920, H = 928;

const SIZE = /^\((min|max)-(width|height)\s*:\s*([\d.]+)(px|em|rem)\)$/;
// one media query ("a and b") -> true (always), false (never) or the string left after removing decided size tests
function solveQuery(q) {
  const keep = [];
  for (const t of q.split(/\s+and\s+/)) {
    const m = t.trim().match(SIZE);
    if (!m) { keep.push(t.trim()); continue; }
    const v = parseFloat(m[3]) * (m[4] === 'px' ? 1 : 16), x = m[2] === 'width' ? W : H;
    if (m[1] === 'min' ? x < v : x > v) return false;
  }
  return keep.length ? keep.join(' and ') : true;
}

const UNIT = /(-?\d*\.?\d+)(s|l|d)?(vw|vh|vmin|vmax)\b/g;
const px = (n, u) => `${+(n * (u === 'vw' || u === 'vmax' ? W : H) / 100).toFixed(3)}px`;

export function lockCss(css) {
  const normal = postcss.parse(css);
  const locked = normal.clone();
  // fonts are declared once, outside both copies
  const fonts = [];
  normal.walkAtRules('font-face', (r) => { fonts.push(r.clone()); r.remove(); });
  locked.walkAtRules('font-face', (r) => r.remove());

  locked.walkAtRules('media', (r) => {
    const qs = r.params.split(',').map((q) => solveQuery(q.trim()));
    if (qs.includes(true)) r.replaceWith(r.nodes);
    else if (qs.every((q) => q === false)) r.remove();
    else r.params = qs.filter(Boolean).join(', ');
  });
  locked.walkDecls((d) => { d.value = d.value.replace(UNIT, (_, n, _p, u) => px(parseFloat(n), u)); });

  return fonts.map(String).join('\n') +
    `\n@media not all and ${LOCK} {\n${normal.toString()}\n}\n` +
    `@media ${LOCK} {\n:root { --lock-s: tan(atan2(100vw, ${W}px)); }\nhtml { zoom: var(--lock-s); }\n${locked.toString()}\n}\n`;
}
