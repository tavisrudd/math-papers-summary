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
function createGuide($,element,jump,root){
  const model=$('model'),choices=$('choices'),text=$('text');
  const examples={
    helpers:['Two helpers recover the bit after both copies fail', 'Three repairs of u',1,
      'Switch off the two copies of u. The last two helpers still recover the lost bit because v + (u + v) = u.',
      'Recording only the cheapest repairs discards this fallback. With unit capacities, the three disjoint supports can also serve three requests at once.',
      'prop:associated-pair'],
    pair:['Adding a kernel vector preserves the repair', 'Sixteen coefficient vectors',3,
      'Read each bit from left to right as a switch for one helper. Add their columns over the binary field. Only the rows giving 0 or u belong to the target space.',
      'The four choices giving zero form the kernel. Add any of them to a choice giving u and the answer stays u. These two rows are the two cosets of the kernel in the helper code.',
      'thm:minimal-support-confinement'],
    outside:['Minimal repairs stay inside an independent block', 'Two independent blocks',7,
      'A local copy recovers u for a cost of one. The cheapest way to add an outside contribution that cancels is to take two copies of the same bit from the other block.',
      'This gives an equation using three helpers. Remove the outside pair and the repair still works. Independent blocks cannot supply a missing direction in the target block, so no minimal repair needs an outside helper.',
      'prop:functional-label-separation'],
    alignment:['Identical local prices can hide different repair costs', 'Two encoders over 𝔽₄',5,
      'The first coordinate is the target. The two encoders have columns (1, 1, ω) and (1, 1, ω²). Each has the same local repair and the same list of prices once the labels are erased.',
      'The outer code pairs s with sω. Pick a row and follow its two costs. For s = 1 the first encoder supplies ω directly. The second must add 1 and ω². The zero label costs three for either encoder.',
      'thm:main']
  };
  const exampleScope='proof-prop:functional-label-separation';
  const field=['0','1','ω','ω²'], names=['0','u','v','u + v'];
  const helpers=[1,1,2,3];
  let state,scene,annotate;
  function symbol(label,form,scope='sec:introduction'){
    const span=element('span',label);
    annotate?.(span,form,scope);
    return span;
  }
  function button(box,label,action,pressed){
    const el=element('button',label);
    if(pressed!==undefined)el.setAttribute('aria-pressed',pressed);
    el.onclick=()=>{
      const index=[...$('reader').querySelectorAll('#model button,#choices button')].indexOf(el);
      const keyboard=el.matches(':focus-visible');
      action();draw();
      if(keyboard)$('reader').querySelectorAll('#model button,#choices button')[index]?.focus({preventScroll:true});
    };
    box.append(el);
    return el;
  }
  function row(cls){
    const line=element('div','',cls);
    model.append(line);return line;
  }
  const bits=n=>n.toString(2).padStart(4,'0');
  function total(mask,columns){
    return columns.reduce((sum,c,i)=>sum^((mask>>i)&1?c:0),0);
  }
  function repairs(){
    const top=row('helper-row');
    helpers.forEach((value,i)=>{
      const off=!!(state.failed&(1<<i));
      const b=button(top,'',()=>state.failed^=1<<i,off);
      const index=element('small','');
      index.append(symbol('h'+'₁₂₃₄'[i],'h_'+(i+1)));
      b.append(index,symbol(names[value],names[value].replaceAll(' ','')),element('small',off?'failed':'online'));
      b.title=off?'Restore helper '+(i+1):'Fail helper '+(i+1);
    });
    const paths=row('repair-paths');
    let count=0;
    for(const [mask,label] of [[1,'h₁'],[2,'h₂'],[12,'h₃ + h₄']]){
      const live=!(state.failed&mask);
      const path=element('div','',live?'live':'offline');
      path.append(element('span',label),element('span',live?'↓':'×'),symbol('u','u'));
      paths.append(path);
      if(live)count++;
    }
    button(choices,'Fail both copies',()=>state.failed=3);
    button(choices,'Restore all',()=>state.failed=0);
    if(state.failed===3)row('calculation').textContent='v + (u + v) = u';
    if(state.failed===11)row('calculation').textContent='f(v) = 0     ·     f(u) = 1';
    button(choices,'Leave only v',()=>state.failed=11);
    $('caption').textContent=state.failed===11?'The surviving helper supplies only v. Taking the u coefficient gives zero on every available sum and one on the target. This certifies failure.':count?count+' disjoint repair'+(count===1?' remains.':'s remain.')+' Choose a helper to toggle its availability.':'Recovery is impossible. Restore a copy or both members of the pair.';
  }
  function quotient(){
    const mask=state.mask;
    const result=total(mask,[...helpers].reverse());
    for(let value=0;value<4;value++){
      const line=row('cosets '+(value<2?'inside':'beyond'));
      line.append(symbol(names[value],names[value].replaceAll(' ','')));
      for(let n=0;n<16;n++){
        if(total(n,[...helpers].reverse())===value)button(line,bits(n),()=>state.mask=n,mask===n);
      }
    }
    const selected=helpers.flatMap((v,i)=>mask&(8>>i)?['('+names[v]+')']:[]);
    row('calculation').textContent=(selected.join(' + ')||'Empty sum')+' = '+names[result];
    for(const [label,meaning] of [['K','zero row'],['D','first two rows'],['W','{0, u}']]){
      const token=symbol(label,label+'_P','sec:relative-weights');
      token.append(element('sub','P'));
      const item=element('span','');
      item.append(token,' · '+meaning);
      choices.append(item);
    }
    $('caption').textContent=['The zero row is the kernel. These coefficients cancel.','This vector recovers u. The first two rows together form the helper code.','This sum lies outside the target space.','This sum lies outside the target space.'][result]+' Select any bit string to inspect its sum.';
  }
  function outside(){
    const use=state.outside;
    const line=row('blocks');
    for(const [label,formula,price] of [['Target block','u',1],['Outside block',use?'w + w':'0',use?2:0]]){
      const block=element('div','');
      block.append(element('small',label),element('span',formula),element('small',price+' helper'+(price===1?'':'s')));
      line.append(block);
    }
    row('calculation').textContent=use?'u + (w + w) = u':'u = u';
    button(choices,use?'Remove outside pair':'Add outside pair',()=>state.outside=!use);
    $('caption').textContent=use?'Cost 3. The outside bit w occurs twice. Both copies cancel over the binary field.':'Cost 1. The very same answer survives without either outside helper.';
  }
  // With the target column fixed to 1, local helpers must sum to s + 1.
  // The external block has all three columns available, including a repeated 1.
  function witness(label,last){
    if(!label)return [];
    return label===1||label===last?[label]:[1,last];
  }
  function alignment(){
    const labels=state.labels;
    const head=row('align-head');
    if(labels)head.append(symbol('s','s',exampleScope),symbol('sω','s\\omega',exampleScope));
    else head.append(element('span','Prices'));
    head.append(symbol('I₁','I_1',exampleScope),symbol('I₂','I_2',exampleScope));
    if(!labels)head.className='prices';
    if(!labels){
      for(const [name,values] of [['local','0, 1, 2'],['outside','1, 1, 2']]){
        const line=row('prices');line.append(element('span',name),element('span',values),element('span',values));
      }
      $('caption').textContent='Both encoders offer the same sorted prices. Which outside price goes with a local cost of zero? Reveal the labels to find out.';
    }else{
      for(const s of [1,2,3]){
        const ext=s%3+1;
        const line=button(model,'',()=>state.s=s,state.s===s);
        line.className='aligned';
        for(const n of [s,ext])line.append(n===1?element('span','1'):symbol(field[n],n===2?'\\omega':'\\omega^2',exampleScope));
        for(const last of [2,3]){
          const a=witness(s^1,last).length,b=witness(ext,last).length;
          line.append(element('span',a+' + '+b+' = '+(a+b)));
        }
      }
      const s=state.s,external=s%3+1;
      const sums=[2,3].map(last=>witness(external,last).map(v=>field[v]).join(' + '));
      row('calculation').textContent='Outside   ·   I₁ uses '+sums[0]+'   ·   I₂ uses '+sums[1];
      $('caption').textContent='Each row adds local and outside costs. The column minima are 1 and 2. Select a row to see how each encoder supplies '+field[external]+'.';
    }
    button(choices,labels?'Erase labels':'Reveal labels',()=>state.labels=!labels);
  }
  function draw(){
    model.replaceChildren();choices.replaceChildren();
    ({helpers:repairs,pair:quotient,outside,alignment})[scene]();
  }
  function show(key,claim,node){
    scene=profile.visuals[key];
    state={failed:0,mask:8,outside:true,s:1,labels:true};
    const [title,heading,page,intro,lesson,next]=examples[scene];
    $('guideTitle').textContent=title;
    $('figtitle').textContent=heading;
    $('kind').textContent='exact example';
    $('plate').href=doc+'visual_proof/guide.pdf#page='+(page+1);
    $('plate').textContent='Visual guide · plate '+page;
    $('seeLean').hidden=!claim;
    if(claim){
      $('seeLean').href=url('lean/'+key);
      $('seeLean').textContent='See the exact sequence in Lean ↓';
    }
    for(const a of root.querySelectorAll('.chapters a:not(#indexLink)')){
      if(profile.visuals[a.hash.slice(1)]===scene)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
    const onward=jump(next,examples[profile.visuals[next]][0]+' →');
    text.replaceChildren(element('h3',title),element('p',intro),element('p',lesson),onward);
    draw();
  }
  return {show,identify(fn){annotate=fn},save:()=>({...state}),restore(s){state={...s};draw()}};
}
'use strict';
const $ = id => document.getElementById(id);
const {claims,nodes,profile,plateCaptions} = JSON.parse($('sources').textContent);
// A paper can illustrate more results than its formal companion covers.
const hasVisual = id => Object.hasOwn(profile?.visuals ?? claims,id);
const hasGuide = id => Object.hasOwn(claims,id) || hasVisual(id);
const defaultPane = id => hasVisual(id)?'visual':claims[id]?'lean':'links';
const chapterFor = id => profile ? id : id.slice(4);
const keyFor = chapter => profile ? chapter : 'thm:'+chapter;
const firstKey = profile?.start || 'thm:graph';
const doc = profile?.directory || '../conference-noise-metastability/';
const pdf = page => doc+(profile?.pdf||'main.pdf')+'#page='+page;
const url = hash => location.pathname+'#'+hash;
const entries = Object.keys(nodes);
// Each companion owns its controls and selection, sharing immutable paper data.
const paneTemplate = document.getElementById('companion')?.cloneNode(true);
function createReader(root){
const $ = id => root.getElementById(id);
const paperLink = !paneTemplate && root.querySelector('.trail span a');
const passage = key => paperLink.getAttribute('href').split('#')[0]+'#'+key;
const fmt = n => String(n).replace('-', '−');
const names = ['r₁','r₂','r₃','−c₁','−c₂','−c₃'];
const steps = {
  graph: [
    ['Find the floor','Nine clocks sit on a grid. Neighbours in a common row or column attract, the rest repel. The tenth attracts all nine. Their signed matrix satisfies \\(C^2=9I\\). A vector of ten unit phases has squared length 10, so \\(E=-z^*Cz/2\\) is at least −15. Equality means \\(Cz=3z\\).','phaseEnergy_eq_neg_fifteen_iff'],
    ['Stay on the floor','Reverse one row (rᵢ) or column (cⱼ). Flipping every sign gives the same state up to rotation, so we use −cⱼ for columns. Any two such sign vectors \\(s_a,s_b\\) lie in the +3 eigenspace. Combine them a quarter turn apart.','phaseEnergy_quadratureCircle'],
    ['Account for every path','The converse uses the grid. Every +3 eigenvector has cell entries of the form \\(a_i+b_j\\). If both lists vary, their differences are perpendicular. The four possible sums form a rectangle on the unit circle, giving a row sign and a column sign. If only one list varies, two of its three values are opposite after fixing the apex.','groundState_onCircle'],
    ['Count the arcs','Any five sign vectors are independent. Two distinct pair spans can therefore meet away from zero only on a shared sign line. Each of the 15 circles splits at its two binary states. That leaves 30 open arcs.','groundStateLocus_decomposition']
  ],
  bridge: [
    ['Split the ten clocks','Write rᵢ for a reversed row and −cⱼ for a reversed column with every sign flipped. The two oriented signs agree at four clocks and disagree at six. Reverse the negative entries of the first sign. The two groups now rotate in opposite directions, with relative angle \\(2τ\\).','agreementSet_card'],
    ['Square the coupling','Only the cross terms between groups acquire the factor \\(c=\\cos(2τ)\\). The diagonal and off-diagonal parts anticommute, so the mixed terms vanish when we square the switched coupling. With \\(G\\) the square of its unscaled off-diagonal part,','switchedCoupling_cos_two_mul_sq'],
    ['Read off the rates','The paper reduces three coupled pairs of directions to two-dimensional blocks. The normal rates are \\(3±\\sqrt{1+8\\cos^2(2τ)}\\), three of each, and 6 twice. Common rotation and motion along the arc account for the other two directions.','Halmos:two-subspaces'],
    ['Approach a junction','At the midpoint the three slow rates are 2. At either end they fall to zero. The arc alone no longer describes the soft directions. The next step is to measure the quartic energy near the junction.','lem:comparison']
  ]
};
let a=0, b=1, side=1, next=0, chapter, claim, selection;
const angles = Array.from({length:6},(_,i)=>Math.PI*i/3-Math.PI/2);
const points = angles.map(t=>[148+109*Math.cos(t),150+109*Math.sin(t)]);
function arc(i,j,s) {
  const [x,y]=points[i], [u,v]=points[j], scale=s*24/Math.hypot(u-x,v-y);
  const h=(x+u)/2-(v-y)*scale, k=(y+v)/2+(u-x)*scale;
  return {path:'M'+x+' '+y+' Q'+h+' '+k+' '+u+' '+v,
    at:t=>[(1-t)**2*x+2*t*(1-t)*h+t*t*u,(1-t)**2*y+2*t*(1-t)*k+t*t*v]};
}
function sign(i,j) {
  const reverse = j>0 && (i<3 ? Math.floor((j-1)/3)===i : (j-1)%3===i-3);
  return (reverse?-1:1)*(i<3?1:-1);
}
let afterDraw;
function draw() {
  const bridge=chapter==='bridge', deg=+$('travel').value, t=deg/180, tau=side*t*Math.PI/2;
  let svg='';
  if(!bridge){
    for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(const s of [1,-1])
      svg+='<path class="edge" d="'+arc(i,j,s).path+'"/>';
    for(const s of [-side,side]) svg+='<path class="chosen '+(s===side?'active':'')+'" d="'+arc(a,b,s).path+'"/>';
    const [x,y]=arc(a,b,side).at(t);
    points.forEach(([u,v],i)=>{
      const tx=148+136*Math.cos(angles[i]),ty=150+136*Math.sin(angles[i])+7+(i===5?-7:i===4?7:0);
      svg+='<circle cx="'+u+'" cy="'+v+'" r="9" fill="var(--blue)"/><text x="'+tx+'" y="'+ty+'">'+names[i]+'</text>';
    });
    svg+='<circle cx="'+x+'" cy="'+y+'" r="8" fill="var(--rust)" stroke="var(--paper)" stroke-width="2"/>';
  }else{
    const gap=Math.sqrt(1+8*Math.cos(2*tau)**2);
    [3-gap,3+gap,6].forEach((v,i)=>{
      const y=29+94*i;
      svg+='<text x="12" y="'+y+'" style="text-anchor:start">'+['λ− × 3','λ+ × 3','6 × 2'][i]+'</text><text x="251" y="'+y+'">'+v.toFixed(2)+'</text>';
      for(let j=0;j<(i===2?2:3);j++)svg+='<path d="M12 '+(y+17+j*15)+'h260" stroke="var(--rule)" stroke-width="8"/><path d="M12 '+(y+17+j*15)+'h'+260*v/6+'" stroke="var(--'+(i?'blue':'rust')+')" stroke-width="8"/>';
    });
  }
  // Nine cells and the apex. Display z itself, without removing a common rotation.
  for(let j=0;j<10;j++){
    const x=j?372+(j-1)%3*86:458, y=j?115+Math.floor((j-1)/3)*78:37;
    const p=sign(a,j),q=sign(b,j),color=p===q?'blue':'rust';
    const turn=Math.atan2(q*Math.sin(tau),p*Math.cos(tau))*180/Math.PI;
    svg+='<g transform="translate('+x+' '+y+')"><circle r="32" class="dial"/><path d="M0 -32v5M0 32v-5M32 0h-5M-32 0h5" stroke="var(--muted)"/><g transform="rotate('+turn+')" fill="var(--'+color+')"><path d="M-2 0V-16H-6L0-26L6-16H2V0Z"/><circle r="4"/></g></g>';
  }
  $('scene').innerHTML=svg;
  $('scene').setAttribute('aria-label',(bridge?'Eight restoring rates':'A schematic of the doubled complete graph')+' and ten phases from '+names[a]+' to '+names[b]);
  $('pair').textContent=names[a]+' → '+names[b]+'   ·   τ = '+fmt(side*deg/2)+'°';
  $('energy').textContent='E = −15';
  $('start').textContent=names[a]; $('end').textContent=names[b];
  $('travel').setAttribute('aria-valuetext',fmt(side*deg/2)+' degrees');
  $('caption').innerHTML=bridge ? (t===0||t===1?'At the junction, three rates reach zero. These bars show the limits from the open arc.':'The eight bars share a scale from 0 to 6. Move toward either end to see the three slow rates fall together.') :
    'Choose two vertices in turn. The <b>four blue hands</b> agree in the two sign vectors. The <strong>six red hands</strong> disagree and turn the other way. Crossings in the drawing are not junctions.';
  afterDraw?.(bridge);
}
function choose(i) {
  if(!next){
    if(i===b)b=a;
    a=i;
    next=1;
  }else if(i!==a){b=i;next=0}
  $('figtitle').textContent=next?'Choose the second state':'The graph & the ten phases';
  draw();
}
figureType($('argument').parentElement);
const visual=profile && createGuide($,element,jump,root);
const selectors=document.createElement('div');
selectors.className='vertices';
if(!visual){
$('scene').after(selectors);
points.forEach(([x,y],i)=>{
  const btn=document.createElement('button');
  btn.style.left=x/6+'%';btn.style.top=y/3.1+'%';
  btn.setAttribute('aria-label','Select vertex '+names[i]);
  btn.onclick=()=>choose(i);
  selectors.append(btn);
});
$('travel').oninput=draw;
$('middle').onclick=()=>{$('travel').value=90;draw()};
$('flip').onclick=()=>{side*=-1;draw()};
$('reset').onclick=()=>{a=0;b=1;side=1;next=0;if(chapter==='graph')$('figtitle').textContent='The graph & the ten phases';$('travel').value=64;draw()};

}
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
  c.declarations.map(d=>[d.name,chapterFor(id)])));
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
  const step=steps[chapter]?.find(s=>s[2]===selection.name);
  $('focusNote').textContent=step?'In the argument · '+step[0]:nodes[keyFor(chapter)].number+' · '+nodes[keyFor(chapter)].title;
  terms();
}
// The proof page names the result that its Lean block belongs to. The block is open until the reader closes it.
const leanTitles={complete:'Lean proof of ',fragment:'Lean fragment for ',
  conditional_deduction:'Conditional deduction in Lean for ','conditional step':'Conditional step in Lean for ','related only':'Related Lean results for '};
