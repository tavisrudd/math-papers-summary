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
// Symbols in formulas, the cards that define them, and the popup. The Reader and the proof explorer share this.
// scopesOf(node) lists the places whose definitions hold at a node, from the widest to the innermost.
const symbolSelector='[data-symbol]';
// Links to a result or a source among the connections.
const nodeSelector='a[href*="#node/"]';
// A menu may grow to the bottom of the window, or of the pane that clips it. It scrolls only beyond that.
function fitMenu(box,pane,margin=12){
  const clipped=pane&&getComputedStyle(pane).overflowY!=='visible';
  const bottom=Math.min(innerHeight,clipped?pane.getBoundingClientRect().bottom:innerHeight);
  box.style.maxHeight=Math.max(160,bottom-box.getBoundingClientRect().top-margin)+'px';
}
function createNotation(symbols,macros){
const element=(tag,text,cls)=>Object.assign(document.createElement(tag),{textContent:text},cls&&{className:cls});
const debugKey='paper-desk:symbol-check';
let debug=false;
try{debug=localStorage.getItem(debugKey)==='on'}catch{}
const visible=entry=>entry?.state==='reviewed'||(debug&&!!entry);
const reviewLabel=entry=>entry.state+(entry.fault?' · '+entry.fault:'');
function syncTarget(target){
  const id=target.dataset.notationSymbol;
  const entry=symbols[id];
  const active=visible(entry);
  if(active){
    target.dataset.symbol=id;
    target.setAttribute('aria-label',entry.title+(entry.state==='reviewed'?'':' · '+reviewLabel(entry)));
  }else{
    delete target.dataset.symbol;
    target.removeAttribute('aria-label');
    target.classList.remove('matching','listed');
  }
  target.classList.toggle('notation-pending',active&&entry.state!=='reviewed');
  if(target.classList.contains('diagram-symbol'))target.hidden=!active;
}
function setDebug(on){
  debug=on;
  try{if(on)localStorage.setItem(debugKey,'on');else localStorage.removeItem(debugKey)}catch{}
  for(const target of document.querySelectorAll('[data-notation-symbol]'))syncTarget(target);
}
const definitions=new Map();
symbols.forEach((entry,i)=>{
  if(!definitions.has(entry.scope))definitions.set(entry.scope,new Map());
  for(const form of entry.forms)definitions.get(entry.scope).set(form,i);
});
function identify(target,scope,spelling){
  const id=definitions.get(scope)?.get(spelling);
  if(id===undefined)return false;
  const entry=symbols[id];
  target.dataset.notationSymbol=id;
  target.dataset.form=entry.forms.indexOf(spelling);
  syncTarget(target);
  return true;
}
const rawMath=new Map();
const skipped=new RegExp('^(?:'+[
  '\\\\begin\\{array\\}(?:\\[[^\\]]*\\])?\\{(?:[^{}]|\\{[^{}]*\\})*\\}', '\\\\(?:begin|end|tag|label|hspace|vspace|phantom|href)\\*?\\{[^{}]*\\}',
  '\\\\(?:text(?:up|it|bf|rm|sf|tt|normal)?|[mh]box|operatorname\\*?|math(?:rm|bb|cal|sf|bf|frak|it|tt|scr))(?:\\{(?:[^{}]|\\{[^{}]*\\})*\\}|\\s+[A-Za-z])',
  '\\\\(?:m?kern|m?skip|hskip|raisebox|rule)\\s*-?[0-9.]+\\s*[a-z]{2}', '\\\\\\\\\\[[^\\]]*\\]', '\\\\rm\\s+[A-Za-z]+', '\\\\[a-zA-Z]+', '\\\\[^a-zA-Z]'
].join('|')+')');
const onOperator=/(?:\\(?:otimes|oplus|boxtimes|times|cong|simeq|sim|sum|prod|int|bigoplus)|\||\\operatorname\{[a-zA-Z]+\}(?:\^(?:[0-9]|\{[0-9]+\}))?)_$/;
function markNotation(block,scopesOf){
  const walker=document.createTreeWalker(block,NodeFilter.SHOW_TEXT);
  for(let node;node=walker.nextNode();){
    if(!node.data.includes('\\(')&&!node.data.includes('\\['))continue;
    const scope=new Map();
    for(const place of scopesOf(node))for(const [form,i] of definitions.get(place)||[])scope.set(form,i);
    if(!scope.size)continue;
    const forms=[...scope.keys()].sort((a,b)=>b.length-a.length);
    function decorate(source){
      let tex='';
      for(let i=0;i<source.length;){
        const rest=source.slice(i);
        const form=forms.find(f=>{
          // A subscript belongs to the name before it, unless it stands on an operator as in \\otimes_\\Q or \\sum_d.
          if(!rest.startsWith(f)||source[i-1]==='_'&&!onOperator.test(source.slice(0,i)))return false;
          const after=rest[f.length]||'';
          // The d of a differential such as dx is not a symbol.
          if(f==='d'&&/[a-zA-Z]/.test(after)&&(source.includes('\\int')||source.slice(0,i).endsWith('\\,')))return false;
          // A run of letters in a formula is a product, so each letter is a symbol of its own.
          // Only a control word such as \\tau would swallow the letters after it.
          return after!=='_'&&!(/\\[a-zA-Z]+$/.test(f)&&/[a-zA-Z]/.test(after));
        });
        if(form){
          const id=scope.get(form);
          // Attach both scripts to the same base in expressions like C_6^2.
          const power=form.includes('_')?rest.slice(form.length).match(/^\^(?:\{[^{}]*\}|[0-9])/)?.[0]:'';
          // In a spelling such as f(X) the argument keeps its own definition.
          const argument=form.match(/^(.+)\(([a-zA-Z]+)\)$/);
          const token=argument&&[...argument[2]].every(letter=>scope.has(letter))?argument[1]:form+(power||'');
          tex+='{\\htmlData{symbol='+id+',form='+symbols[id].forms.indexOf(form)+'}{'+token+'}}';
          i+=token.length;
        }else{
          // Skip what is not a symbol: names set upright, control words, environments with their columns, and lengths.
          const token=rest.match(skipped)?.[0]||rest[0];
          // Words set inside a formula may hold formulas of their own.
          tex+=/^\\(?:text|[mh]box)/.test(token)?token.replace(/(\\\(|\$)([\s\S]*?)(\\\)|\$)/g,(_,open,inner,close)=>open+decorate(inner)+close):token;i+=token.length;
        }
      }
      if(tex!==source)rawMath.set(tex,source);
      return tex;
    }
    node.data=node.data.replace(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g,
      (original,inline,display)=>original.slice(0,2)+decorate(inline??display)+original.slice(-2));
  }
}
function render(block,scopesOf){
  markNotation(block,scopesOf);
  renderMathInElement(block,{macros,throwOnError:false,strict:false,
    trust:ctx=>ctx.command==='\\htmlData'&&Object.keys(ctx.attributes).length===2&&
      /^\d+$/.test(ctx.attributes['data-symbol'])&&/^\d+$/.test(ctx.attributes['data-form'])&&
      !!symbols[ctx.attributes['data-symbol']]?.forms[ctx.attributes['data-form']]});
  // Preserve the author's TeX when readers copy a formula.
  for(const el of block.querySelectorAll('annotation[encoding="application/x-tex"]')){
    const original=rawMath.get(el.textContent);
    if(original)el.textContent=original;
  }
  rawMath.clear();
  for(const el of block.querySelectorAll(symbolSelector)){
    el.dataset.notationSymbol=el.dataset.symbol;
    syncTarget(el);
  }
  // A browser may break a line between a formula and the punctuation after it. Keep them together,
  // and let the formula break between its parts as before.
  for(const el of block.querySelectorAll('.math.inline:has(.katex)')){
    const after=el.nextSibling,marks=after?.nodeType===3&&after.data.match(/^[-.,;:!?)\]’”]+/)?.[0];
    if(!marks)continue;
    after.data=after.data.slice(marks.length);
    el.append(marks);
    el.classList.add('closed');
    for(const part of [...el.querySelectorAll('.katex-html>.base')].slice(0,-1))part.after(document.createElement('wbr'));
  }
}
// The card of a definition. follow(entry) opens its source.
function definitionBox(entry,spelling,href,follow,scopesOf){
  const box=element('div','','definition');
  const title=element('h3',entry.title);
  const notation=element('span','');
  if(spelling)katex.render(spelling,notation,{macros});
  title.prepend(notation,' ');
  box.append(element('small',entry.frame+(spelling?' · Notation':'')));
  if(spelling)box.append(title);
  if(entry.state!=='reviewed')box.append(element('p',reviewLabel(entry),'notation-status'));
  box.append(element('p',entry.kind,'kind'),
    element('p',entry.meaning),...(entry.limits?[element('p',entry.limits,'limits')]:[]));
  const footer=element('small',''),see=element('a','See '+entry.origin);
  see.href=href;
  see.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();e.stopPropagation();
    follow(entry);
  };
  footer.append(see);
  box.append(footer);
  for(const part of box.querySelectorAll('p'))part.textContent=part.textContent.replace(/\$([^$]+)\$/g,'\\($1\\)');
  render(box,scopesOf);
  return box;
}
return {symbols,identify,render,definitionBox,visible,reviewLabel,setDebug,get debug(){return debug}};
}
// One popup beside a link or a symbol. fill(target) returns its content, or nothing when there is none to show.
function createPeek(peek,fill){
const mouse=matchMedia('(hover:hover) and (pointer:fine)');
let previewTimer,previewLink;
function preview(link){
  const content=fill(link);
  if(!content)return;
  hidePreview();
  peek.replaceChildren(...content);
  positionPreview(link);
}
function hidePreview(){
  clearTimeout(previewTimer);
  previewLink?.removeAttribute('aria-describedby');
  previewLink=null;
  peek.hidden=true;
}
function positionPreview(link){
  peek.hidden=false;peek.scrollTop=0;
  const r=link.getBoundingClientRect(),w=peek.offsetWidth,h=peek.offsetHeight;
  peek.style.left=Math.max(10,Math.min(r.left-22,innerWidth-w-10))+'px';
  // Leave the next line free where there is room, so the pointer can move down to the links on it.
  const line=Math.max(20,parseFloat(getComputedStyle(link).lineHeight)||0),room=innerHeight-r.bottom-h-18;
  peek.style.top=(room>line?r.bottom+line+12:room>0?r.bottom+8:Math.max(10,r.top-h-8))+'px';
  link.setAttribute('aria-describedby','peek');
  previewLink=link;
}
function leavePreview(){
  clearTimeout(previewTimer);
  previewTimer=setTimeout(hidePreview,240);
}
function bindPreviews(container,selector){
  container.addEventListener('pointerover',e=>{
    if(!mouse.matches||e.pointerType!=='mouse')return;
    const link=e.target.closest(selector);
    if(!link||link===previewLink)return;
    clearTimeout(previewTimer);
    previewTimer=setTimeout(()=>{if(link.isConnected&&link.matches(selector))preview(link)},170);
  });
  container.addEventListener('pointerout',e=>{
    const old=e.target.closest(selector);
    if(old&&!old.contains(e.relatedTarget))leavePreview();
  });
  container.addEventListener('scroll',hidePreview,true);
}
peek.onpointerenter=()=>clearTimeout(previewTimer);
peek.onpointerleave=leavePreview;
window.addEventListener('resize',hidePreview);
return {preview,hidePreview,bindPreviews};
}
// Names the symbols of a text in its margin, beside the line where each block first uses them. The reader switches
// it on with a box that says so. Symbol debug also checks for letters without a definition. Each choice holds for
// every Reader and explorer of the site until it is switched off.
function createMargin({container,blocks,isReady=()=>true,notation,macros,before=()=>{},after=()=>{},onDebug=()=>{}}){
const {symbols}=notation;
const element=(tag,text)=>Object.assign(document.createElement(tag),{textContent:text});
const marginKey='paper-desk:margin-notation';
const boxes=new Set();
let notes=null,notesFrame=0,wanted=false;
const noteCache=new Map();
let checked=new WeakSet();
const noteSizes=new ResizeObserver(()=>scheduleNotes());
function scheduleNotes(){
  if(!notes)return;
  cancelAnimationFrame(notesFrame);
  notesFrame=requestAnimationFrame(placeNotes);
}
function markUndefined(block){
  // The titles of cited works are not part of the notation.
  if(checked.has(block)||block.closest('#references')||block.matches('#references~*'))return;
  checked.add(block);
  for(const el of block.querySelectorAll('.katex-html .mord')){
    // Upright names, operators, words and accents are not symbols.
    if(!el.childElementCount&&/^(?!\p{Lm})[\p{L}∇]\p{M}*$/u.test(el.textContent)&&
      !el.closest('[data-notation-symbol],.mop,.text,.mathrm,.textrm'))el.classList.add('undefined-symbol');
  }
}
function symbolNote(id,form){
  const key=id+' '+form;
  if(!noteCache.has(key)){
    const note=element('span',''),spelling=element('span','');
    katex.render(symbols[id].forms[form],spelling,{macros,throwOnError:false,strict:false});
    note.dataset.symbol=id;note.dataset.form=form;
    note.append(spelling,' '+symbols[id].title);
    if(symbols[id].state!=='reviewed'){
      note.classList.add('notation-pending');
      note.append(' · '+notation.reviewLabel(symbols[id]));
    }
    noteCache.set(key,note);
  }
  return noteCache.get(key).cloneNode(true);
}
function placeNotes(){
  if(!notes||!container.clientWidth)return;
  const origin=container.getBoundingClientRect().top-container.scrollTop;
  const lines=[];
  for(const [n,block] of blocks().entries()){
    if(!isReady(block))continue;
    if(notation.debug)markUndefined(block);
    const seen=new Set();
    let line;
    for(const el of block.querySelectorAll('.katex-html [data-symbol]')){
      const key=el.dataset.symbol+' '+el.dataset.form;
      if(seen.has(key))continue;
      const r=el.getBoundingClientRect();
      if(!r.width)continue;
      seen.add(key);
      const middle=(r.top+r.bottom)/2-origin;
      // Indices and fractions stay with their line.
      if(!line||Math.abs(middle-line.middle)>14)lines.push(line={middle,notes:[]});
      const note=symbolNote(el.dataset.symbol,el.dataset.form);
      note.dataset.block=n;
      line.notes.push(note);
    }
  }
  lines.sort((a,b)=>a.middle-b.middle);
  notes.style.width=parseFloat(getComputedStyle(container).paddingRight)-28+'px';
  const rows=lines.map(line=>{
    const row=element('div','');
    line.notes.forEach((note,i)=>row.append(...(i?[' · ']:[]),note));
    return row;
  });
  notes.replaceChildren(...rows);
  // A crowded line pushes the notes below it down.
  const heights=rows.map(row=>row.offsetHeight);
  let free=0;
  rows.forEach((row,i)=>{
    const top=Math.max(free,lines[i].middle-8);
    row.style.top=top+'px';
    free=top+heights[i]+1;
  });
  matchNote();
}
// Pointing at a symbol makes its note stand out, and pointing at a note makes the symbol stand out
// wherever its paragraph uses it. This holds after the notes are placed again.
let pointed=null;
function matchNote(target=pointed){
  pointed=target;
  for(const el of container.querySelectorAll('.matching'))el.classList.remove('matching');
  if(!notes||!target)return;
  const {id,form,n,fromNote}=target;
  const same=`[data-symbol="${id}"][data-form="${form}"]`;
  notes.querySelector(`${same}[data-block="${n}"]`)?.classList.add('matching');
  if(fromNote)for(const el of blocks()[n]?.querySelectorAll('.katex-html '+same)||[])el.classList.add('matching');
}
container.addEventListener('pointerover',e=>{
  if(!notes)return;
  const note=e.target.closest('.symbol-notes [data-block]'),symbol=note||e.target.closest('.katex-html [data-symbol]');
  matchNote(symbol&&{id:symbol.dataset.symbol,form:symbol.dataset.form,
    n:note?+note.dataset.block:blocks().findIndex(block=>block.contains(symbol)),fromNote:!!note});
});
container.addEventListener('pointerleave',()=>matchNote(null));
function refresh(){
  if(!notes)return;
  checked=new WeakSet();
  noteSizes.disconnect();
  for(const el of [container,...blocks()])noteSizes.observe(el);
  placeNotes();
}
function apply(){
  const on=wanted||notation.debug;
  before();
  if(on&&!notes){
    notes=element('div','');
    notes.className='symbol-notes';
    notes.setAttribute('aria-hidden','true');
    container.append(notes);
  }else if(!on&&notes){
    cancelAnimationFrame(notesFrame);
    noteSizes.disconnect();
    notes.remove();
    notes=null;
    matchNote(null);
  }
  container.classList.toggle('margin-notes',on);
  container.classList.toggle('symbol-check',notation.debug);
  after();
  if(on)refresh();
  for(const [box,isDebug] of boxes){
    if(box.isConnected)box.checked=isDebug?notation.debug:wanted;else boxes.delete(box);
  }
}
function choose(margin,debug){
  const changed=debug!==notation.debug;
  wanted=margin;
  try{if(wanted)localStorage.setItem(marginKey,'on');else localStorage.removeItem(marginKey)}catch{}
  if(changed)notation.setDebug(debug);
  apply();
  if(changed)onDebug();
}
document.addEventListener('keydown',e=>{
  if(!e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.repeat||e.code!=='Backquote'&&e.key!=='`')return;
  e.preventDefault();
  choose(wanted,!notation.debug);
});
return {
  schedule:scheduleNotes,refresh,
  start(){
    try{wanted=localStorage.getItem(marginKey)==='on'}catch{}
    apply();
    if(notation.debug)onDebug();
  },
  toggle(){
    const controls=element('span','');
    controls.className='notation-controls';
    for(const [isDebug,title] of [[false,'Notation in margins'],[true,'Symbol debug']]){
      // The public site does not offer it. Alt+` still switches it there.
      if(isDebug&&/(^|\.)github\.io$/.test(location.hostname))continue;
      const label=element('label',''),box=element('input','');
      label.className='margin-toggle';
      box.type='checkbox';
      box.checked=isDebug?notation.debug:wanted;
      box.onchange=()=>isDebug?choose(wanted,box.checked):choose(box.checked,notation.debug);
      boxes.add([box,isDebug]);
      label.append(box,element('span',title));
      controls.append(label);
    }
    return controls;
  }
};
}
'use strict';
// The page of one result: its statement and proof as printed, what the proof uses, what depends on it, and its sources.
// explorer.py takes the passages from the finished Reader. api comes from createReader in reader.js.
function createExplorer($,api){
  const {element,jump,sourceCard,relations}=api;
  const {results,outline,references,reading,scopes,anchors}=JSON.parse($('passages').textContent);
  const notation=createNotation(JSON.parse($('notation').textContent),profile?.macros||{});
  const {symbols}=notation;
  const subsectionScopes=new Map();
  for(const {scope,members=[]} of symbols){
    for(const member of members)subsectionScopes.set(member,scope);
  }
  function notationScopes(places){
    return places.flatMap(place=>{
      const subsection=subsectionScopes.get(place);
      return subsection&&!places.includes(subsection)?[subsection,place]:[place];
    });
  }
  const order=Object.keys(results),sources=Object.keys(nodes).filter(id=>!nodes[id].page);
  const isResult=id=>Object.hasOwn(results,id);
  const label=id=>nodeName(nodes[id]);
  const button=$('allResults'),menu=$('resultMenu'),filter=$('resultFilter'),list=$('resultList');
  const mouse=matchMedia('(hover:hover) and (pointer:fine)');

  // A passage keeps the names of its places for the lookup of symbols, without taking over the address of the page.
  function passage({html,scopes:base},box=element('div','','citation-copy')){
    box.innerHTML=html;
    syncDiagramTheme(box);
    for(const el of box.querySelectorAll('[id]')){el.dataset.place=el.id;el.removeAttribute('id')}
    for(const link of box.querySelectorAll('a[data-ref]')){
      const id=link.hash.slice(1);
      link.dataset.target=id;
      if(isResult(id))link.href=url(id);
    }
    notation.render(box,node=>{
      const around=[];
      for(let el=node.parentElement;el&&el!==box;el=el.parentElement)if(el.dataset.place)around.unshift(el.dataset.place);
      return notationScopes([...base,...around]);
    });
    return box;
  }
  function definition({dataset:{symbol,form}}){
    const entry=symbols[symbol],href=isResult(entry.source)?url(entry.source):reading+'#'+entry.source;
    return notation.definitionBox(entry,entry.forms[form],href,()=>{hidePreview();location.assign(new URL(href,document.baseURI))},()=>notationScopes(scopes[entry.scope]));
  }
  const {preview,hidePreview,bindPreviews}=createPeek($('peek'),target=>{
    if(target.hasAttribute('data-notation-symbol')&&!target.matches(symbolSelector))return;
    if(target.matches(symbolSelector))return [definition(target)];
    const id=target.dataset.target||target.hash.slice('#node/'.length);
    if(sources.includes(id))return sourceCard(nodes[id]);
    if(id===api.current)return;
    const found=results[id]||references[id];
    if(!found)return;
    const copy=passage(found);
    copy.inert=true;
    return [element('small',isResult(id)?label(id):found.title),copy];
  });
  // The statement and each open proof have their symbols named in the margin.
  const margin=createMargin({container:$('resultText'),notation,macros:profile?.macros||{},
    // A browser keeps the layout of a folded proof, so a proof counts only while it is open.
    blocks:()=>[...$('resultText').querySelectorAll('.citation-copy')].filter(el=>el.closest('details')?.open??true),
    before:()=>hidePreview()});
  const previewed='[data-symbol],[data-target],'+nodeSelector;
  for(const id of ['resultPage','connections','model'])bindPreviews($(id),previewed);
  $('reader').addEventListener('focusin',e=>{if(mouse.matches&&e.target.matches('[data-target]:focus-visible'))preview(e.target)});
  $('reader').addEventListener('focusout',hidePreview);
  // A tap shows the definition where there is no pointer to rest on the symbol.
  $('reader').addEventListener('click',e=>{
    const symbol=e.target.closest(symbolSelector);
    if(symbol&&!getSelection().toString())preview(symbol);
  });

  const isInteractive=id=>!!(profile.interactive?.includes(id)||profile.visuals?.[id]?.interactive);
  function marks(id){
    const box=element('span','','marks');
    if(hasVisual(id))box.append(element('i',isInteractive(id)?'Interactive':'Figure'));
    if(claims[id]){
      const lean=element('i','Lean');
      lean.title='Lean · '+claims[id].coverage.replaceAll('_',' ');
      box.append(lean);
    }
    return box;
  }
  function entry(id,marked){
    const link=jump(isResult(id)?id:'node/'+id,'');
    // A section or a display has no page here. It opens in the paper.
    if(nodes[id].page&&!isResult(id)){link.href=reading+'#'+id;link.dataset.target=id}
    link.dataset.id=id;
    link.append(element('span',label(id)));
    if(marked&&isResult(id))link.append(marks(id));
    return link;
  }
  function fillMenu(){
    let part;
    for(const group of [...outline,{title:'Sources and evidence',results:sources}]){
      if(group.part)part=group;
      const keys=group.results;
      if(!keys.length)continue;
      if(part){list.append(element('h2',part.title));part=null}
      if(!group.part)list.append(element('h3',group.title));
      list.append(...keys.map(id=>entry(id,true)));
    }
    if(!list.children.length)list.append(element('p','No matches.'));
    mark();
  }
  function mark(){
    for(const link of list.querySelectorAll('a')){
      if(link.dataset.id===api.current)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
    }
  }
  fillMenu();
  const {open}=searchableMenu({bar:$('walk'),button,menu,filter,list,hidePreview});
  // Left and right move between results unless the search field owns the caret.
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]'))return;
    if(e.target.closest?.('input,textarea,select,[contenteditable]'))return;
    const step={ArrowLeft:$('previousResult'),ArrowRight:$('nextResult')}[e.key];
    if(!step||e.shiftKey||!menu.hidden||step.hidden)return;
    e.preventDefault();
    location.assign(step.href);
  });
  document.addEventListener('pointerdown',e=>{
    if(!$('peek').contains(e.target))hidePreview();
  });

  // Each result can be unfolded to what it uses in turn, or to what depends on it in turn.
  function tree(keys,next,verb,top=true){
    const box=element('ul','');
    // In the order of the paper.
    for(const id of [...keys].sort((a,b)=>order.indexOf(a)-order.indexOf(b))){
      const item=element('li',''),link=entry(id),below=next(id);
      link.dataset.target=id;
      if(below.length){
        const toggle=element('button','');
        toggle.setAttribute('aria-expanded','false');
        toggle.setAttribute('aria-label','Show what '+nodes[id].number+' '+verb);
        toggle.title=toggle.getAttribute('aria-label');
        toggle.onclick=()=>{
          const shown=toggle.getAttribute('aria-expanded')==='true';
          toggle.setAttribute('aria-expanded',String(!shown));
          if(shown){item.lastElementChild.remove();return}
          const inner=tree(below,next,verb,false);
          item.append(inner);
          // At the top level the results below unfold too, so one click shows two steps of the proof.
          if(top)for(const child of inner.querySelectorAll(':scope>li>button'))child.click();
        };
        item.append(toggle);
      }
      item.append(link);
      box.append(item);
    }
    return box;
  }
  function related(node,id){
    const uses=k=>nodes[k].uses,users=k=>order.filter(r=>nodes[r].uses.includes(k));
    const none=()=>[];
    const rows=[
      ['Uses','Results that the proof uses',node.uses,uses,'uses'],
      ['Used by','Results whose proofs use this',users(id),users,'is used for'],
      ['Context','Results that the statement refers to',node.context,none],
      ['Context for','Results whose statements refer to this',order.filter(k=>nodes[k].context.includes(id)),none]]
      .map(([name,about,keys,next,verb])=>[name,about,keys.length?[tree(keys,next,verb)]:[]]);
    const cited=element('ul','');
    for(const k of node.sources){
      const row=element('li',''),pinpoint=node.places?.[k]??nodes[k].detail?.split('\n\n')[0];
      row.append(entry(k));
      if(pinpoint)row.append(element('p',pinpoint));
      window.renderMathInElement?.(row,{macros:profile.macros,throwOnError:false});
      cited.append(row);
    }
    return relations([...rows,['Sources','Works and evidence that this relies on',node.sources.length?[cited]:[]]]);
  }
  function walk(id){
    // A phone shows the number alone here. The title follows just below.
    const {number,title}=nodes[id],named=isResult(id)&&title!==number;
    button.replaceChildren(element('span',named?number:label(id)),...named?[element('span',' · '+title,'wide')]:[]);
    document.title=label(id)+' · '+baseTitle;
    const at=order.indexOf(id);
    for(const [box,key] of [[$('previousResult'),order[at-1]],[$('nextResult'),at<0?undefined:order[at+1]]]){
      box.hidden=!key;
      if(!key)continue;
      const back=box.id==='previousResult';
      box.href=url(key);
      box.title=label(key)+(back?' (←)':' (→)');
      box.setAttribute('aria-label',(back?'Previous: ':'Next: ')+label(key));
      const name=element('span',back?' '+nodes[key].number:nodes[key].number+' ','wide');
      box.replaceChildren(...back?['←',name]:[name,'→']);
    }
    mark();
  }
  const baseTitle=document.title;
  // An open proof stays open on the next result and after a reload, in every explorer of the site.
  const proofKey='proof-explorer:proof';
  let proofsShown=false; // Storage can be unavailable in private browsing.
  try{proofsShown=localStorage.getItem(proofKey)==='open'}catch{}
  function keepProofs(on){
    proofsShown=on;
    try{if(on)localStorage.setItem(proofKey,'open');else localStorage.removeItem(proofKey)}catch{}
  }
  function show(id){
    const node=nodes[id],{proofs}=results[id];
    hidePreview();
    $('resultPage').hidden=false;$('connections').hidden=true;
    $('resultTitle').replaceChildren(...node.title===node.number?[]:[element('span',node.number,'number'),' '],node.title);
    const actions=$('resultActions'),read=element('a',''),page=element('a','PDF · p. '+node.page+' ↗');
    read.append(element('span','Read in the paper','wide'),element('span','Paper','narrow'),' →');
    read.href=reading+'#'+id;
    page.href=pdf(node.page);page.target='_blank';page.rel='noopener';
    actions.replaceChildren(read,page);
    for(const [name,target,shown] of [['Figure ↓','figure',hasVisual(id)],['Lean ↓','formal',claims[id]]]){
      if(!shown)continue;
      const to=element('button',name);
      if(target==='figure'&&isInteractive(id))to.replaceChildren(element('span','Interactive figure ↓','wide'),element('span',name,'narrow'));
      to.onclick=()=>(target==='figure'?$('reader').querySelector('.spread'):$('formal')).scrollIntoView({block:'start'});
      actions.append(to);
    }
    actions.append(margin.toggle());
    passage(results[id],$('resultStatement'));
    // A result that sections prove names them where its proof would stand.
    const routes=[...$('resultStatement').querySelectorAll('.jumpbar')];
    $('resultProofs').replaceChildren(...routes,...proofs.map(proof=>{
      const box=element('details',''),body=element('div','','citation-copy');
      box.append(element('summary',proof.title),body);
      // A proof is set when it is first opened.
      const set=()=>{if(box.open&&!body.childNodes.length)passage(proof,body)};
      box.open=proofsShown;
      set();
      box.ontoggle=()=>{set();margin.refresh();keepProofs(box.open)};
      return box;
    }));
    margin.refresh();
    $('resultLinks').replaceChildren(related(node,id));
    walk(id);
  }
  function showSource(id){
    hidePreview();
    $('resultPage').hidden=true;$('connections').hidden=false;
    walk(id);
  }
  margin.start();
  return {show,showSource,isResult,isSource:id=>sources.includes(id),placeURL:id=>(nodes[id]?.page||anchors.includes(id))&&!isResult(id)?new URL(reading+'#'+id,document.baseURI).href:null,open,identify:notation.identify,passage};
}
'use strict';
// A heading groups the links that follow it. In the Reader it is also a destination.
function searchableMenu({bar,button,menu,filter,list,pane,hidePreview,hover=[button,menu]}){
  const mouse=matchMedia('(hover:hover) and (pointer:fine)');
  const empty=document.createElement('p');
  empty.textContent='No matches.';
  empty.hidden=true;
  const rows=[...list.children].map(el=>{
    const id=el.dataset.id,node=nodes[id];
    return {el,words:[el.textContent,id,node?.number,node?.title,node?.detail].join(' ').toLowerCase(),
            level:el.matches('h2,.part')?0:el.matches('h3,.section')?1:el.matches('.subsection')?2:3};
  });
  list.append(empty);
  const visible=()=>[...list.querySelectorAll('a:not([hidden])')];
  let matches=[];
  function search(){
    const query=filter.value.trim().toLowerCase();
    matches=[];
    const parents=[];
    for(const {el,words,level} of rows){
      parents.length=level;
      el.hidden=!!query&&(!el.matches('a')||!words.includes(query));
      if(!el.hidden){
        parents.forEach(parent=>parent.hidden=false);
        if(el.matches('a'))matches.push(el);
      }
      if(level<3)parents[level]=el;
    }
    empty.hidden=!!visible().length;
    list.scrollTop=0;
  }
  filter.oninput=search;
  let hoverTimer,closeTimer,hovered=false;
  // Include a phone turned sideways even when its long edge exceeds 720px.
  const phone=matchMedia('(max-width:720px), (max-width:960px) and (max-height:480px)');
  const dismiss=document.createElement('button');
  dismiss.type='button';
  dismiss.className='dismissMenu';
  dismiss.textContent='×';
  dismiss.setAttribute('aria-label','Close menu');
  dismiss.onclick=()=>{close();button.focus({preventScroll:true})};
  filter.after(dismiss);
  const viewport=window.visualViewport;
  function fit(){
    if(menu.hidden)return;
    document.documentElement.classList.toggle('menuOpen',phone.matches);
    if(!phone.matches){fitMenu(list,pane,26);return}
    list.style.removeProperty('max-height');
    // On-screen keyboards can shrink or pan the visual viewport independently.
    if(viewport){
      menu.style.setProperty('--menu-top',viewport.offsetTop+'px');
      menu.style.setProperty('--menu-height',viewport.height*.9+'px');
    }
  }
  viewport?.addEventListener('resize',fit);
  viewport?.addEventListener('scroll',fit);
  window.addEventListener('scroll',fit,{passive:true});
  window.addEventListener('resize',fit);
  function open(typing=false){
    clearTimeout(hoverTimer);clearTimeout(closeTimer);
    hovered=false;
    hidePreview();
    menu.hidden=false;
    button.setAttribute('aria-expanded','true');
    fit();
    const current=list.querySelector('[aria-current]:not([hidden])');
    list.scrollTop=current?current.offsetTop-list.clientHeight/3:0;
    if(typing)filter.focus({preventScroll:true});
  }
  function close(){
    clearTimeout(hoverTimer);clearTimeout(closeTimer);
    menu.hidden=true;
    document.documentElement.classList.remove('menuOpen');
    button.setAttribute('aria-expanded','false');
    if(filter.value){filter.value='';search()}
  }
  button.onclick=e=>{
    if(menu.hidden||hovered)open(e.pointerType!=='touch'&&mouse.matches&&!phone.matches);
    else close();
  };
  for(const area of hover){
    area.onpointerenter=e=>{
      clearTimeout(closeTimer);
      if(!phone.matches&&mouse.matches&&e.pointerType==='mouse'&&menu.hidden)hoverTimer=setTimeout(()=>{open();hovered=true},120);
    };
    area.onpointerleave=e=>{
      clearTimeout(hoverTimer);
      if(!phone.matches&&e.pointerType==='mouse'&&!menu.contains(document.activeElement))closeTimer=setTimeout(close,550);
    };
  }
  list.addEventListener('click',e=>{if(e.target.closest('a')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey)close()});
  bar.addEventListener('focusout',e=>{if(e.relatedTarget&&!bar.contains(e.relatedTarget))close()});
  document.addEventListener('pointerdown',e=>{if(!menu.contains(e.target)&&!button.contains(e.target)&&(!bar.contains(e.target)||phone.matches))close()});
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]'))return;
    if(e.key==='Escape'){
      hidePreview();
      if(!menu.hidden){e.preventDefault();close();button.focus({preventScroll:true})}
      return;
    }
    if(!e.shiftKey&&(e.key==='/'||e.key==='t')&&!e.target.closest?.('input,textarea,select,[contenteditable]')){
      e.preventDefault();open(true);return;
    }
    if(!bar.contains(e.target))return;
    const selected=()=>list.querySelector('a[aria-current]:not([hidden])');
    if(e.target===filter&&e.key==='Enter'){
      e.preventDefault();
      (filter.value.trim()?matches[0]:selected()||visible()[0])?.click();
      return;
    }
    if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key)||e.target===filter&&['Home','End'].includes(e.key))return;
    e.preventDefault();
    if(menu.hidden)open();
    const links=visible(),i=links.indexOf(document.activeElement),step=e.key==='ArrowDown'?1:-1;
    const first=filter.value.trim()?matches[0]:selected();
    const next=e.key==='Home'?links[0]:e.key==='End'?links.at(-1):i<0?first||links[0]:links[(i+step+links.length)%links.length];
    next?.focus();
  });
  return {open,close};
}
'use strict';
function createGuide($,element,jump,root){
  const model=$('model'),controls=$('choices'),caption=$('caption');
  const lessons={
    foliation:['Every invertible matrix A defines a canonical Hamiltonian leaf','The Darboux leaf and Jacobi shell','exact semi-conjugacy',
      'For any invertible matrix \\(A \\in \\mathrm{GL}_n(\\mathbb{R})\\), the real-analytic Hamiltonian \\(H_A(\\theta,\\rho) = -\\sum \\log\\rho_i - 2\\log|\\det(C(\\theta)A + S(\\theta))|\\) governs a canonical \\(n\\)-DOF flow on \\(\\Omega_A\\) whose image under \\(\\Phi_A\\) solves \\(\\dot X = \\operatorname{off}(X^2)\\) identically.',
      'Scaling the momenta \\(\\rho \\mapsto \\alpha\\rho\\) shifts \\(H_A\\) by exactly \\(-n\\log\\alpha\\) (Proposition 2.1). For even \\(n = 2m\\), Jacobi’s complementary minor identity locks every bipartition determinant to \\(\\det(X_{IJ}) = \\pm e^{H_A/2}\\det(A_{J^c I^c})\\).',
      'prop:hadamard-spectrum'],
    spectrum:['The Hadamard matrix fixes all transverse frequencies','Floquet multipliers of S₄(a, b, c₀)','exact spectrum',
      'On the complex-structure equilibrium manifold \\(\\mathcal{E}_{2m} = \\{X^2 = -c^2 I_{2m}\\}\\), the symmetric matrix \\(H_\\circ = -(X \\circ X^T)\\) has row sum \\(c^2\\) and determines the exact purely imaginary spectrum \\(\\omega_k = \\sqrt{2(c^2 - \\lambda_k)}\\).',
      'At \\(n = 4\\), \\(S_4(a,b,c_0)\\) gives closed-form frequencies \\(2\\sqrt{b^2+c_0^2}, 2\\sqrt{a^2+c_0^2}, 2\\sqrt{a^2+b^2}\\). Varying the angle on the sphere moves the three Floquet pairs \\(e^{\\pm i\\pi\\omega_k}\\) around the unit circle; the rational Pythagorean point \\((2/7,3/7,6/7)\\) stays well clear of all \\(|k|_1 \\le 4\\) resonances.',
      'lem:zariski-full-rank'],
    zariski:['One chord breaks the alternating sign chain','Zariski-open full rank witness','exact elimination',
      'To push positive-measure KAM tori from each \\(2n\\)-dimensional leaf \\(\\Omega_A\\) into the full \\(n(n-1)\\)-dimensional matrix space \\(V\\), the differential \\(D_{(\\theta,\\rho)}\\Phi_A\\) must have full rank \\(2n\\) on a Zariski-open dense set.',
      'For every \\(n \\ge 6\\) and \\(\\alpha \\ne 0\\), the single invertible witness \\(X = C_n + \\alpha E_{1,5}\\) separates all \\(2n\\) columns in three steps: distance-2 entries \\((k-1,k+1)\\) kill \\(b_k\\), cyclic edges \\((k,k+1)\\) force \\(a_k = (-1)^{k-1}a_1\\), and the even-hop chord \\((1,5)\\) forces \\(2\\alpha a_1 = 0\\).',
      'thm:all-even-n-refutation'],
    decoupling:['Every even dimension decouples into 4-DOF and 6-DOF blocks','Block-diagonal Kolmogorov transfer','exact decomposition',
      'Every even integer \\(n = 2m \\ge 8\\) writes as \\(4k\\) or \\(4k+6\\). At a block-diagonal \\(A_0 = \\operatorname{diag}(S_4^{-1}, \\dots)\\), the Hamiltonian \\(H_{A_0}\\) splits into completely uncoupled \\(4\\)-DOF and \\(6\\)-DOF canonical blocks.',
      'Because both explicit rational witnesses \\(S_4\\) and \\(S_6\\) have strictly positive Kolmogorov Hessian determinants (Proposition 5.3), their product Birkhoff normal form is Kolmogorov non-degenerate. Perturbing \\(A\\) into an open neighborhood \\(\\mathcal{U}\\) preserves a \\(C^0\\)-continuous family of tori, and Fubini over a transverse \\((N - 2n)\\)-dimensional slice sweeps out positive \\(N\\)-dimensional Lebesgue measure in \\(V\\).',
      'thm:global-hamiltonian-foliation']
  };
  const blue='var(--blue)',red='var(--rust)',ink='var(--ink)',soft='var(--muted)',rule='var(--rule)',paper='var(--paper)';
  let scene,state,identify;
  const {PI,sin,cos,sqrt,abs,round,log,exp}=Math;
  const path=(d,c=blue,w=2,fill='none',extra='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" ${extra}/>`;
  const line=(x,y,X,Y,c=soft,w=1,dash='')=>path(`M${x} ${y} L${X} ${Y}`,c,w,'none',dash?`stroke-dasharray="${dash}"`:'');
  const dot=(x,y,r,c=blue,f=c,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="1.6" fill="${f}" ${extra}/>`;
  const text=(x,y,t,c=ink,form='',scope='',extra='')=>`<text x="${x}" y="${y}" fill="${c}" data-form-key="${form}" data-section="${scope}" ${extra}>${t}</text>`;
  const it=s=>`<tspan font-style="italic">${s}</tspan>`;
  const sub=s=>`<tspan baseline-shift="sub" font-size="72%">${s}</tspan>`;
  const sup=s=>`<tspan baseline-shift="super" font-size="72%">${s}</tspan>`;

  function mark(){
    if(!identify)return;
    for(const el of model.querySelectorAll('text[data-section]:not([data-section=""])')){
      identify(el,el.dataset.formKey,'sec:'+el.dataset.section);
    }
  }
  function picture(h,g,desc,tableHtml=''){
    model.innerHTML=`<svg viewBox="0 0 390 ${h}" role="img" aria-label="${desc}">${g}</svg>${tableHtml}`;
    mark();
  }
  function slider(name,min,max,step,format,paint){
    const label=element('label','','track'),input=element('input'),out=element('output'),title=element('span');
    title.innerHTML=name;
    Object.assign(input,{type:'range',min,max,step,value:state});
    function update(){state=+input.value;out.value=format(state);paint(state)}
    input.oninput=update;
    label.append(title,input,out);controls.append(label);update();
  }
  function choose(names,paint){
    const buttons=names.map((name,i)=>{
      const b=element('button',name);
      b.onclick=()=>select(i);controls.append(b);return b;
    });
    function select(i){
      state=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));paint(i);
    }
    select(state);
  }

  function paintFoliation(alpha){
    const Hval=-4*log(alpha), detFactor=exp(Hval/2);
    // Draw canonical leaf (theta, rho) -> isoenergetic shell -> determinant level
    let g='';
    // Axes for (theta, rho) phase cylinder
    g+=line(35,165,180,165,soft,1)+line(35,30,35,165,soft,1);
    g+=text(182,169,it('θ'),soft,'\\theta','intro','text-anchor="start"');
    g+=text(35,22,it('ρ'),soft,'\\rho','intro');
    // Draw reference torus (alpha = 1) dashed and scaled torus solid
    const yRef=112, yCur=140-56*(alpha-0.5);
    const amp=8*(0.6+0.4*alpha);
    let dRef='',dCur='';
    for(let i=0;i<=60;i++){
      const u=i/60, x=42+130*u;
      const yr=yRef-8*sin(2*PI*u);
      const yc=yCur-amp*sin(2*PI*u);
      dRef+=(i?' L':'M')+x.toFixed(1)+' '+yr.toFixed(1);
      dCur+=(i?' L':'M')+x.toFixed(1)+' '+yc.toFixed(1);
    }
    g+=path(dRef,soft,1.3,'none','stroke-dasharray="4 3"');
    g+=path(dCur,blue,2.2);
    g+=text(108,yRef+22,'α = 1 (H = 0)',soft);
    g+=text(108,Math.max(32,yCur-amp-7),'α = '+alpha.toFixed(2),blue,'\\alpha','foliation');

    // Arrow Phi_A to right panel
    g+=line(195,98,236,98,ink,1.6)+path('M230 93 L238 98 L230 103',ink,1.6);
    g+=text(216,88,'Φ'+sub('A'),ink,'\\Phi_A','intro');

    // Right panel: determinant shell bar (monotonic across alpha in [0.5, 2.0])
    g+=`<rect x="252" y="34" width="118" height="126" rx="4" fill="none" stroke="${rule}" stroke-width="1.2"/>`;
    g+=text(311,52,'Jacobi shell',ink);
    g+=text(311,72,'det(X'+sub('IJ')+')',blue,'X','intro');
    const barW=16+22*detFactor;
    g+=`<rect x="${(311-barW/2).toFixed(1)}" y="86" width="${barW.toFixed(1)}" height="18" rx="2" fill="${red}" fill-opacity=".22" stroke="${red}" stroke-width="1.4"/>`;
    g+=text(311,126,'e'+sup('H/2')+' = '+detFactor.toFixed(3),red);
    g+=text(311,146,'H'+sub('A')+' = '+Hval.toFixed(3),soft,'H_A','intro');

    const tbl=`<table class="readout"><tr><th>Momentum scale α</th><td>${alpha.toFixed(2)}</td></tr>`+
      `<tr><th>Euler shift H<sub>A</sub>(θ, αρ) − H<sub>A</sub>(θ, ρ) = −4 log α</th><td>${Hval.toFixed(4)}</td></tr>`+
      `<tr class="accent"><th>Bipartition determinant factor e<sup>H<sub>A</sub>/2</sup> = α<sup>−2</sup></th><td>${detFactor.toFixed(4)}</td></tr></table>`;
    picture(182,g,'Canonical leaf (theta, rho) scaled by alpha and its image on the Jacobi determinant shell',tbl);
    caption.innerHTML='Scaling all momenta by α shifts H<sub>A</sub> by −n log α (here n = 4) and scales every bipartition determinant det(X<sub>IJ</sub>) by e<sup>H<sub>A</sub>/2</sup> = α<sup>−n/2</sup>.';
  }

  function paintSpectrum(deg){
    // Parametrize (a, b, c0) on S^2 passing through Pythagorean (2/7, 3/7, 6/7) at deg = arctan(2/3) ~= 33.69 deg
    const rad=deg*PI/180;
    const c0=6/7;
    const r=sqrt(1-c0*c0); // sqrt(13)/7
    const a=r*sin(rad), b=r*cos(rad);
    const w=[2*sqrt(b*b+c0*c0), 2*sqrt(a*a+c0*c0), 2*sqrt(a*a+b*b)];
    // Compute exact min dist((k . w)/2, Z) for 1 <= |k|_1 <= 4
    let minRes=1e9;
    for(let k1=-4;k1<=4;k1++)for(let k2=-4;k2<=4;k2++)for(let k3=-4;k3<=4;k3++){
      const L=abs(k1)+abs(k2)+abs(k3);
      if(L<1||L>4)continue;
      const v=(k1*w[0]+k2*w[1]+k3*w[2])/2;
      const d=abs(v-round(v));
      if(d<minRes)minRes=d;
    }
    const cx=195, cy=100, R=72;
    let g=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${rule}" stroke-width="1.4"/>`;
    g+=line(cx-R-14,cy,cx+R+14,cy,soft,1,'3 3')+line(cx,cy-R-14,cx,cy+R+14,soft,1,'3 3');
    g+=text(cx+R+20,cy+4,'+1',soft,'','','text-anchor="start"');
    g+=text(cx-R-18,cy+4,'−1',soft,'','','text-anchor="end"');
    const cols=[blue,red,ink];
    w.forEach((wk,idx)=>{
      const ang=PI*wk;
      const x=cx+R*cos(ang), yUp=cy-R*abs(sin(ang)), yDn=cy+R*abs(sin(ang));
      g+=line(cx,cy,x,yUp,cols[idx],1.3,'3 2')+line(cx,cy,x,yDn,cols[idx],1.3,'3 2');
      g+=dot(x,yUp,4.2,cols[idx],paper)+dot(x,yDn,4.2,cols[idx],cols[idx]);
      const lx=cx+(R+16)*cos(ang), ly=cy-(R+16)*abs(sin(ang))-(abs(sin(ang))<0.25?10:0);
      g+=text(lx,ly+4,'ω'+sub(String(idx+1)),cols[idx],'\\omega_k','jacobi-hadamard');
    });
    const tbl=`<table class="readout"><tr><th>(a, b, c<sub>0</sub>) with c<sub>0</sub> = 6/7</th><td>(${a.toFixed(3)}, ${b.toFixed(3)}, ${c0.toFixed(3)})</td></tr>`+
      `<tr><th>Frequencies (ω<sub>1</sub>, ω<sub>2</sub>, ω<sub>3</sub>)</th><td>(${w[0].toFixed(4)}, ${w[1].toFixed(4)}, ${w[2].toFixed(4)})</td></tr>`+
      `<tr class="accent"><th>Min |k|<sub>1</sub> ≤ 4 resonance distance</th><td>${minRes.toFixed(5)}</td></tr></table>`;
    picture(200,g,'Unit circle showing the three pairs of transverse Floquet multipliers exp(+- i pi omega_k) for S_4(a, b, c_0)',tbl);
    caption.innerHTML='At φ = 33.69° (the rational sphere point (2/7, 3/7, 6/7) from the Pythagorean quadruple (2,3,6,7)), all three Floquet pairs lie strictly on S<sup>1</sup> and avoid every |k|<sub>1</sub> ≤ 4 resonance (gap 0.01153).';
  }

  function arrow(x1,y1,x2,y2,c=soft,w=1.3,dash=''){
    const dx=x2-x1, dy=y2-y1, L=sqrt(dx*dx+dy*dy)||1;
    const ux=dx/L, uy=dy/L;
    const sx=x1+12*ux, sy=y1+12*uy, ex=x2-12*ux, ey=y2-12*uy;
    const hx1=ex-6*ux-3*uy, hy1=ey-6*uy+3*ux, hx2=ex-6*ux+3*uy, hy2=ey-6*uy-3*ux;
    return line(sx,sy,ex,ey,c,w,dash)+path(`M${hx1.toFixed(1)} ${hy1.toFixed(1)} L${ex.toFixed(1)} ${ey.toFixed(1)} L${hx2.toFixed(1)} ${hy2.toFixed(1)}`,c,w);
  }

  function paintZariski(stepIdx){
    const n=6, cx=108, cy=98, R=64;
    const pts=[];
    for(let k=0;k<n;k++){
      const ang=-PI/2 + 2*PI*k/n;
      pts.push([cx+R*cos(ang), cy+R*sin(ang)]);
    }
    let g='';
    // Directed cyclic edges (k, k+1)
    for(let k=0;k<n;k++){
      const [x1,y1]=pts[k], [x2,y2]=pts[(k+1)%n];
      const hi=(stepIdx===1);
      g+=arrow(x1,y1,x2,y2,hi?blue:soft,hi?2.2:1.3);
    }
    // Step 0: directed distance-2 dashed chords (k-1, k+1)
    if(stepIdx===0){
      for(let k=0;k<n;k++){
        const [x1,y1]=pts[(k+n-1)%n], [x2,y2]=pts[(k+1)%n];
        g+=arrow(x1,y1,x2,y2,red,1.7,'5 3');
      }
    }
    // Directed chord (1, 5) -> indices 0 to 4
    const hiChord=(stepIdx===2);
    g+=arrow(pts[0][0],pts[0][1],pts[4][0],pts[4][1],hiChord?red:ink,hiChord?2.6:1.4,hiChord?'':'2 3');
    // Nodes
    pts.forEach(([x,y],k)=>{
      g+=dot(x,y,11,ink,paper)+text(x,y+4,String(k+1),ink);
    });
    // Right-hand summary
    const labels=[
      ['Step 1: (k−1, k+1)','Only W'+sub('k')+' hits (k−1, k+1)','⇒ b'+sub('1')+' = … = b'+sub('n')+' = 0'],
      ['Step 2: (k, k+1)','a'+sub('k')+' + a'+sub('k+1')+' = 0 on cycle','⇒ a'+sub('k')+' = (−1)'+sup('k−1')+' a'+sub('1')],
      ['Step 3: chord (1, 5)','α(a'+sub('1')+' + a'+sub('5')+') = 2α a'+sub('1')+' = 0','⇒ a'+sub('1')+' = … = a'+sub('n')+' = 0']
    ];
    const [h,l1,l2]=labels[stepIdx];
    g+=text(204,68,h,red,'','','text-anchor="start"');
    g+=text(204,96,l1,ink,'','','text-anchor="start"');
    g+=text(204,122,l2,blue,'','','text-anchor="start"');
    g+=text(204,152,'rank DΦ'+sub('A')+' = 2n (all n ≥ 6)',soft,'\\Phi_A','intro','text-anchor="start"');
    picture(196,g,'Directed graph of the Zariski full-rank witness X = C_n + alpha E_{1,5} showing three-step elimination');
    caption.innerHTML='Click through the three elimination steps on X = C<sub>n</sub> + α E<sub>1,5</sub> (α ≠ 0). All 2n tangent columns are linearly independent for every n ≥ 6.';
  }

  function paintDecoupling(idx){
    const ns=[4,6,8,10,12,14,16];
    const n=ns[idx];
    const blocks=[];
    let rem=n;
    while(rem>6||rem===4){blocks.push(4);rem-=4}
    if(rem===6)blocks.push(6);
    const N=n*(n-1), leaf=2*n, slice=N-leaf;
    const bx=35, by=22, size=144;
    let g=`<rect x="${bx}" y="${by}" width="${size}" height="${size}" fill="none" stroke="${rule}" stroke-width="1.4"/>`;
    let pos=0;
    blocks.forEach((b)=>{
      const x=bx+size*pos/n, y=by+size*pos/n, w=size*b/n;
      const col=(b===4)?blue:red;
      g+=`<rect x="${x}" y="${y}" width="${w}" height="${w}" fill="${col}" fill-opacity=".16" stroke="${col}" stroke-width="1.6"/>`;
      g+=text(x+w/2,y+w/2+4,'S'+sub(String(b))+sup('−1'),col,b===4?'S_4':'S_6','kam');
      pos+=b;
    });
    g+=text(bx+size/2,by+size+18,'A'+sub('0')+' = diag('+blocks.map(b=>'S'+sub(String(b))+sup('−1')).join(', ')+')',ink,'A','intro');
    // Right-hand dimension breakdown (n=4 is sharp exception: rank <= 7, uses 6-dim reduced level sets)
    g+=text(205,54,'n = '+n+' ('+blocks.join(' + ')+')',ink,'n','intro','text-anchor="start"');
    g+=text(205,82,'Ambient dim N = '+N,ink,'N','intro','text-anchor="start"');
    if(n===4){
      g+=text(205,108,'Leaf rank ≤ 7 (Remark 4.2)',blue,'\\Omega_A','intro','text-anchor="start"');
      g+=text(205,134,'Reduced 6-dim shells M'+sub('c'),red,'\\mathcal{M}_c','intro','text-anchor="start"');
    }else{
      g+=text(205,108,'Leaf dim 2n = '+leaf,blue,'\\Omega_A','intro','text-anchor="start"');
      g+=text(205,134,'Transverse slice = '+slice,red,'\\mathcal{W}','intro','text-anchor="start"');
    }
    g+=text(205,160,'sign det(D'+sup('2')+'H'+sub('0')+sup('BNF')+') = +',soft,'H_A','intro','text-anchor="start"');

    const dimRow=(n===4)
      ?`<tr><th>Ambient space V = ℝ<sup>12</sup></th><td>rank DΦ<sub>A</sub> ≤ 7 (reduced 6-dim shells M<sub>c</sub>)</td></tr>`
      :`<tr><th>Ambient space V = ℝ<sup>n(n−1)</sup></th><td>dim ${N} = ${leaf} (leaf) + ${slice} (slice)</td></tr>`;
    const tbl=`<table class="readout"><tr><th>Even dimension n = 2m</th><td>${n} = ${blocks.join(' + ')}</td></tr>`+
      dimRow+
      `<tr class="accent"><th>Kolmogorov Hessian det(D<sup>2</sup>H<sub>0</sub><sup>BNF</sup>)</th><td>strictly positive (${blocks.length} block${blocks.length>1?'s':''})</td></tr></table>`;
    picture(192,g,'Block-diagonal decoupling of A_0 into 4x4 and 6x6 blocks for even dimension n',tbl);
    caption.innerHTML=(n===4)
      ?'At n = 4, five bipartition-determinant ratios stay constant on each leaf wherever one determinant is nonzero (rank DΦ<sub>A</sub> ≤ 7); the n = 4 refutation uses the 6-dimensional reduced shells M<sub>c</sub>.'
      :'Every even n ≥ 6 decomposes into 4-DOF and at most one 6-DOF block with full rank 2n and strictly positive Kolmogorov Hessian determinant.';
  }

  function draw(){
    controls.replaceChildren();
    if(scene==='foliation')slider('Momentum scale <i>α</i>',0.5,2.0,0.05,v=>v.toFixed(2),paintFoliation);
    else if(scene==='spectrum')slider('Sphere angle <i>φ</i> (deg)',5,85,0.01,v=>v.toFixed(2)+'°',paintSpectrum);
    else if(scene==='zariski')choose(['1. (k−1, k+1)','2. (k, k+1)','3. chord (1, 5)'],paintZariski);
    else if(scene==='decoupling')choose(['n=4','n=6','n=8','n=10','n=12','n=14','n=16'],paintDecoupling);
  }

  function show(key,claim,node,renderMath){
    const step=profile.visuals[key];
    scene=step?.scene;
    if(!step)return;
    if(!scene)return showPlate($,element,step,node);
    state={foliation:1.0,spectrum:33.69,zariski:0,decoupling:2}[scene];
    const [title,heading,kind,intro,lesson,next]=lessons[scene];
    $('number').textContent=node.number;
    $('page').href=pdf(node.page);$('page').textContent='Paper · p. '+node.page+' ↗';
    $('guideTitle').textContent=title;$('figtitle').textContent=heading;$('kind').textContent=kind;
    for(const a of root.querySelectorAll('.chapters a:not(#indexLink)')){
      if(profile.visuals[a.hash.slice(1)]?.scene===scene)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
    $('plate').hidden=true;
    $('text').replaceChildren(element('h3',title),element('p',intro),element('p',lesson));
    if(next&&profile.visuals[next]){
      $('text').append(jump(next,lessons[profile.visuals[next].scene][1]+' →'));
    }
    renderMath?.($('text'));
    draw();
  }
  return {show,identify(fn){identify=fn;if(scene)mark()},save:()=>({scene,state}),restore(s){if(scene&&s?.scene===scene){state=s.state;draw()}}};
}
'use strict';
// SVG images are separate documents. Select their palette explicitly, including
// enlarged copies and term illustrations inside the second companion pane.
function setDiagramTheme(img){
  const mode=document.documentElement.dataset.theme==='carbon'?'carbon':'atlas';
  if(img.getAttribute('src')!==img.dataset[mode])img.src=img.dataset[mode];
}
function syncDiagramTheme(scope){
  scope.querySelectorAll('img[data-atlas][data-carbon]').forEach(setDiagramTheme);
}
function refreshDiagrams(){
  syncDiagramTheme(document);
  for(const host of document.querySelectorAll('.extraPane')){
    if(host.shadowRoot)syncDiagramTheme(host.shadowRoot);
  }
}
refreshDiagrams();
new MutationObserver(refreshDiagrams).observe(document.documentElement,{attributeFilter:['data-theme']});
const $ = id => document.getElementById(id);
const {claims,nodes,profile,plateCaptions} = JSON.parse($('sources').textContent);
// A paper can illustrate more results than its formal companion covers.
const hasVisual = id => Object.hasOwn(profile?.visuals ?? claims,id);
const hasGuide = id => Object.hasOwn(claims,id) || hasVisual(id);
// A paper with the full proof explorer has a page there for every result.
const hasPage = id => profile.results.includes(id);
const keyFor = id => createGuide.aliases?.[id] ?? id;
const firstKey = profile.start;
// A result without a title of its own is named by its number alone, and a source by its title.
const nodeName = ({number,title}) => title===number||number==='Source'?title:number+' · '+title;
const doc = profile.directory;
const pdf = page => doc+(profile?.pdf||'main.pdf')+'#page='+page;
const url = hash => location.pathname+'#'+hash;
const entries = Object.keys(nodes);
// Printed plates use the same guide links in the standard viewer and in a paper's own figure.
function showPlate($,element,step,node){
  const plated=step.plate>0,page=step.plate+1;
  $('number').textContent=node.number;
  $('page').href=pdf(node.page);$('page').textContent='Paper · p. '+node.page+' ↗';
  $('guideTitle').textContent=step.title;
  if($('figtitle'))$('figtitle').textContent=plated?'Plate '+step.plate:'Interactive figure';
  if($('kind'))$('kind').textContent=plated?'Enlarge plate':'';
  $('choices')?.replaceChildren();
  $('caption')?.replaceChildren();
  $('model').replaceChildren();
  if($('seeLean'))$('seeLean').hidden=true;
  $('plate').hidden=!plated;
  if(plated){
    const link=element('a',''),img=element('img','');
    link.href=doc+'visual_proof/pages/page-'+(profile.guidePages?.[page-1] ?? page)+'.png';
    link.setAttribute('aria-haspopup','dialog');
    img.alt=step.alt;img.src=link.href;img.style.width='100%';link.append(img);
    $('model').append(link);
    $('plate').href=doc+'visual_proof/'+(profile.guidePDF ?? 'guide.pdf')+'#page='+page;
    $('plate').textContent='Visual guide · plate '+step.plate;
  }
  $('text').replaceChildren(element('h3',step.title));
  if(step.lesson)$('text').append(element('p',step.intro),element('p',step.lesson));
  else if($('caption'))$('caption').textContent=step.intro;
  else $('text').append(element('p',step.intro));
}
// Each companion owns its controls and selection, sharing immutable paper data.
const paneTemplate = document.getElementById('companion')?.cloneNode(true);
function createReader(root){
const $ = id => root.getElementById(id);
const paperLink = !paneTemplate && root.querySelector('.trail span a');
const passage = key => paperLink.getAttribute('href').split('#')[0]+'#'+key;
let chapter, claim, selection;
let picked;
const explorer=!paneTemplate&&createExplorer($,{element,jump,sourceCard,relations,get current(){return picked}});
figureType($('argument').parentElement);
const visual=createGuide($,element,jump,root);
function element(tag,text,cls){
  const el=document.createElement(tag);
  el.textContent=text;
  if(cls)el.className=cls;
  return el;
}
function jump(hash,text){
  const a=element('a',text);
  a.href=url(hash);
  return a;
}
function list(id,items,current,make){
  const box=$(id);
  box.replaceChildren();
  for(const key of items){
    const link=make(key);
    if(key===current)link.setAttribute('aria-current','true');
    box.append(link);
  }
  if(!items.length)box.textContent='No matches.';
  const active=box.querySelector('[aria-current]');
  if(active)box.scrollTop=Math.max(0,active.offsetTop-box.clientHeight/3);
}
const chaptersByName=new Map(Object.entries(claims).flatMap(([id,c])=>
  c.declarations.map(d=>[d.name,id])));
function sourceText(tokens){
  return tokens.map(t=>typeof t==='string'?t:t[1]).join('');
}
function renderLean(box,tokens){
  // Highlight lexical references without treating them as proof dependencies.
  box.replaceChildren(...tokens.map(token=>{
    if(typeof token==='string')return token;
    const [kind,text]=token;
    if(kind==='reference')return jump('lean/'+chaptersByName.get(text)+'/'+text,text);
    return element('span',text,'lean-'+kind);
  }));
}
const toggleIndex=$('toggleIndex');
function setIndex(open){
  toggleIndex.setAttribute('aria-expanded',String(open));
  toggleIndex.textContent=open?'‹ Hide list':'Show declarations ›';
  $('formal').classList.toggle('wide-code',!open);
  if(open)terms();
}
toggleIndex.onclick=()=>setIndex(toggleIndex.getAttribute('aria-expanded')!=='true');
function terms(){
  if(!claim)return;
  const q=$('term').value.trim().toLowerCase();
  list('declarations',claim.declarations.filter(d=>sourceText(d.signature).toLowerCase().includes(q)||d.name.toLowerCase().includes(q)),selection,
       d=>{
         const link=jump('lean/'+chapter+'/'+d.name,'');
         for(const part of d.name.split(/(?<=_)/))link.append(part,document.createElement('wbr'));
         return link;
       });
}
function declaration(name){
  selection=claim.declarations.find(d=>d.name===name)||claim.declarations[0];
  $('source').href=selection.url;
  $('backStep').href=url(chapter);
  renderLean($('proofCode'),selection.proof);
  renderLean(root.querySelector('#signature code'),selection.signature);
  const step=visual.stepTitle?.(selection.name);
  $('focusNote').textContent=step?'In the argument · '+step:nodes[chapter].number+' · '+nodes[chapter].title;
  terms();
}
// The proof page names the result that its Lean block belongs to. The block is open until the reader closes it.
const leanTitles={complete:'Lean proof of ',fragment:'Lean fragment for ',
  conditional_deduction:'Conditional deduction in Lean for ','conditional step':'Conditional step in Lean for ','related only':'Related Lean results for '};
function headLean(node){
  if(paneTemplate)return;
  $('leanTitle').textContent=(leanTitles[claim.coverage]||'Lean for ')+node.number;
}
// The links that stand around the argument, and the connections of the result.
function connections(key){
  if(explorer){picked=key;explorer.show(key);return}
  $('return').href=url(chapter);
  if($('indexLink'))$('indexLink').href=url('node/'+key);
  inspect(key);
}
// What the paper takes from a source, for the popup beside its link.
function sourceCard(node){
  const box=element('div','','source-card');
  box.append(element('h3',node.title));
  for(const text of (node.detail||'').split('\n\n'))if(text)box.append(element('p',text));
  if(node.citation)box.append(element('p',node.citation,'citation'));
  window.renderMathInElement?.(box,{throwOnError:false});
  return [element('small',node.number),box];
}
function sourceNotes(node){
  if(!node.conventions?.length)return document.createDocumentFragment();
  const notes=element('details','','source-notes');
  notes.append(element('summary','How the hypotheses match'));
  for(const check of node.conventions){
    notes.append(element('small',check.aspect),element('p',check.requirement),element('p',check.matched));
  }
  return notes;
}
// Rows of a pane: a label, what it means, and the links or texts beside it. Empty rows are left out.
function relations(rows){
  const list=element('dl','','relations');
  for(const [name,about,items] of rows){
    if(!items.length)continue;
    const term=element('dt',name),box=element('dd','');
    term.title=about;
    box.append(...items);
    list.append(term,box);
  }
  return list.children.length?list:document.createDocumentFragment();
}
// The title of a pane names what everything below it is about. Its number leads to the place in the paper.
function paneHead(number,name,actions){
  const head=element('header','','result-head'),title=element('h3',''),line=element('div','','result-actions');
  const text=element('span','','name');
  text.append(...name);
  if(number){number.classList.add('number');title.append(number,' ')}
  title.append(text);
  line.append(...actions);
  head.append(title,line);
  return head;
}
function inspect(key){
  if(!Object.hasOwn(nodes,key))return;
  picked=key;
  const node=nodes[key], box=$('map');
  const number=paneTemplate&&node.page?jump(key,node.number):element('span',node.number);
  if(paneTemplate&&node.page){number.dataset.passage='';number.title='Find this in the paper'}
  const heading=paneHead(number,node.title===node.number?[]:[node.title],[]),actions=heading.lastElementChild;
  box.replaceChildren(heading);
  if(node.detail||node.cited)box.append(element('p',node.detail||node.cited));
  if(node.citation){
    box.append(element('p',node.citation,'citation'));
    for(const href of node.urls){
      const ref=element('a',href.includes('doi.org')?'DOI ↗':'arXiv ↗');
      ref.href=href;box.append(ref);
    }
    box.append(sourceNotes(node));
  }
  if(node.page){
    if(claims[key]?.scope&&claims[key].scope!==node.detail)box.append(element('p',claims[key].scope,'result-scope'));
    if(hasPage(key)){
      const explore=jump(key,'Explore proof →'),page=$('fullProof')?.getAttribute('href').split('#')[0];
      if(page)explore.href=page+'#'+key;
      actions.append(explore);
    }
    if(paperLink){
      const read=element('a','Read in context →','passage');
      read.href=passage(key);
      actions.append(read);
    }
    const page=element('a','PDF · p. '+node.page+' ↗');
    page.href=pdf(node.page);page.target='_blank';page.rel='noopener';
    actions.append(page);
    // An empty status means that the paper records none. Then nothing is claimed.
    const status=node.statusText??(node.coverage==='absent'?'No Lean coverage':'Lean · '+node.coverage.replaceAll('_',' '));
    if(status)actions.append(element('span',status,'coverage'));
  }
  const leadsTo=type=>entries.filter(k=>nodes[k][type].includes(key));
  const rows=[['Uses','Results that the proof uses',node.uses],['Sources','Works and evidence that this relies on',node.sources],
      ['Context','Results that the statement refers to',node.context],['Used by','Results whose proofs use this',leadsTo('uses')],
      ['Cited by','Results that rely on this source',leadsTo('sources')],['Context for','Results whose statements refer to this',leadsTo('context')]];
  box.append(relations(rows.map(([name,about,keys])=>
    [name,about,keys.map(k=>jump('node/'+k,nodeName(nodes[k])))])));
  // The titles of sources can hold formulas, here and in the rows of other results.
  window.renderMathInElement?.(box,{macros:profile?.macros,throwOnError:false});
}
function show(which,renderMath=box=>window.renderMathInElement?.(box,{throwOnError:false})){
  chapter=which;
  const key=chapter, node=nodes[key];
  if(paperLink)paperLink.setAttribute('href',passage(key));
  claim=claims[key];
  $('formal').hidden=!claim;
  if(explorer)root.querySelector('.spread').hidden=!hasVisual(key);
  if(!claim){
    selection=undefined;
    if(hasVisual(key))visual.show(key,null,node,renderMath);
    connections(key);
    return;
  }
  $('number').textContent=node.number;
  $('page').href=pdf(node.page);$('page').textContent='Paper · p. '+node.page+' ↗';
  $('page').target='_blank';
  $('status').textContent=node.number+' · '+claim.coverage;
  $('scope').textContent=claim.scope;
  headLean(node);
  const record=$('record').querySelector('div');
  record.replaceChildren();
  for(const [heading,text] of Object.entries(claim.record)){
    const paragraph=element('p','');
    for(const part of text){
      if(typeof part==='string'){paragraph.append(part);continue}
      const [kind,value]=part;
      if(kind==='math')paragraph.append('\\('+value+'\\)');
      else{
        const snippet=element('code','');
        renderLean(snippet,value);
        paragraph.append(snippet);
      }
    }
    record.append(element('small',heading),paragraph);
  }
  renderMath(record);
  visual.show(key,claim,node,renderMath);
  $('term').value='';
  declaration();connections(key);
}
function route(){
  const [type,id,name]=location.hash.slice(1).split('/');
  const key=type==='lean'?keyFor(id):id;
  const place=type==='node'&&explorer.placeURL(key);
  if(place){location.replace(place);return}
  if(explorer.isSource(key)){
    // The page of a source: what the paper uses from it, and where.
    chapter=undefined;
    $('formal').hidden=root.querySelector('.spread').hidden=true;
    inspect(key);explorer.showSource(key);
    window.scrollTo(0,0);
    return;
  }
  const which=type==='lean'?key:keyFor(type);
  if(hasPage(which)){
    if(which!==chapter)show(which);
  }else if(hasPage(key)){if(key!==chapter)show(key)}
  // The bare address is the main result, also when the reader goes back to it.
  else if(!chapter||!type&&chapter!==firstKey)show(firstKey);
  let scroll;
  if(type==='lean'&&claim&&key===chapter){
    $('term').value='';
    // Open the block first. A closed list cannot scroll to its entry.
    $('leanBody').open=true;
    declaration(name);scroll='formal';
    visual.reveal?.(name);
  }else{
    if(type)window.scrollTo(0,0);
    if(type==='connections')explorer.open();
  }
  if(scroll){
    const target = matchMedia('(max-width:940px)').matches && name ? 'signature' : scroll;
    $(target).scrollIntoView({block:'start'});
    if(target==='signature' || target==='connections' || target==='formal'){
      $(target).tabIndex=-1;
      $(target).focus({preventScroll:true});
    }
  }
}
$('term').oninput=terms;
if(!paneTemplate){
  window.addEventListener('hashchange',route);
  $('reader').addEventListener('click',e=>{
    const link=e.target.closest('a');
    if(link?.href===location.href){e.preventDefault();route()}
  });
  // The explorer sets formulas itself, so it waits for KaTeX.
  visual.identify((el,form,scope)=>explorer.identify(el,scope,form));
  visual.typeset?.(explorer.passage);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',route);else route();
}

return {element,jump,sourceCard,relations,paneHead,terms,show,inspect,declaration,sourceNotes,
  identifyGuide(fn){visual?.identify(fn)},
  typesetGuide(fn){visual?.typeset?.(fn)},
  visualState(){return visual.save()},
  restoreVisual(state){visual.restore(state)},
  get chapter(){return chapter},get picked(){return picked},get selection(){return selection}};
}
const primaryReader=createReader(document);

// One dialog per document, shared by the main reader and its stacked panes.
;((captions)=>{
  const base=new URL(doc+'visual_proof/',document.baseURI);
  const dialog=document.createElement('dialog');
  dialog.id='plateViewer';
  dialog.setAttribute('aria-label','Visual guide');
  dialog.innerHTML=`
    <div class="plateTools">
      <div class="plateGroup">
        <button id="platePrev" aria-label="Previous plate" title="Previous plate (←)">←</button>
        <span id="plateCount" aria-live="polite" aria-atomic="true"></span>
        <button id="plateNext" aria-label="Next plate" title="Next plate (→)">→</button>
      </div>
      <div class="plateGroup plateZoom">
        <button id="plateZoomOut" aria-label="Zoom out">−</button>
        <button id="plateFit">Fit</button>
        <button id="plateZoomIn" aria-label="Zoom in">+</button>
      </div>
      <button id="plateClose" autofocus title="Close (Esc)">Close ×</button>
    </div>
    <div id="plateViewport" tabindex="0" aria-label="Plate image">
      <img draggable="false" alt="">
      <p role="status" hidden>Unable to load this plate. <a>Open the guide PDF</a></p>
    </div>`;
  document.body.append(dialog);
  const view=$('plateViewport'),image=view.querySelector('img'),error=view.querySelector('p');
  const prev=$('platePrev'),next=$('plateNext'),close=$('plateClose');
  let number,scale,opener,gesture,backdrop=false;
  function anchor(x,y){
    const rect=image.getBoundingClientRect(),frame=view.getBoundingClientRect();
    const fx=rect.width?(frame.left+x-rect.left)/rect.width:.5;
    const fy=rect.height?(frame.top+y-rect.top)/rect.height:.5;
    return {fx,fy};
  }
  function zoom(value,x=view.clientWidth/2,y=view.clientHeight/2,focus=anchor(x,y)){
    scale=Math.min(8,Math.max(1,value));
    if(image.naturalWidth){
      // At Fit, one source pixel occupies at most one physical display pixel.
      // Measure the viewport without zoom scrollbars so Fit restores its original size.
      const density=window.devicePixelRatio||1;
      const available=Math.min(view.offsetWidth,view.offsetHeight*image.naturalWidth/image.naturalHeight);
      const pixels=Math.min(image.naturalWidth,Math.floor(available*density));
      image.style.width=(pixels*scale/density)+'px';
      view.scrollLeft=focus.fx*image.offsetWidth-x;
      view.scrollTop=focus.fy*image.offsetHeight-y;
    }
    $('plateZoomOut').disabled=scale===1;
    $('plateZoomIn').disabled=scale===8;
  }
  function page(n){
    if(n<1||n>captions.length)return;
    gesture=null;
    number=n;
    $('plateCount').textContent='Plate '+n+' / '+captions.length;
    const active=document.activeElement;
    prev.disabled=n===1;
    next.disabled=n===captions.length;
    if(active===prev&&prev.disabled)next.focus();
    if(active===next&&next.disabled)prev.focus();
    error.hidden=true;
    image.hidden=false;
    image.alt=captions[n-1];
    image.src=new URL('pages/page-'+(profile?.guidePages?.[n] ?? n+1)+'.png',base);
    error.querySelector('a').hash='page='+(n+1);
    zoom(1);
  }
  image.onload=()=>zoom(scale);
  image.onerror=()=>{image.hidden=true;error.hidden=false};
  new ResizeObserver(()=>{if(dialog.open)zoom(scale)}).observe(view);
  image.onclick=e=>{
    if(e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents||
       matchMedia('(pointer:coarse), (max-width:720px)').matches)return;
    const rect=view.getBoundingClientRect();
    zoom(scale===8?1:scale*2,e.clientX-rect.left,e.clientY-rect.top);
  };
  // Keep the original image point under the midpoint as both fingers move.
  function pair([a,b]){
    const r=view.getBoundingClientRect();
    return {x:(a.clientX+b.clientX)/2-r.left,y:(a.clientY+b.clientY)/2-r.top,
      distance:Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))};
  }
  function single(t,swipe){
    return {x:t.clientX,y:t.clientY,left:view.scrollLeft,top:view.scrollTop,swipe};
  }
  view.addEventListener('touchstart',e=>{
    if(image.hidden||!image.naturalWidth)return;
    e.preventDefault();
    if(e.touches.length===1)gesture=single(e.touches[0],scale===1);
    else if(e.touches.length===2){
      const {x,y,distance}=pair(e.touches);
      gesture={focus:anchor(x,y),distance,scale};
    }else gesture=null;
  },{passive:false});
  view.addEventListener('touchmove',e=>{
    if(!gesture)return;
    e.preventDefault();
    if(gesture.focus&&e.touches.length===2){
      const {x,y,distance}=pair(e.touches);
      zoom(gesture.scale*distance/gesture.distance,x,y,gesture.focus);
    }else if(!gesture.swipe&&e.touches.length===1){
      view.scrollLeft=gesture.left+gesture.x-e.touches[0].clientX;
      view.scrollTop=gesture.top+gesture.y-e.touches[0].clientY;
    }
  },{passive:false});
  view.addEventListener('touchend',e=>{
    if(!gesture)return;
    const start=gesture;
    // Lifting one finger after a pinch can start a pan, never a page turn.
    gesture=e.touches.length===1?single(e.touches[0],false):null;
    if(!start.swipe||e.touches.length)return;
    const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;
    if(Math.abs(dx)>=Math.min(80,view.clientWidth*.15)&&Math.abs(dx)>1.5*Math.abs(dy))
      page(number-Math.sign(dx));
  });
  view.addEventListener('touchcancel',()=>{gesture=null});
  prev.onclick=()=>page(number-1);
  next.onclick=()=>page(number+1);
  $('plateZoomIn').onclick=()=>zoom(scale*2);
  $('plateZoomOut').onclick=()=>zoom(scale/2);
  $('plateFit').onclick=()=>zoom(1);
  close.onclick=()=>dialog.close();
  dialog.onpointerdown=e=>{backdrop=e.target===dialog};
  dialog.onclick=e=>{
    if(backdrop&&e.target===dialog)dialog.close();
    backdrop=false;
  };
  dialog.onkeydown=e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    switch(e.key){
      case 'Escape':dialog.close();break;
      case 'ArrowLeft':page(number-1);break;
      case 'ArrowRight':page(number+1);break;
      case 'Home':page(1);break;
      case 'End':page(captions.length);break;
      case '+':case '=':zoom(scale*2);break;
      case '-':zoom(scale/2);break;
      case '0':zoom(1);break;
      default:return;
    }
    e.stopPropagation();e.preventDefault();
  };
  dialog.onclose=()=>opener?.focus({preventScroll:true});
  document.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||dialog.open)return;
    const link=e.composedPath().find(el=>el.tagName==='A');
    if(!link||!link.href.startsWith(base.href))return;
    const match=link.href.slice(base.href.length).match(/^(?:[^/]+\.pdf#page=(\d+)|pages\/page-(\d+)\.png)$/);
    if(!match)return;
    const n=Number(match[1]||match[2])-1;
    if(n<1||n>captions.length)return;
    e.preventDefault();e.stopPropagation();
    opener=link;
    error.querySelector('a').href=link.getRootNode().getElementById('plate')?.href||link.href;
    dialog.showModal();
    page(n);
  },true);
})(plateCaptions);
