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
'use strict';
const PUBLIC=true;
const bounds = [[8 * 290 ** 2, 300 ** 2], [8 * 314 ** 2, 299 ** 2]];
const [lower, upper] = bounds;
const candidates = document.querySelectorAll('input[name="candidate"]');
const pointer = document.getElementById('pointer');
const comparison = document.getElementById('comparison');
function select(candidate) {
  pointer.setAttribute('transform', `translate(${(candidate - 8) * 132} 0)`);
  if (candidate * lower[1] <= lower[0]) {
    comparison.textContent = `${candidate} lies below the lower bound.`;
  } else if (candidate * upper[1] >= upper[0]) {
    comparison.textContent = `${candidate} lies above the upper bound.`;
  } else {
    comparison.textContent = `${candidate} lies strictly between both bounds. Positivity gives T = T*.`;
  }
}
for (const input of candidates) {
  input.addEventListener('change', () => select(Number(input.value)));
}
select(8);
if (PUBLIC) {
  try {
    const theme = parent.document.documentElement.dataset.theme;
    if (theme) document.documentElement.dataset.theme = theme;
  } catch {
    // An embedded standalone figure can have a cross-origin parent.
  }
  document.getElementById('proof').href = '../../read/#proof-lem:separation';
  if (new URLSearchParams(location.search).has('embed')) {
    document.body.classList.add('embed');
    new ResizeObserver(() => parent.postMessage(
      {plateHeight: document.body.offsetHeight}, location.origin
    )).observe(document.querySelector('main'));
  }
}