function headLean(node){
  if(paneTemplate)return;
  $('leanTitle').textContent=(leanTitles[claim.coverage]||'Lean for ')+node.number;
}
let picked;
function index(){
  const q=$('query').value.trim().toLowerCase();
  list('nodes',entries.filter(k=>[k,nodes[k].number,nodes[k].title,nodes[k].detail].join(' ').toLowerCase().includes(q)),picked,
       k=>jump('node/'+k,nodes[k].number+' · '+nodes[k].title));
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
function inspect(key){
  if(!Object.hasOwn(nodes,key))return;
  picked=key;
  const node=nodes[key], box=$('map');
  const heading=element('div','','result-meta');
  heading.append(element('small',node.number));
  if(node.page){
    // An empty status means that the paper records none. Then nothing is claimed.
    const status=node.statusText??(node.coverage==='absent'?'No Lean coverage':'Lean · '+node.coverage.replaceAll('_',' '));
    if(status)heading.append(element('span',status,'coverage'));
  }
  box.replaceChildren(heading,element('h3',node.title));
  if(node.detail)box.append(element('p',node.detail));
  if(node.citation){
    box.append(element('p',node.citation,'citation'));
    for(const href of node.urls){
      const ref=element('a',href.includes('doi.org')?'DOI ↗':'arXiv ↗');
      ref.href=href;box.append(ref);
    }
    box.append(sourceNotes(node));
    window.renderMathInElement?.(box,{throwOnError:false});
  }
  if(node.page){
    const links=element('div','','result-actions');
    if(hasGuide(key)){
      if(claims[key]&&claims[key].scope!==node.detail)box.append(element('p',claims[key].scope,'result-scope'));
      const explore=jump(chapterFor(key),'Explore proof →');
      explore.dataset.explore=key;
      links.append(explore);
    }
    if(paperLink){
      const read=element('a','Read in context →','passage');
      read.href=passage(key);
      links.append(read);
    }
    const page=element('a','PDF · p. '+node.page+' ↗');
    page.href=pdf(node.page);page.target='_blank';page.rel='noopener';
    links.append(page);
    box.append(links);
  }
  const leadsTo=type=>entries.filter(k=>nodes[k][type].includes(key));
  for(const [title,keys] of [['Uses in the proof',node.uses],['Sources & evidence',node.sources],
      ['Used in proofs',leadsTo('uses')],['Cited by',leadsTo('sources')],['Context for this statement',node.context],
      ['Provides context for',leadsTo('context')]]){
    if(!keys.length)continue;
    box.append(element('small',title));
    for(const k of keys)box.append(jump('node/'+k,nodes[k].number+' · '+nodes[k].title));
  }
  index();
}
function show(which,renderMath=box=>window.renderMathInElement?.(box,{throwOnError:false})){
  chapter=which;
  const key=keyFor(which), node=nodes[key], bridge=which==='bridge';
  if(paperLink)paperLink.setAttribute('href',passage(key));
  claim=claims[key];
  $('formal').hidden=!claim;
  if(!claim){
    selection=undefined;
    $('return').href=url(chapter);
    $('indexLink').href=url('node/'+key);
    visual.show(key,null,node,renderMath);
    $('query').value='';
    inspect(key);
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
  $('return').href=url(chapter);
  $('indexLink').href=url('node/'+key);
  if(visual)visual.show(key,claim,node,renderMath);
  else{
    for(const a of root.querySelectorAll('[data-step]')){
      const active=a.dataset.step===which;
      $('title-'+a.dataset.step).hidden=!active;
      if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    }
    selectors.hidden=bridge;
    $('figtitle').textContent=bridge?'Normal rates & phases':'The graph & the ten phases';
    $('plate').href=doc+'visual_proof/noise_visual_proof.pdf#page='+(bridge?3:2);
    $('plate').textContent='Visual guide · plate '+(bridge?'2':'1');
    $('seeLean').href=url('lean/'+chapter);
    $('seeLean').textContent=bridge?'Lean fragment ↓':'Lean proof ↓';
    $('text').replaceChildren();
    steps[chapter].forEach(([title,body,ref],i)=>{
      const block=element('details','');
      block.open=i===1;
      block.append(element('summary','0'+(i+1)+'   '+title),element('p',body));
      if(i===1)block.append(element('div',bridge?'\\[W^2=9I-\\sin^2(2τ)G\\]':'\\[z=s_a\\cos τ+i\\,s_b\\sin τ\\]'),
        element('p',bridge?'This squared identity is where the Lean fragment ends.':'Each clock has squared length cos² τ + sin² τ = 1. The combination stays in the +3 eigenspace, so it stays at the minimum.'));
      block.append(Object.hasOwn(nodes,ref)?jump('node/'+ref,nodes[ref].title+' ↓'):jump('lean/'+chapter+'/'+ref,'See this step in Lean ↓'));
      $('text').append(block);
    });
    renderMath($('text'));
    draw();
  }
  $('query').value=$('term').value='';
  declaration();inspect(key);
}
function route(){
  const [type,key,name]=location.hash.slice(1).split('/');
  const which=type==='lean'?key:type;
  if(hasGuide(keyFor(which))){
    if(which!==chapter)show(which);
  }else if(!chapter)show(chapterFor(hasGuide(key)?key:firstKey));
  let scroll;
  if(type==='lean'&&claim&&key===chapter){
    $('term').value='';
    // Open the block first. A closed list cannot scroll to its entry.
    $('leanBody').open=true;
    declaration(name);scroll='formal';
    const i=steps[chapter]?.findIndex(step=>step[2]===name);
    if(i>=0) $('text').children[i].open=true;
  }else if(type==='node'){
    $('query').value='';
    inspect(key);scroll='connections';
  }else if(hasGuide(keyFor(type)))scroll='reader';
  if(scroll){
    const target = matchMedia('(max-width:940px)').matches && name ? 'signature' : scroll;
    $(target).scrollIntoView({block:'start'});
    if(target==='signature' || target==='connections' || target==='formal'){
      $(target).tabIndex=-1;
      $(target).focus({preventScroll:true});
    }
  }
}
$('query').oninput=index;
$('term').oninput=terms;
if(!paneTemplate){
  window.addEventListener('hashchange',route);
  $('reader').addEventListener('click',e=>{
    const link=e.target.closest('a');
    if(link?.href===location.href){e.preventDefault();route()}
  });
  route();
}

return {element,jump,terms,index,show,inspect,declaration,sourceNotes,
  onDraw(callback){afterDraw=callback},
  identifyGuide(fn){visual?.identify(fn)},
  visualState(){return visual?visual.save():{a,b,side,next,angle:$('travel').value}},
  restoreVisual(state){
    if(visual)return visual.restore(state);
    ({a,b,side,next}=state);
    $('travel').value=state.angle;
    if(chapter==='graph')$('figtitle').textContent=next?'Choose the second state':'The graph & the ten phases';
    draw();
  },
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
