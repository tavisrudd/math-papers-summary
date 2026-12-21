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
// Logarithms in the table of Proposition prop:independence.
const rows = {23:[0,1], 97:[3,0], 653:[5,2]};
const svg = document.querySelector('svg');
function mark(name, attrs, label='') {
  const node = document.createElementNS(svg.namespaceURI, name);
  for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
  node.textContent = label;
  svg.append(node);
}
function update() {
  const tests = Array.from(document.querySelectorAll('input:checked'), input => rows[input.value]);
  svg.replaceChildren();
  mark('text',{x:227,y:201},'a');
  mark('text',{x:35,y:14},'b');
  let count = 0;
  for (let a=0; a<7; a++) {
    mark('text',{x:35+28*a,y:220},a);
    mark('text',{x:14,y:201-28*a},a);
    for (let b=0; b<7; b++) {
      const pass = tests.every(([u,v]) => (a*u+b*v)%7 === 0);
      if (pass) count++;
      mark('circle',{cx:35+28*a,cy:197-28*b,r:pass?6:3,class:pass?'pass':''});
    }
  }
  document.querySelector('output').textContent = count === 1
    ? 'Only (0, 0) survives. The classes are independent modulo seven.'
    : count+' pairs survive. Try adding a test.';
}
document.querySelector('fieldset').addEventListener('change',update);
update();
if (PUBLIC) {
  try {
    const theme = parent.document.documentElement.dataset.theme;
    if (theme) document.documentElement.dataset.theme = theme;
  } catch {
    // An embedded standalone figure can have a cross-origin parent.
  }
  document.getElementById('proof').href = '../../read/#proof-prop:independence';
  if (new URLSearchParams(location.search).has('embed')) {
    document.body.classList.add('embed');
    new ResizeObserver(() => parent.postMessage(
      {plateHeight: document.body.offsetHeight}, location.origin
    )).observe(document.querySelector('main'));
  }
}
