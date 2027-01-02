'use strict';
// A drawing scales with its width, and its labels would scale with it. Give
// each drawing the prose size in its own units, so that labels match the text.
const figureType=(()=>{
  // In a narrow drawing the labels give way a little before they collide, but
  // never below four fifths of the prose.
  const CROWDED=27,LEAST=.8;
  const size=svg=>{
    const box=svg.viewBox.baseVal,width=svg.getBoundingClientRect().width;
    if(!box?.width||!width)return;
    const prose=parseFloat(getComputedStyle(svg).getPropertyValue('--t'))||16;
    const full=prose*box.width/width;
    svg.style.setProperty('--svg',Math.max(LEAST*full,Math.min(full,box.width/CROWDED)).toFixed(2)+'px');
  };
  const resized=new ResizeObserver(entries=>{for(const {target} of entries)size(target)}),seen=new WeakSet();
  return root=>{
    const find=()=>{for(const svg of root.querySelectorAll('svg[viewBox]'))if(!seen.has(svg)){seen.add(svg);size(svg);resized.observe(svg)}};
    find();new MutationObserver(find).observe(root,{childList:true,subtree:true});
  };
})();
// The Reader owns the palette of same-origin embedded figures. Keep files
// opened directly or embedded on another origin under their own control.
(() => {
  if (window === parent || !new URLSearchParams(location.search).has('embed')) return;
  let host;
  try {
    host = parent.document.documentElement;
  } catch {
    return;
  }
  const root = document.documentElement;
  function followTheme() {
    const theme = host.dataset.theme === 'carbon' ? 'carbon' : 'atlas';
    root.dataset.theme = theme;
    // Chromium can paint its own canvas despite a transparent body when
    // the frame follows the OS scheme instead of the selected Reader theme.
    root.style.colorScheme = theme === 'carbon' ? 'dark' : 'light';
  }
  root.style.background = document.body.style.background = 'transparent';
  const observer = new MutationObserver(followTheme);
  function connect() {
    followTheme();
    observer.observe(host, {attributeFilter: ['data-theme']});
  }
  connect();
  addEventListener('pagehide', () => observer.disconnect());
  addEventListener('pageshow', event => { if (event.persisted) connect(); });
})();
const PUBLIC=true;

if (PUBLIC) document.querySelector('#theorem-link').href = '../../read/#thm:budgets';
const theme = localStorage.getItem('theme')
  ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'carbon' : 'atlas');
document.documentElement.dataset.theme = theme;

const measures = [...document.querySelectorAll('#measure button')];
let minimizeMean = true;
const frequency = document.querySelector('#frequency');
const stems = document.querySelector('#stems');
const readout = document.querySelector('#readout');

function updateDeficits() {
  const selected = Number(frequency.value);
  const deficit = k => minimizeMean ? 1 - (-1) ** k : Math.PI / 2;

  stems.innerHTML = Array.from({length: 10}, (_, i) => {
    const k = i + 1;
    const x = 44 + i * 30;
    const y = 124 - 50 * deficit(k);
    const highlight = k === selected ? ' selected' : '';
    return `<path d="M${x} 124V${y}" class="stem${highlight}"/>
      <circle cx="${x}" cy="${y}" r="${highlight ? 4 : 2.5}" class="${highlight}"/>
      <text x="${x}" y="145" text-anchor="middle">${k}</text>`;
  }).join('');

  const shown = minimizeMean ? deficit(selected) : 'π/2';
  const mean = minimizeMean ? '1' : 'π/2';
  const peak = minimizeMean ? '2' : 'π/2';
  readout.textContent = `k = ${selected} · deficit = ${shown} · mean = ${mean} · peak = ${peak}`;
}
for (const button of measures) button.addEventListener('click', () => {
  minimizeMean = button.dataset.measure === 'mean';
  for (const other of measures) other.setAttribute('aria-pressed', String(other === button));
  updateDeficits();
});
frequency.addEventListener('input', updateDeficits);
updateDeficits();
figureType(document.body);
// Inside the Reader the frame takes the height of its content.
if (PUBLIC && new URLSearchParams(location.search).has('embed')) {
  const main = document.querySelector('main');
  new ResizeObserver(() => parent.postMessage(
    {plateHeight: Math.ceil(main.getBoundingClientRect().height)}, location.origin
  )).observe(main);
}
