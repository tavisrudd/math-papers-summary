'use strict';
(()=>{
const desk=$('desk'), paper=$('paperText'), sidebar=$('sidebar');
const small=matchMedia('(max-width:720px)');
const headings=[...paper.querySelectorAll('h1,h2')];
// The contents menu also lists parts and subsections. Notation and panes still go by section.
const outline=[...paper.querySelectorAll(':scope>:is(h1,h2,h3[id],h4[id]):not(.paragraph)')];
const contexts=[...paper.querySelectorAll('[data-for],h1,h2')];
let pending=false;
const {element,jump}=primaryReader;
const macros=profile?.macros||{'\\R':'\\mathbb{R}','\\C':'\\mathbb{C}','\\Z':'\\mathbb{Z}','\\one':'\\mathbf{1}',
  '\\diag':'\\operatorname{diag}','\\tr':'\\operatorname{tr}','\\supp':'\\operatorname{supp}',
  '\\M':'\\mathcal{M}','\\Q':'\\mathcal{Q}','\\D':'\\mathcal{D}','\\E':'\\mathcal{E}',
  '\\dd':'\\,\\mathrm{d}','\\dvol':'\\,\\mathrm{d}\\mathrm{vol}'};
const layouts=document.querySelectorAll('.layouts [data-layout]');
const toggleStack=$('toggleStack');
toggleStack.onclick=()=>layout(desk.dataset.layout==='paper'?'stack':'paper');
// Retain the top paragraph through changes in line wrapping.
let place;
function remember(){
  place=null;
  if(!paper.clientWidth)return;
  const rect=paper.getBoundingClientRect();
  const top=rect.top+Math.min(40,rect.height/3);
  const el=document.elementFromPoint(rect.left+rect.width*.5,top)?.closest('p,h1,h2,h3,h4,figure,li,.equation,[data-for]');
  // Between two blocks, keep the next one in place.
  const kept=el&&paper.contains(el)?el:[...paper.children].find(block=>block.getBoundingClientRect().bottom>top);
  if(kept)place={el:kept,delta:kept.getBoundingClientRect().top-rect.top};
}
function restore(){
  if(place&&paper.clientWidth)paper.scrollTop+=place.el.getBoundingClientRect().top-paper.getBoundingClientRect().top-place.delta;
}
function layout(which){
  remember();
  desk.dataset.layout=small.matches&&which==='side'?'stack':which;
  const expanded=desk.dataset.layout!=='paper';
  const toolbar=expanded?$('lock').parentNode:$('paperPDF').parentNode;
  if(toggleStack.parentNode!==toolbar)toolbar.insertBefore(toggleStack,expanded?$('lock'):null);
  toggleStack.setAttribute('aria-expanded',expanded);
  toggleStack.title=(expanded?'Hide':'Show')+' companion stack';
  toggleStack.setAttribute('aria-label',toggleStack.title);
  $('divider').setAttribute('aria-orientation',desk.dataset.layout==='stack'?'horizontal':'vertical');
  for(const btn of layouts)btn.setAttribute('aria-pressed',btn.dataset.layout===desk.dataset.layout);
  $('swap').hidden=['paper','notes'].includes(which);
  restore();
}
for(const btn of layouts)btn.onclick=()=>layout(btn.dataset.layout);
$('swap').onclick=()=>desk.classList.toggle('reverse');
small.addEventListener('change',()=>layout(desk.dataset.layout));
layout(small.matches?'stack':'side');
const bar=$('divider');
function divide(n){
  const rewrap=desk.dataset.layout==='side';
  if(rewrap)remember();
  const value=Math.max(25,Math.min(75,Math.round(n)));
  desk.style.setProperty('--split',value+'%');
  bar.setAttribute('aria-valuenow',value);
  if(rewrap)restore();
}
// Measure from the initial contact so grabbing the edge never moves the split.
let drag;
bar.title='Drag to resize. Tap for more paper, more companion, or equal panes.';
function beginDrag(point,id){
  const vertical=desk.dataset.layout==='stack';
  drag={id,axis:vertical?'clientY':'clientX',size:vertical?desk.clientHeight:desk.clientWidth,
    start:vertical?point.clientY:point.clientX,value:+bar.getAttribute('aria-valuenow'),moved:false};
}
function moveDrag(point,touch){
  const delta=point[drag.axis]-drag.start;
  if(!drag.moved&&touch&&Math.abs(delta)<6)return;
  drag.moved=true;
  divide(drag.value+100*delta/drag.size);
}
function endDrag(touch){
  if(!drag.moved&&touch){
    const morePaper=desk.classList.contains('reverse')?35:65;
    divide(drag.value===50?morePaper:drag.value===morePaper?100-morePaper:50);
  }
  drag=null;
}
bar.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||drag)return;
  beginDrag(e,e.pointerId);
  if(e.pointerType!=='touch'){e.preventDefault();bar.setPointerCapture(e.pointerId)}
};
bar.onpointermove=e=>{
  if(drag?.id===e.pointerId)moveDrag(e,e.pointerType==='touch');
};
bar.onpointerup=e=>{
  if(drag?.id===e.pointerId)endDrag(e.pointerType==='touch');
};
bar.onpointercancel=bar.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null};
// Touch events stay on the original separator even when WebKit cancels
// pointer capture. Suppress scrolling only on the handle.
bar.addEventListener('touchstart',e=>{
  if(e.touches.length!==1){drag=null;return}
  e.preventDefault();
  beginDrag(e.touches[0],'touch');
},{passive:false});
bar.addEventListener('touchmove',e=>{
  if(drag?.id!=='touch')return;
  e.preventDefault();
  moveDrag(e.touches[0],true);
},{passive:false});
bar.addEventListener('touchend',e=>{
  if(drag?.id!=='touch')return;
  moveDrag(e.changedTouches[0],true);
  endDrag(true);
  saveLayout();
});
bar.addEventListener('touchcancel',()=>{drag=null});
bar.ondblclick=e=>{if(!e.sourceCapabilities?.firesTouchEvents)divide(50)};
bar.onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return;
  e.preventDefault();
  divide(+bar.getAttribute('aria-valuenow')+(['ArrowUp','ArrowLeft'].includes(e.key)?-3:3));
};
function scrollToElement(box,target){
  box.scrollTop+=target.getBoundingClientRect().top-box.getBoundingClientRect().top-20;
}
function jumpPaper(id){
  const target=$(id);
  if(!target||!paper.contains(target))return;
  if(desk.dataset.layout==='notes')layout(small.matches?'stack':'side');
  typesetAround(target);
  scrollToElement(paper,target);
  destination=id;
  follow();
}
const panels=[];
function targetPane(type){
  const match=panels.find(p=>p.mode===type&&!p.pinned)||panels.find(p=>p.mode===type);
  const target=match||panels[0];
  const rect=target.host.getBoundingClientRect(),box=sidebar.getBoundingClientRect();
  if(rect.top<box.top)sidebar.scrollTop+=rect.top-box.top;
  else if(rect.bottom>box.bottom)sidebar.scrollTop+=rect.bottom-box.bottom;
  return target;
}
function refreshStack(){
  for(const p of panels){
    p.close.disabled=panels.length===1;
    p.close.closest('aside').classList.toggle('duplex',panels.length>1);
  }
}
function addPane(type,key=panels[0].current){
  const host=element('div','','extraPane');
  const root=host.attachShadow({mode:'open'});
  for(const link of document.querySelectorAll('head link[rel=stylesheet]'))root.append(link.cloneNode());
  const frame=element('div','','book embedded');
  frame.append(paneTemplate.cloneNode(true));
  root.append(frame);
  const handle=element('div','','paneHandle');
  handle.tabIndex=0;
  handle.setAttribute('role','separator');
  handle.setAttribute('aria-label','Resize adjacent companion panes');
  handle.setAttribute('aria-orientation','horizontal');
  handle.setAttribute('aria-valuenow','50');
  function resize(delta){
    const upper=handle.previousElementSibling;
    const a=upper.offsetHeight,b=host.offsetHeight;
    const height=Math.max(140,Math.min(a+b-140,a+delta));
    const unit=(+upper.style.flexGrow||1)+(+host.style.flexGrow||1);
    upper.style.flexGrow=unit*height/(a+b);
    host.style.flexGrow=unit*(a+b-height)/(a+b);
    handle.setAttribute('aria-valuenow',Math.round(100*height/(a+b)));
  }
  handle.onpointerdown=e=>handle.setPointerCapture(e.pointerId);
  handle.onpointermove=e=>{
    if(handle.hasPointerCapture(e.pointerId))resize(e.clientY-handle.getBoundingClientRect().top-handle.offsetHeight/2);
  };
  handle.onkeydown=e=>{
    if(!['ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();resize(e.key==='ArrowUp'?-18:18);
  };
  sidebar.append(handle,host);
  const pane=createPane(root,createReader(root),host);
  panels.push(pane);
  if(type==='ref'){pane.select(key,'links');pane.showReference(key)}
  else pane.select(key,type);
  refreshStack();
  sidebar.scrollTop=sidebar.scrollHeight;
}
function removeLast(){
  const {host}=panels.pop();
  host.previousElementSibling.remove();
  host.remove();
}
function closePane(host){
  if(panels.length===1)return;
  if(host===panels[0].host){
    panels[0].restore(panels[1].save());
    host=panels[1].host;
  }
  const i=panels.findIndex(p=>p.host===host);
  panels.splice(i,1);
  host.previousElementSibling.remove();
  host.remove();
  refreshStack();
}
function createPane(root,api,host){
  const $=id=>root.getElementById(id)||document.getElementById(id);
  const {terms,index,show,declaration}=api;
  function inspect(id){
    api.inspect(id);
    companion.toggleAttribute('data-featured',hasVisual(id));
  }
  const companion=$('companion'),scroller=$('compScroll');
  // Share the interactive controls and their state across both views.
  const visualHeading=element('h3','Visual');
  visualHeading.className='visualHeading';
  // Repeat the toolbar's link to the proof explorer, since that bar is hidden here.
  const explorer=$('fullProof'),callout=explorer.cloneNode(true);
  callout.removeAttribute('id');
  visualHeading.append(callout);
  $('connections').after(visualHeading,companion.querySelector('.spread'));
  if(root!==document)$('toggleStack').onclick=()=>layout('paper');
  const actions=companion.querySelectorAll('button[data-pane]');
  let pinned=false,current,mode='links',restoreMode='links',reference,symbolRef;
  const close=companion.querySelector('.closePane');
  close.onclick=()=>visit(()=>closePane(host));
  for(const btn of actions){
    const group=element('span','','tabPair'),add=element('button','+','addPane');
    add.title='Open '+btn.textContent+' in a new pane';
    add.setAttribute('aria-label',add.title);
    add.onclick=()=>visit(()=>addPane(btn.dataset.pane,current));
    btn.before(group);group.append(btn,add);
  }
  if(root!==document)root.addEventListener('click',binding);
  bindPreviews(companion,symbolSelector);
  if(profile)api.identifyGuide((el,form,scope='sec:cubic-proof')=>identify(el,scope,form));
  else api.onDraw(bridge=>{
    const labels=[...$('scene').querySelectorAll('text')];
    if(bridge){
      for(const label of labels.filter(n=>n.textContent.startsWith('λ')))
        identify(label,'sec:bridge','\\lambda^\\pm');
    }else{
      for(const label of labels)identify(label,'sec:intro','s_i');
    }
    identify($('energy'),'sec:geometry','E');
    const pair=$('pair'),[names,angle]=pair.textContent.split('τ');
    const tau=element('span','τ'+angle);
    identify(tau,'sec:bridge','\\tau');
    pair.replaceChildren(names,tau);
  });

  function pin(on){
    pinned=on;
    $('lock').setAttribute('aria-pressed',on);
    $('lock').textContent=on?'Unpin':'Pin';
  }
  $('lock').onclick=()=>{pin(!pinned);if(!pinned)follow()};
  function pane(which){
    mode=which;
    if(which!=='ref')restoreMode=which;
    companion.dataset.pane=which;
    for(const btn of actions)btn.setAttribute('aria-pressed',btn.dataset.pane===which);
    scroller.scrollTop=0;
    if(which==='notation')glossary();
    if(which==='lean')terms();
    if(which==='links')index();
  }
  function select(id,which){
    const featured=hasGuide(id);
    if(featured&&api.chapter!==chapterFor(id))show(chapterFor(id),block=>renderBlock(block,document.getElementById(id)));

    if(current!==id||api.picked!==id){
      $('query').value='';
      inspect(id);
    }
    current=id;
    if(panels[0]?.host===host)for(const el of contexts)el.classList.toggle('active',el.dataset.for===id);
    const n=nodes[id];
    $('locate').textContent=n.number+' · '+n.title;
    $('locate').title='Find this statement in the paper';
    explorer.hidden=!featured;
    if(featured)explorer.hash=callout.hash=api.chapter;
    for(const btn of actions)btn.parentElement.hidden=btn.dataset.pane==='lean'?!claims[id]:btn.dataset.pane==='visual'&&!hasVisual(id);
    if(which==='lean'&&!claims[id]||which==='visual'&&!hasVisual(id))which='links';
    if(which==='notation'&&mode==='notation')return;
    pane(featured||which==='notation'?which:'links');
  }
  $('locate').onclick=()=>visit(()=>jumpPaper(current));
  function bibliography(box,id,heading,copy,go){
    const sources=Object.entries(nodes).filter(([,n])=>n.bib===id);
    const cited=new Map();
    for(const [key,node] of sources){
      const context=element('section','','source-context');
      const [pinpoint,use='']=node.detail.split('\n\n');
      context.append(element('small',heading),element('h3',node.title),
        element('p',pinpoint));
      if(use)context.append(element('p',use));
      if(node===sources[0][1])context.append(copy);
      context.append(api.sourceNotes(node));
      renderMathInElement(context,{throwOnError:false});
      box.append(context);
      for(const [k,n] of Object.entries(nodes)){
        if(n.sources.includes(key))cited.set(k,n.number+' · '+n.title);
      }
    }
    if(!sources.length){
      box.append(element('h3',heading),copy);
    }
    const places=new Map();
    for(const link of paper.querySelectorAll('a[data-ref]')){
      if(link.hash!=='#'+id)continue;
      const block=paragraphBlock(link);
      const k=block.dataset.for||sections.get(block);
      if(cited.has(k)||places.has(k))continue;
      places.set(k,nodes[k]?nodes[k].number+' · '+nodes[k].title:document.getElementById(k).textContent);
    }
    for(const [label,refs] of [['Cited by',cited],['In the paper',places]]){
      if(!refs.size)continue;
      const list=element('div','','source-links');
      list.append(element('small',label));
      for(const [key,title] of refs){
        const link=jump(key,title);
        link.dataset.passage='';
        list.append(link);
      }
      box.append(list);
    }
    go.textContent='Go to bibliography →';
    box.append(go);
  }
  function showReference(id){
    const target=$(id);
    if(!target||!paper.contains(target))return;
    symbolRef=null;
    reference=id;
    const box=$('citation'), {copy,heading}=excerpt(target);
    const go=element('button','Go to passage →');
    go.onclick=()=>visit(()=>{pane(restoreMode);jumpPaper(id)});
    const back=element('button','← Back to companion');
    back.onclick=()=>{pane(restoreMode);follow()};
    box.replaceChildren(back);
    if(id.startsWith('bib-'))bibliography(box,id,heading,copy,go);
    else box.append(element('h3',heading),copy,go);
    if(nodes[id]){
      const links=element('button','See connections →');
      links.onclick=()=>visit(()=>targetPane('links').select(id,'links'));
      box.append(links);
    }
    pane('ref');
  }
  for(const btn of actions)btn.onclick=()=>visit(()=>{
    const which=btn.dataset.pane;
    if(which==='ref')showReference(reference||current);
    else {pane(which);follow()}
  });
  function openResult(id,which){
    if(desk.dataset.layout==='paper')layout(small.matches?'stack':'side');
    select(id,which);
    jumpPaper(id);
  }
  // Never remove height above the pointer while it is moving through the list.
  const list=$('glossary');
  let collapseTimer;
  list.onpointerenter=()=>clearTimeout(collapseTimer);
  list.onpointerleave=()=>{
    clearTimeout(collapseTimer);
    collapseTimer=setTimeout(()=>{
      for(const row of list.querySelectorAll('details[data-preview]')){
        delete row.dataset.preview;
        if(!row.matches(':focus-within'))row.open=false;
      }
    },450);
  };
  function glossary(sectionId=contents.dataset.key||'paper-start'){
    const box=$('glossary');
    if(box.dataset.scope===sectionId)return;
    box.dataset.scope=sectionId;
    const label=sectionId==='paper-start'?'Abstract':$(sectionId).textContent;
    const matches=symbols.filter(entry=>sections.get(paragraphBlock($(entry.scope)))===sectionId);
    box.replaceChildren(element('h2',label));
    markSymbol(null);
    scroller.scrollTop=0;
    if(!matches.length)box.append(element('p','No notation has been annotated for this section.'));
    for(const entry of matches){
      const row=element('details',''), heading=element('summary',''), token=element('span','');
      katex.render(entry.forms[0],token,{macros});
      heading.append(token,element('span',entry.title));
      row.dataset.entry=symbols.indexOf(entry);
      row.append(heading);
      row.onpointerenter=e=>{if(e.pointerType==='mouse')markSymbol(entry)};
      row.onpointerleave=()=>markSymbol(null);
      row.addEventListener('focusin',()=>{if(heading.matches(':focus-visible'))markSymbol(entry)});
      row.addEventListener('focusout',()=>markSymbol(null));
      let timer;
      heading.onpointermove=e=>{
        if(!mouse.matches||e.pointerType!=='mouse'||row.open)return;
        clearTimeout(timer);
        timer=setTimeout(()=>{
          if(row.open||!row.isConnected)return;
          row.dataset.preview='';
          row.open=true;
        },180);
      };
      heading.onpointerleave=()=>clearTimeout(timer);
      heading.onclick=e=>{
        clearTimeout(timer);
        if(row.hasAttribute('data-preview')){
          e.preventDefault();
          delete row.dataset.preview;
        }
      };
      row.ontoggle=()=>{
        if(!row.open||row.children.length>1)return;
        const body=definitionBox(entry);
        const go=element('button','Go to '+entry.origin+' →');
        go.onclick=()=>visit(()=>{jumpPaper(entry.source)});
        body.replaceChild(go,body.lastElementChild);
        row.append(body);
      };
      box.append(row);
    }
  }
  function revealSymbol(id){
    const section=sections.get(paragraphBlock(document.getElementById(symbols[id].scope)));
    glossary(section);
    const row=$('glossary').querySelector('details[data-entry="'+id+'"]');
    if(!row)return;
    delete row.dataset.preview;
    row.open=true;
    scrollToElement(scroller,row);
  }
  function symbolCard(id,form){
    hidePreview();
    symbolRef=[id,form];
    const entry=symbols[id];
    reference=entry.source;
    const back=element('button','← Back to companion');
    back.onclick=()=>{pane(restoreMode);follow()};
    const go=element('button','Go to '+entry.origin+' →');
    go.onclick=()=>visit(()=>{pane(restoreMode);jumpPaper(entry.source)});
    $('citation').replaceChildren(back,definitionBox(entry,entry.forms[form]),go);
    if(desk.dataset.layout==='paper')layout(small.matches?'stack':'side');
    pane('ref');
  }

  function navigateLink(link){
    const id=link.hash.slice(1);
    if($(id)&&paper.contains($(id))){
      if(link.closest('.statement h3')&&paper.contains(link))openResult(id,defaultPane(id));
      else if(link.closest('.equation')&&paper.contains(link))jumpPaper(id);
      else{
        if(desk.dataset.layout==='paper')layout(small.matches?'stack':'side');
        showReference(id);
      }
      return;
    }
    const [type,key,name]=id.split('/');
    if(type==='lean'&&claims[keyFor(key)]){
      if(key!==api.chapter)openResult(keyFor(key),'lean');
      $('term').value='';
      pane('lean');declaration(name);
      scrollToElement(scroller,$('signature'));
      const proof=$('proof-'+($(current)?.dataset.proof||current));
      if(name&&proof){
        const passage=passages.get(name);
        highlight(passage);
        scrollToElement(paper,passage||proof);
      }
    }else if(type==='node'){
      if(nodes[key].page)openResult(key,'links');
      else {inspect(key);pane('links')}
      scrollToElement(scroller,$('map'));
    }else if(hasGuide(keyFor(type)))openResult(keyFor(type),defaultPane(keyFor(type)));
  }

  function sync(key){
    if(pinned)return;
    if(mode==='notation')glossary();
    if(mode!=='ref'&&key&&key!==current)select(key,mode);
  }
  function configure(item,id){
    if(Number(item.weight)>0)host.style.flexGrow=item.weight;
    select(id,item.mode==='ref'?'links':item.mode);
    if(item.mode==='ref'){
      const ref=typeof item.reference==='string'&&paper.contains(document.getElementById(item.reference));
      showReference(ref?item.reference:id);
    }
    if(item.pinned){
      pin(true);
      if(mode==='notation'&&headings.some(h=>h.id===item.scope))glossary(item.scope);
    }
  }
  function save(){
    return {
      mode, current, picked:api.picked, pinned, restoreMode, reference, symbolRef,
      scope:$('glossary').dataset.scope, opened:[...$('glossary').children].flatMap((el,i)=>el.open&&!el.hasAttribute('data-preview')?[i]:[]),
      declaration:api.selection?.name, scroll:scroller.scrollTop,
      visual:api.visualState(),weight:host.style.flexGrow,query:$('query').value,term:$('term').value
    };
  }
  function restore(state){
    host.style.flexGrow=state.weight;
    pin(state.pinned);
    select(state.current,state.mode==='ref'?state.restoreMode:state.mode);
    if(hasGuide(state.current))api.restoreVisual(state.visual);
    if(state.picked!==state.current&&nodes[state.picked])inspect(state.picked);
    if(claims[state.current]&&state.declaration){
      $('term').value='';declaration(state.declaration);
    }
    if(state.scope&&state.mode==='notation'){
      glossary(state.scope);
      [...$('glossary').children].forEach((el,i)=>{
        if(el.tagName==='DETAILS')el.open=state.opened.includes(i);
      });
    }
    if(state.mode==='ref'){
      if(state.symbolRef)symbolCard(...state.symbolRef);
      else showReference(state.reference);
    }

    scroller.scrollTop=state.scroll;

    $('query').value=state.query;
    $('term').value=state.term;
    if(mode==='links')index();
    if(mode==='lean')terms();
  }
  function leanStep(key,name,paragraph){
    select(key,'lean');declaration(name);scrollToElement(scroller,$('signature'));
    highlight(paragraph);scrollToElement(paper,paragraph);
  }
  if(root===document)select(firstKey,'links');
  return {host,close,configure,save,restore,sync,select,openResult,navigateLink,symbolCard,revealSymbol,showReference,leanStep,
    get mode(){return mode},get pinned(){return pinned},get current(){return current}};
}

function follow(){
  if(!paper.clientHeight)return;
  const top=paper.getBoundingClientRect().top+Math.min(125,paper.clientHeight*.29);
  const above=el=>el.getBoundingClientRect().top<=top;
  const h=headings.findLast(above)||headings[0];
  activeSection(h,outline.findLast(above)||h);
  const context=contexts.findLast(above)||headings[0];
  let key=context.dataset.for;
  if(!key){
    if(profile)key=profile.sections[context.id];
    else if(['paper-start','sec:intro','sec:geometry'].includes(context.id))key='thm:graph';
    else if(context.id==='sec:bridge')key='thm:bridge';
    if(!key)key=contexts.slice(contexts.indexOf(context)+1).find(el=>el.dataset.for)?.dataset.for;
  }
  for(const p of panels)p.sync(key);
}
paper.onscroll=()=>{
  if(pending)return;
  pending=true;requestAnimationFrame(()=>{pending=false;follow()});
};
function excerpt(target){
  const title=target.matches('h1,h2,h3,h4');
  const id=target.id, copy=element('div','','citation-copy');
  let group=title?target.nextElementSibling:target;
  // A part opens with the heading of its first section.
  for(;title&&group?.matches('h1,h2,h3,h4');group=group.nextElementSibling)copy.append(element('h3',group.textContent));
  typeset([paragraphBlock(group)]);
  copy.append(...[...group.childNodes].map(el=>el.cloneNode(true)));
  for(const el of copy.querySelectorAll('.permalink'))el.remove();
  for(const el of copy.querySelectorAll('[id]'))el.removeAttribute('id');
  const heading=target.matches('.equation')?'Equation '+target.lastElementChild.textContent:title?target.textContent:id.startsWith('bib-')?'Reference '+(Array.from(target.parentNode.children).indexOf(target)+1):'From the paper';
  return {copy,heading};
}
for(const el of paper.querySelectorAll('.statement')){
  const key=el.id;
  if(!nodes[key])continue;
  const row=element('div','','jumpbar');
  const opts=['visual','lean','links'].filter(t=>t==='links'||(t==='visual'?hasVisual(key):claims[key]));
  for(const type of opts){
    const title={visual:'Explore visually',lean:'Lean · '+nodes[key].coverage.replaceAll('_',' '),links:'Connections'}[type];
    const btn=element('button',title);
    btn.onclick=()=>visit(()=>targetPane(type).openResult(key,type));
    row.append(btn);
  }
  const proofKey=el.dataset.proof||key;
  for(const passage of paper.querySelectorAll('.written[data-for="'+CSS.escape(proofKey)+'"]')){
    const part=passage.dataset.part;
    const proof=element('button',part?'Proof '+part+' ↓':proofKey===key?'Proof ↓':'Joint proof ↓');
    proof.onclick=()=>visit(()=>jumpPaper(passage.id));
    row.append(proof);
  }
  if(profile&&claims[key]&&$('proof-'+key)){
    const formal=element('button','Lean · '+nodes[key].coverage.replaceAll('_',' '),'lean-step');
    formal.onclick=()=>visit(()=>targetPane('lean').select(key,'lean'));
    $('proof-'+key).append(formal);
  }
  el.append(row);
}
const toc=$('toc'),contents=$('contents'),menu=$('sectionList'),peek=$('peek');
const mouse=matchMedia('(hover:hover) and (pointer:fine)');
let closeTimer,hoverTimer,previewTimer,previewLink;
function closeMenu(){
  clearTimeout(hoverTimer);clearTimeout(closeTimer);
  menu.hidden=true;
  contents.setAttribute('aria-expanded','false');
}
function openMenu(){
  clearTimeout(closeTimer);clearTimeout(hoverTimer);hidePreview();
  menu.hidden=false;
  contents.setAttribute('aria-expanded','true');
  const selected=menu.querySelector('[aria-current]');
  if(selected)menu.scrollTop=selected.offsetTop-menu.clientHeight/3;
}
for(const heading of outline){
  const anchor=jump(heading.id,'');
  anchor.className='permalink';
  anchor.title='Permalink to '+heading.textContent;
  anchor.setAttribute('aria-label',anchor.title);
  anchor.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l2-2"/></svg>';
  heading.prepend(anchor);
  const link=jump(heading.id,heading.id==='paper-start'?'Title & abstract':heading.textContent);
  link.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey)return;
    e.preventDefault();e.stopPropagation();closeMenu();
    contents.focus({preventScroll:true});
    visit(()=>{
      jumpPaper(heading.id);
    });
  };
  link.className=heading.matches('.part')?'part':heading.matches('h3,h4')?'subsection':heading.matches('.closing')?'section closing':'section';
  menu.append(link);
}
let activeHeading;
// The bar names the section, or the part while its own heading is at the top. The menu marks the exact place.
function activeSection(section,heading){
  if(activeHeading===heading)return;
  activeHeading=heading;
  contents.dataset.key=section.id;
  const shown=heading.matches('.part')?heading:section;
  for(const link of menu.children){
    const id=link.hash.slice(1);
    if(id===heading.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
    if(id===shown.id)contents.replaceChildren(...link.cloneNode(true).childNodes);
  }
}
toc.onpointerenter=e=>{
  clearTimeout(closeTimer);
  if(mouse.matches&&e.pointerType==='mouse'&&menu.hidden)hoverTimer=setTimeout(openMenu,120);
};
toc.onpointerleave=e=>{
  clearTimeout(hoverTimer);
  if(e.pointerType==='mouse'&&!menu.contains(document.activeElement))closeTimer=setTimeout(closeMenu,550);
};
contents.onclick=()=>menu.hidden?openMenu():closeMenu();
toc.onkeydown=e=>{
  if(!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
  e.preventDefault();
  if(menu.hidden)openMenu();
  const links=[...menu.children],i=links.indexOf(document.activeElement);
  const next=e.key==='Home'?links[0]:e.key==='End'?links.at(-1):i<0?menu.querySelector('[aria-current]'):links[(i+(e.key==='ArrowDown'?1:-1)+links.length)%links.length];
  next?.focus();
};
toc.onfocusout=e=>{if(!toc.contains(e.relatedTarget))closeMenu()};
document.addEventListener('pointerdown',e=>{
  if(!toc.contains(e.target))closeMenu();
  if(!peek.contains(e.target))hidePreview();
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  hidePreview();
  if(!menu.hidden){closeMenu();contents.focus({preventScroll:true})}
});
function hidePreview(){
  clearTimeout(previewTimer);
  previewLink?.removeAttribute('aria-describedby');
  previewLink=null;
  peek.hidden=true;
}
// Match authored spellings only in math, with the innermost scope winning.
const symbols=JSON.parse($('notation').textContent);
const definitions=new Map();
symbols.forEach((entry,i)=>{
  if(!definitions.has(entry.scope))definitions.set(entry.scope,new Map());
  for(const form of entry.forms)definitions.get(entry.scope).set(form,i);
});
function identify(target,scope,spelling){
  const id=definitions.get(scope)?.get(spelling);
  if(id===undefined)return false;
  const entry=symbols[id];
  target.dataset.symbol=id;
  target.dataset.form=entry.forms.indexOf(spelling);
  target.setAttribute('aria-label',entry.title);
  return true;
}
for(const target of paper.querySelectorAll('.diagram-symbol')){
  if(!identify(target,target.dataset.scope,target.dataset.spelling))target.remove();
}
const symbolSelector='[data-symbol]';
const rawMath=new Map();
const skipped=new RegExp('^(?:'+[
  '\\\\begin\\{array\\}(?:\\[[^\\]]*\\])?\\{(?:[^{}]|\\{[^{}]*\\})*\\}', '\\\\(?:begin|end|tag|label|hspace|vspace|phantom|href)\\*?\\{[^{}]*\\}',
  '\\\\(?:text(?:up|it|bf|rm|sf|tt|normal)?|mbox|operatorname\\*?|math(?:rm|bb|cal|sf|bf|frak|it|tt|scr))(?:\\{(?:[^{}]|\\{[^{}]*\\})*\\}|\\s+[A-Za-z])',
  '\\\\(?:m?kern|m?skip|hskip|raisebox|rule)\\s*-?[0-9.]+\\s*[a-z]{2}', '\\\\\\\\\\[[^\\]]*\\]', '\\\\rm\\s+[A-Za-z]+', '\\\\[a-zA-Z]+', '\\\\[^a-zA-Z]'
].join('|')+')');
const onOperator=/(?:\\(?:otimes|oplus|boxtimes|times|cong|simeq|sim|sum|prod|int|bigoplus)|\||\\operatorname\{[a-z]+\})_$/;
function markNotation(block,section,context){
  const walker=document.createTreeWalker(block,NodeFilter.SHOW_TEXT);
  for(let node;node=walker.nextNode();){
    if(!node.data.includes('\\(')&&!node.data.includes('\\['))continue;
    const scope=new Map(definitions.get(section));
    const local=paragraphScopes.get(paragraphBlock(context||block));
    for(const [form,i] of definitions.get(local)||[])scope.set(form,i);
    const ancestors=[];
    for(let el=context||node.parentElement;el&&el!==paper;el=el.parentElement)ancestors.unshift(el);
    for(const el of ancestors){
      for(const [form,i] of definitions.get(el.id)||[])scope.set(form,i);
    }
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
          tex+=/^\\(?:text|mbox)/.test(token)?token.replace(/(\\\(|\$)([\s\S]*?)(\\\)|\$)/g,(_,open,inner,close)=>open+decorate(inner)+close):token;i+=token.length;
        }
      }
      if(tex!==source)rawMath.set(tex,source);
      return tex;
    }
    node.data=node.data.replace(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g,
      (original,inline,display)=>original.slice(0,2)+decorate(inline??display)+original.slice(-2));
  }
}
// Pointing at an entry of the notation list marks the symbol in the text, in every section that uses this definition.
function markSymbol(entry){
  for(const el of paper.querySelectorAll('.listed'))el.classList.remove('listed');
  if(!entry)return;
  const same=symbols.flatMap((other,id)=>other.title===entry.title&&other.meaning===entry.meaning&&other.source===entry.source?[`.katex-html [data-symbol="${id}"]`]:[]);
  for(const el of paper.querySelectorAll(same.join()))if(!el.closest('.symbol-notes'))el.classList.add('listed');
}
function definitionBox(entry,spelling){
  const box=element('div','','definition');
  const title=element('h3',entry.title);
  const notation=element('span','');
  if(spelling)katex.render(spelling,notation,{macros});
  title.prepend(notation,' ');
  box.append(element('small',entry.frame+(spelling?' · Notation':'')));
  if(spelling)box.append(title);
  box.append(element('p',entry.kind,'kind'),
    element('p',entry.meaning),...(entry.limits?[element('p',entry.limits,'limits')]:[]));
  const footer=element('small',''),see=element('a','See '+entry.origin);
  see.href='#'+entry.source;
  see.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();e.stopPropagation();
    hidePreview();
    if(viewer.open)viewer.close();
    visit(()=>{
      if(desk.dataset.layout==='paper')layout(small.matches?'stack':'side');
      targetPane('ref').showReference(entry.source);
    });
  };
  footer.append(see);
  box.append(footer);
  for(const part of box.querySelectorAll('p'))part.textContent=part.textContent.replace(/\$([^$]+)\$/g,'\\($1\\)');
  renderBlock(box,$(entry.scope));
  return box;
}
function preview(link){
  if(!menu.hidden)return;
  if(link.matches(symbolSelector)){
    hidePreview();
    const entry=symbols[link.dataset.symbol];
    peek.replaceChildren(definitionBox(entry,entry.forms[link.dataset.form]));
    positionPreview(link);
    return;
  }
  const target=$(link.hash.slice(1));
  if(!target||!paper.contains(target)||target.contains(link)||!menu.hidden)return;
  hidePreview();
  const {copy,heading}=excerpt(target);
  copy.inert=true;
  peek.replaceChildren(element('small',heading),copy);
  positionPreview(link);
}
function positionPreview(link){
  peek.hidden=false;peek.scrollTop=0;
  const r=link.getBoundingClientRect(),w=peek.offsetWidth,h=peek.offsetHeight;
  peek.style.left=Math.max(10,Math.min(r.left-22,innerWidth-w-10))+'px';
  peek.style.top=(r.bottom+h+18<innerHeight?r.bottom+8:Math.max(10,r.top-h-8))+'px';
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
    previewTimer=setTimeout(()=>{if(link.isConnected)preview(link)},170);
  });
  container.addEventListener('pointerout',e=>{
    const old=e.target.closest(selector);
    if(old&&!old.contains(e.relatedTarget))leavePreview();
  });
  container.addEventListener('scroll',hidePreview,true);
}
bindPreviews(paper,'a[data-ref],[data-symbol]');
peek.onpointerenter=()=>clearTimeout(previewTimer);
peek.onpointerleave=leavePreview;
paper.addEventListener('focusin',e=>{
  if(e.target.matches('a[data-ref]:focus-visible')&&mouse.matches)preview(e.target);
});
paper.addEventListener('focusout',hidePreview);
sidebar.addEventListener('scroll',hidePreview);
window.addEventListener('resize',hidePreview);
const viewer=$('figureViewer'), viewport=$('figureViewport');
let scale=1;
function zoomFigure(factor,x=viewport.clientWidth/2,y=viewport.clientHeight/2){
  const image=viewport.querySelector('.diagram');
  const rect=image.getBoundingClientRect(),frame=viewport.getBoundingClientRect();
  const fx=(frame.left+x-rect.left)/rect.width,fy=(frame.top+y-rect.top)/rect.height;
  scale=Math.max(1,Math.min(8,factor));
  image.style.width=scale*100+'%';
  $('zoomOut').disabled=scale===1;
  $('zoomIn').disabled=scale===8;
  viewport.scrollLeft=fx*image.offsetWidth-x;
  viewport.scrollTop=fy*image.offsetHeight-y;
}
$('zoomIn').onclick=()=>zoomFigure(scale*2);
$('zoomOut').onclick=()=>zoomFigure(scale/2);
$('zoomFit').onclick=()=>zoomFigure(1);
// The modal backdrop targets the dialog itself. Ignore drags out of the image.
let backdropDown=false;
viewer.addEventListener('pointerdown',e=>{backdropDown=e.target===viewer});
viewer.addEventListener('click',e=>{
  if(backdropDown&&e.target===viewer)viewer.close();
  backdropDown=false;
});
viewport.onclick=e=>{
  if(e.target.closest('.diagram-symbol'))return;
  if(e.target.tagName!=='IMG')return;
  const rect=viewport.getBoundingClientRect();
  zoomFigure(scale===8?1:scale*2,e.clientX-rect.left,e.clientY-rect.top);
};
function enlarge(button){
  hidePreview();
  const diagram=button.closest('.diagram').cloneNode(true);
  const image=diagram.querySelector('img');
  diagram.querySelector('.enlarge').replaceWith(image);
  image.style.width='100%';
  image.loading='eager';
  image.removeAttribute('width');image.removeAttribute('height');
  $('figureLabel').textContent=button.dataset.figure;
  viewport.replaceChildren(diagram);
  viewer.append(peek);
  viewer.showModal();
  zoomFigure(1);
  if(viewport.clientWidth<800){
    zoomFigure(viewport.clientWidth<500?4:2);
    viewport.scrollTo(0,0);
  }
}
bindPreviews(viewport,symbolSelector);
viewer.onclose=()=>{hidePreview();desk.before(peek);viewport.replaceChildren()};
function diagramPreview(e){
  const token=e.target.closest('.diagram-symbol');
  if(token)preview(token);
}
for(const container of [desk,viewer]){
  container.addEventListener('focusin',e=>{
    if(e.target.matches('.diagram-symbol:focus-visible'))diagramPreview(e);
  });
  container.addEventListener('focusout',e=>{if(e.target.matches('.diagram-symbol'))hidePreview()});
}
viewer.addEventListener('click',diagramPreview);
function binding(e){
  if(e.target.closest('.diagram-symbol')){diagramPreview(e);return}
  const figure=e.target.closest('.enlarge');
  if(figure){enlarge(figure);return}
  const symbol=e.target.closest(symbolSelector);
  if(symbol&&paper.contains(symbol)&&!window.getSelection().toString()){
    visit(()=>{
      const notation=panels.some(p=>p.mode==='notation')&&targetPane('notation');
      if(notation.mode==='notation')notation.revealSymbol(symbol.dataset.symbol);
      else targetPane('ref').symbolCard(symbol.dataset.symbol,symbol.dataset.form);
    });
    return;
  }
  const link=e.target.closest('a');
  if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  hidePreview();
  if(!link.hash||link.origin!==location.origin||link.pathname!==location.pathname)return;
  e.preventDefault();
  const id=link.hash.slice(1);
  if(link.dataset.explore){
    const mode=defaultPane(link.dataset.explore);
    visit(()=>targetPane(mode).openResult(link.dataset.explore,mode));
    return;
  }
  if(link.hasAttribute('data-passage')||link.classList.contains('permalink')){
    visit(()=>jumpPaper(id));
    return;
  }
  const bib=id.startsWith('node/')&&nodes[id.slice(5)]?.bib;
  if(bib){
    visit(()=>targetPane('ref').showReference(bib));
    return;
  }
  const type=id.startsWith('lean/')?'lean':id.startsWith('node/')?'links':
    hasGuide(keyFor(id))?defaultPane(keyFor(id)):link.closest('.statement h3')?(defaultPane(id)):'ref';
  visit(()=>targetPane(type).navigateLink(link));
}
desk.addEventListener('click',binding);
// These are editorial correspondences with individual proof passages.
const passages=new Map();
function connect(key,position,title,name){
  const paragraph=$('proof-'+key).querySelectorAll(':scope > p')[position];
  const button=element('button',title+' · Lean ↗','lean-step');
  paragraph.after(button);
  passages.set(name,paragraph);
  button.onclick=()=>visit(()=>{
    if(desk.dataset.layout==='paper')layout(small.matches?'stack':'side');
    targetPane('lean').leanStep(key,name,paragraph);
  });
}
function highlight(p){
  paper.querySelector('.focused')?.classList.remove('focused');
  p?.classList.add('focused');
}
if(!profile){
connect('thm:graph',0,'Energy along the circle','phaseEnergy_quadratureCircle');
connect('thm:graph',1,'The rectangle argument','rectangleGroundState_onCircle');
connect('thm:bridge',0,'Squared coupling identity','switchedCoupling_cos_two_mul_sq');
}
// Use the paper's existing paragraphs, figures and proof blocks as units.
// This keeps all prose and anchors available to browser search on first paint.
const blocks=[...paper.children].filter(el=>!el.matches('script'));
// A paragraph can introduce a new use of a section symbol until the next heading.
const sections=new Map(),paragraphScopes=new Map();
let paragraphScope;
let section,observer;
for(const block of blocks){
  if(block.matches('h1,h2'))section=block.id;
  sections.set(block,section);
  if(block.matches('h1,h2,h3,h4'))paragraphScope=undefined;
  if(profile?.notationScopes?.includes(block.id))paragraphScope=block.id;
  if(paragraphScope)paragraphScopes.set(block,paragraphScope);
}
const ready=new WeakSet(), runs=[];
function paragraphBlock(el){
  while(el&&el.parentElement!==paper)el=el.parentElement;
  return el;
}
function renderBlock(block,context){
  // Sidebar math inherits the original paper passage, including local overrides.
  markNotation(block,sections.get(context?paragraphBlock(context):block),context);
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
    el.setAttribute('aria-label',symbols[el.dataset.symbol].title);
  }
}
function fit(ranges=runs){
  const limits=ranges.map(({el})=>el.parentElement.clientWidth || el.closest('[data-for],li,figure')?.clientWidth);
  ranges.forEach(({el,width},i)=>el.classList.toggle('wide-inline',width+6>limits[i]));
}
function typeset(requested){
  const batch=requested.filter(el=>el&&!ready.has(el));
  if(!batch.length)return;
  // Anchor the first visible paragraph when math above it changes height.
  const top=paper.getBoundingClientRect().top;
  let anchor,offset;
  if(paper.scrollTop&&batch.some(el=>el.getBoundingClientRect().top<top)){
    anchor=blocks.find(el=>el.getBoundingClientRect().bottom>top);
    offset=anchor?.getBoundingClientRect().top;
  }
  const from=runs.length;
  for(const block of batch){
    observer?.unobserve(block);
    ready.add(block);
    renderBlock(block);
  }
  // Batch DOM measurements after all writes, never between formula renders.
  for(const block of batch){
    for(const el of block.querySelectorAll('.math.inline')){
      const width=Math.max(...[...el.querySelectorAll('.katex-html>.base')].map(b=>b.offsetWidth));
      if(width>140)runs.push({el,width});
    }
  }
  fit(runs.slice(from));
  if(anchor)paper.scrollTop+=anchor.getBoundingClientRect().top-offset;
  if(symbolNotes)scheduleNotes();
}
// Alt+` switches the symbol check on and off. Letters of the paper that have no definition
// turn red, and the margin names the defined symbols beside the line where a block first uses them.
let symbolNotes=null,notesFrame=0;
// A private preview may list the definitions that still need a review. A published Reader has no such file.
let unreviewed=new Set();
async function loadReviews(){
  try{
    const reply=await fetch(new URL('unreviewed.json',location.href),{cache:'no-store'});
    unreviewed=new Set(reply.ok?await reply.json():[]);
  }catch{unreviewed=new Set()}
  scheduleNotes();
}
const needsReview=id=>unreviewed.has(symbols[id].scope+' '+symbols[id].forms[0]);
const noteCache=new Map(),checked=new WeakSet();
const noteSizes=new ResizeObserver(()=>scheduleNotes());
function scheduleNotes(){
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
      !el.closest('[data-symbol],.mop,.text,.mathrm,.textrm'))el.classList.add('undefined-symbol');
  }
}
function symbolNote(id,form){
  const key=id+' '+form;
  if(!noteCache.has(key)){
    const note=element('span',''),spelling=element('span','');
    katex.render(symbols[id].forms[form],spelling,{macros,throwOnError:false,strict:false});
    note.dataset.symbol=id;note.dataset.form=form;
    note.append(spelling,' '+symbols[id].title);
    noteCache.set(key,note);
  }
  return noteCache.get(key).cloneNode(true);
}
function placeNotes(){
  if(!symbolNotes||!paper.clientWidth)return;
  const origin=paper.getBoundingClientRect().top-paper.scrollTop;
  const lines=[];
  for(const [n,block] of blocks.entries()){
    if(!ready.has(block))continue;
    markUndefined(block);
    const seen=new Set();
    let line;
    for(const el of block.querySelectorAll('.katex-html [data-symbol]')){
      el.classList.toggle('unreviewed',needsReview(el.dataset.symbol));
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
      note.classList.toggle('unreviewed',needsReview(el.dataset.symbol));
      line.notes.push(note);
    }
  }
  lines.sort((a,b)=>a.middle-b.middle);
  symbolNotes.style.width=parseFloat(getComputedStyle(paper).paddingRight)-28+'px';
  const rows=lines.map(line=>{
    const row=element('div','');
    line.notes.forEach((note,i)=>row.append(...(i?[' · ']:[]),note));
    return row;
  });
  symbolNotes.replaceChildren(...rows);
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
  for(const el of paper.querySelectorAll('.matching'))el.classList.remove('matching');
  if(!symbolNotes||!target)return;
  const {id,form,n,fromNote}=target;
  const same=`[data-symbol="${id}"][data-form="${form}"]`;
  symbolNotes.querySelector(`${same}[data-block="${n}"]`)?.classList.add('matching');
  if(fromNote)for(const el of blocks[n].querySelectorAll('.katex-html '+same))el.classList.add('matching');
}
paper.addEventListener('pointerover',e=>{
  if(!symbolNotes)return;
  const note=e.target.closest('.symbol-notes [data-block]'),symbol=note||e.target.closest('.katex-html [data-symbol]');
  matchNote(symbol&&{id:symbol.dataset.symbol,form:symbol.dataset.form,
    n:note?+note.dataset.block:blocks.indexOf(paragraphBlock(symbol)),fromNote:!!note});
});
paper.addEventListener('pointerleave',()=>matchNote(null));
function toggleSymbolNotes(){
  remember();
  hidePreview();
  if(symbolNotes){
    cancelAnimationFrame(notesFrame);
    noteSizes.disconnect();
    symbolNotes.remove();
    symbolNotes=null;
  }else{
    symbolNotes=element('div','','symbol-notes');
    symbolNotes.setAttribute('aria-hidden','true');
    paper.append(symbolNotes);
    for(const el of [paper,...blocks])noteSizes.observe(el);
  }
  paper.classList.toggle('symbol-check',!!symbolNotes);
  fit();
  restore();
  if(symbolNotes){placeNotes();loadReviews()}
}
// The choice holds for every Reader of this site until it is switched off.
const symbolKey='paper-desk:symbol-check';
function storedSymbolCheck(){
  try{return localStorage.getItem(symbolKey)==='on'}catch{return false}
}
document.addEventListener('keydown',e=>{
  if(!e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.repeat||e.code!=='Backquote'&&e.key!=='`')return;
  e.preventDefault();
  toggleSymbolNotes();
  try{
    if(symbolNotes)localStorage.setItem(symbolKey,'on');else localStorage.removeItem(symbolKey);
  }catch{}
});
function typesetAround(target){
  const idx=blocks.indexOf(paragraphBlock(target));
  if(idx>=0)typeset(blocks.slice(Math.max(0,idx-2),idx+8));
}
// Store a paragraph and its distance from the viewport edge. Pixel offsets
// from the start of the paper change as earlier equations are typeset.
history.scrollRestoration='manual';
let destination;
function snapshot(){
  const edge=paper.getBoundingClientRect().top;
  const block=paper.clientHeight?blocks.find(el=>el.getBoundingClientRect().bottom>edge):null;
  return {
    reader:true, block:blocks.indexOf(block), delta:block?block.getBoundingClientRect().top-edge:0,
    panes:panels.map(p=>p.save()),sidebarScroll:sidebar.scrollTop,
    focus:[...passages].find(([,p])=>p.classList.contains('focused'))?.[0]
  };
}
function visit(action){
  const previous=snapshot();
  destination=null;
  action();
  const address=new URL(location.href);
  if(destination)address.hash=destination;
  const state=snapshot();
  if(address.href===location.href&&JSON.stringify(previous)===JSON.stringify(state))return;
  history.replaceState(previous,'',location.href);
  history.pushState(state,'',address);
}
function restoreVisit(state){
  closeMenu();hidePreview();
  if(!state?.reader)return;
  const target=blocks[state.block];
  if(target){
    if(desk.dataset.layout==='notes')layout(small.matches?'stack':'side');
    typesetAround(target);
    paper.scrollTop+=target.getBoundingClientRect().top-paper.getBoundingClientRect().top-state.delta;
  }
  if(state.panes){
    while(panels.length>state.panes.length)removeLast();
    while(panels.length<state.panes.length)addPane('links');
    state.panes.forEach((saved,i)=>panels[i].restore(saved));
    sidebar.scrollTop=state.sidebarScroll;
    refreshStack();
  }
  highlight(passages.get(state.focus));
  follow();
}
// Save workspace preferences per paper. The URL still chooses the passage.
const storageKey='paper-desk:v1:'+location.pathname;
function saveLayout(){
  const panes=panels.map(p=>{
    const {mode,current,pinned,scope,weight,reference}=p.save();
    return {mode,weight,reference,pinned,current:pinned?current:undefined,scope:pinned?scope:undefined};
  });
  try{
    localStorage.setItem(storageKey,JSON.stringify({
      layout:desk.dataset.layout,reverse:desk.classList.contains('reverse'),
      split:+bar.getAttribute('aria-valuenow'),panes
    }));
  }catch{} // Storage can be unavailable in private browsing.
}
function loadLayout(){
  let saved;
  try{saved=JSON.parse(localStorage.getItem(storageKey))}catch{}
  if(!saved||!Array.isArray(saved.panes)||!saved.panes.length||
     !saved.panes.every(p=>p&&['visual','lean','notation','links','ref'].includes(p.mode))){
    // Leave at least the 155px pane minimum after the 11px divider.
    if(innerWidth<1100||sidebar.clientWidth<420||sidebar.clientHeight<5*155+11)return;
    saved={panes:[{mode:'links',weight:4},{mode:'notation',weight:1}]};
  }
  const key=panels[0].current;
  saved.panes.forEach((item,i)=>{
    const id=item.pinned&&Object.hasOwn(nodes,item.current)?item.current:key;
    if(i)addPane(item.mode,id);
    const p=panels[i];
    p.configure(item,id);
    if(i){
      const above=panels[i-1].host.offsetHeight;
      const total=above+p.host.offsetHeight;
      if(total)p.host.previousElementSibling.setAttribute('aria-valuenow',Math.round(100*above/total));
    }
  });
  sidebar.scrollTop=0;
  desk.classList.toggle('reverse',!!saved.reverse);
  if(Number.isFinite(saved.split))divide(saved.split);
  if(['side','stack','paper','notes'].includes(saved.layout))layout(saved.layout);
  refreshStack();
}
const start=()=>jumpPaper(location.hash.slice(1)||'paper-start');
window.addEventListener('popstate',e=>restoreVisit(e.state));
// Native fragment navigation scrolls after popstate. Align it once that finishes.
window.addEventListener('hashchange',()=>{if(!history.state?.reader)start()});
document.addEventListener('DOMContentLoaded',()=>{
  renderMathInElement(menu,{macros,throwOnError:false,strict:false});
  panels.push(createPane(document,primaryReader,$('companion')));
  refreshStack();
  for(const heading of paper.querySelectorAll('.written h4')){
    const lead=heading.nextElementSibling;
    if(lead?.tagName==='P')lead.prepend(heading,' ');
  }
  start();
  loadLayout();
  if(storedSymbolCheck())toggleSymbolNotes();
  // Capture committed choices, including drags and keyboard resizing.
  for(const type of ['click','pointerup','keyup'])document.addEventListener(type,saveLayout);
  window.addEventListener('popstate',saveLayout);
  // Native fragment scrolling can precede the math fonts and change scrollTop.
  let navigated=false;
  const input=new AbortController();
  for(const type of ['wheel','touchstart','keydown','pointerdown','popstate'])
    window.addEventListener(type,()=>{navigated=true;input.abort()},{capture:true,signal:input.signal});
  document.fonts.ready.then(()=>{
    fit();
    if(!navigated&&desk.dataset.layout!=='notes')start();
    let width=paper.clientWidth;
    new ResizeObserver(()=>{
      if(width!==paper.clientWidth){
        width=paper.clientWidth;
        fit();
        if(width&&!navigated&&location.hash)start();
      }
    }).observe(paper);
    observer=new IntersectionObserver(entries=>{
      typeset(entries.filter(e=>e.isIntersecting).map(e=>e.target));
    },{root:paper,rootMargin:'900px 0px'});
    for(const block of blocks)if(!ready.has(block))observer.observe(block);
  });
});
window.addEventListener('beforeprint',()=>typeset(blocks));
})();
