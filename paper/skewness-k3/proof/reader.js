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
  const model=$('model'),controls=$('choices'),caption=$('caption');
  const lessons={
    window:[1,'Near zero, doubling the tolerance roughly doubles the probability','The central window','local expansion',
      'Take six independent observations from one normal distribution. Subtract the sample mean and divide the centered third moment by the second moment raised to the power 3/2. This is the signed skewness G.',
      'Symmetry alone gives equal chances of positive and negative skewness. The height d tells us how often G is close to zero. The paper proves d = 0.68910… and gives its exact value as a product of Gamma values.',
      'cor:corner'],
    nodes:[1,'Twenty critical samples give ten nodes','Three against three','exact partitions',
      'Centering and normalizing leaves a point on a four-dimensional sphere. At zero skewness, the critical samples have three equal positive entries and three equal negative entries. The first variation vanishes because all six squares agree.',
      'Antipodal samples give the same projective point. Fix the last entry positive and choose two more positive entries. The ten choices give the ten nodes of the Segre cubic. Together their twenty lifts account for the corner of the density.',
      'prop:spherical-density'],
    quartic:[2,'The quartic vanishes in five projective directions','A section through a zero','exact section',
      'The paper parametrizes the zero-skewness cubic by quadrics. The density becomes a constant times the integral of 1/Q on a three-sphere in the space of five coordinates that sum to zero.',
      'This circle starts at the normalized vector (4, −1, −1, −1, −1) and turns toward the normalized vector (0, 1, −1, 0, 0). On the unit sphere Q = (13 − 20∑uᵢ⁴)/8. The five permutations of the first direction and their negatives are all the zeros.',
      'prop:absolute-residue'],
    resolve:[3,'The blowup separates the real domain from the pole','Directions at a node','chart schematic',
      'At each quartic node the leading quadratic term is positive definite. Every real line through the node contributes a direction. The blowup records those directions separately on an exceptional plane. The drawing shows a two-dimensional slice.',
      'In the chart (r, rv₁, rv₂), both the volume element and the denominator acquire a factor r². These factors cancel. The remaining conic at r = 0 has no real points. The resolved complex surface S is a smooth K3, and the residue supplies its two-form.',
      'prop:real-cycle'],
    lattice:[4,'Only two opposite lattice points fit the cycle','The dual lattice','integer constraint',
      'The projected square starts at −1. Each of five disjoint vanishing spheres has square −2 and meets the cycle with intersection ±1. Removing each component adds ½, giving −1 + 5/2 = 3/2.',
      'Hashimoto’s lattice has diagonal entries 6 and 20. The integral pairings m and n must satisfy m²/6 + n²/20 = 3/2. Reducing modulo 3 forces m to be a multiple of 3. At m = 0 we would need n² = 30. Only m = ±3 and n = 0 remain.',
      'prop:odd-valuations'],
    primes:[5,'The odd factors cancel in the period ratio','Two differential comparisons','valuation identity',
      'Two products of elliptic curves give comparison factors c₁₃ and c₂₅. Descent makes the twelfth power of their product rational. With D the proposed Gamma value, the comparison gives R = (d/D)²⁴ = 5¹² |(c₁₃c₂₅)¹²|.',
      'At every odd prime p each comparison has valuation −½ times the valuation of 5. At five the two contributions cancel the prefactor. At all other odd primes all three terms vanish. A positive rational number with no odd factors must be a power of two.',
      'lem:intervals'],
    bounds:[6,'Only one power of two fits the certified interval','The last possible exponent','certified bounds',
      'The sphere integral bounds d. An independent product expansion bounds D. The rational certificate gives 0.951 < (d/D)²⁴ < 1.068. The horizontal scale is logarithmic, with equal steps for consecutive powers of two.',
      'The previous argument forces this ratio to equal 2ᵏ for an integer k. Its neighbours ½ and 2 both lie outside the interval. Thus k = 0 and positivity gives d = D. This is why modest numerical precision proves an exact identity.',
      'thm:central-density']
  };
  const blue='var(--blue)',red='var(--rust)',ink='var(--ink)',soft='var(--muted)',rule='var(--rule)',paper='var(--paper)';
  let scene,state,identify;
  const {PI,sin,cos,sqrt}=Math;
  const signed=n=>String(n).replace('-','−');
  const path=(d,c=blue,w=2,fill='none',extra='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" ${extra}/>`;
  const line=(x,y,X,Y,c=soft,w=1,dash='')=>path(`M${x} ${y} L${X} ${Y}`,c,w,'none',dash?`stroke-dasharray="${dash}"`:'');
  const dot=(x,y,r,c=blue,f=c,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="1.6" fill="${f}" ${extra}/>`;
  const text=(x,y,t,c=ink,form='',scope='')=>`<text x="${x}" y="${y}" fill="${c}" data-form-key="${form}" data-section="${scope}">${t}</text>`;
  function mark(){
    if(!identify)return;
    for(const el of model.querySelectorAll('text[data-section]:not([data-section=""])')){
      identify(el,el.dataset.formKey,'sec:'+el.dataset.section);
    }
  }
  function picture(h,g,desc){
    model.innerHTML=`<svg viewBox="0 0 390 ${h}" role="${scene==='nodes'?'group':'img'}" aria-label="${desc}">${g}</svg>`;
    mark();
  }
  function slider(name,min,max,step,format,paint){
    const label=element('label','','track'),input=element('input'),out=element('output');
    Object.assign(input,{type:'range',min,max,step,value:state});
    function update(){state=+input.value;out.value=format(state);paint(state)}
    input.oninput=update;
    label.append(name,input,out);controls.append(label);update();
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
  function windowPlot(h){
    const d=.68910, X=t=>195+1160*t, Y=t=>39+Math.abs(t)*960;
    let g=line(27,185,365,185)+line(195,23,195,192,soft,1,'4 4');
    g+=path(`M${X(-h)} 185 V${Y(h)} L195 39 L${X(h)} ${Y(h)} V185Z`,red,1,red,'fill-opacity=".15"');
    g+=path('M32.6 173.4 L195 39 L357.4 173.4',blue,2.5)+text(195,19,'d = 0.68910…',blue,'d','intro');
    g+=text(83,52,'+5/12',soft)+text(306,52,'−5/12',soft)+text(375,191,'G',ink,'G','intro');
    g+=line(X(-h),199,X(h),199,red,2)+text(X(-h)-12,219,'−h',red,'h','intro')+text(X(h)+10,219,'h',red,'h','intro');
    g+=text(195,257,'2hd ≈ '+(200*h*d).toFixed(2)+'%',blue);
    picture(272,g,'Magnified corner of the density with a shaded interval around zero');
    caption.textContent='The shaded band marks |G| < h. The vertical axis is magnified near the peak. The two tangents give the one-sided slopes.';
  }
  // One representative of each antipodal pair has entry six positive.
  const pairs=[];
  for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)pairs.push([i,j,5]);
  function nodes(index){
    const [i,j]=pairs[index];
    let g='';
    function partition(x,y,r,set){
      const pts=Array.from({length:6},(_,k)=>[x+r*sin(k*PI/3),y-r*cos(k*PI/3)]);
      let a=dot(x,y,r,rule,'none');
      for(const positive of [true,false]){
        const c=positive?red:blue;
        a+=path('M'+pts.filter((_,k)=>set.includes(k)===positive).map(p=>p.join(' ')).join('L')+'Z',c,r>40?2.4:1.5,c,'fill-opacity=".07"');
      }
      pts.forEach(([X,Y],k)=>{
        a+=dot(X,Y,r>40?11:2,set.includes(k)?red:blue);
        if(r>40)a+=text(X,Y+5,k+1,paper);
      });
      return a;
    }
    g+=partition(98,92,68,pairs[index]);
    g+=text(278,58,'Positive triple',red)+text(278,83,[i+1,j+1,6].join('   ·   '),red);
    const other=[1,2,3,4,5].filter(n=>n!==i+1&&n!==j+1);
    g+=text(278,119,'Negative triple',blue)+text(278,144,other.join('   ·   '),blue);
    pairs.forEach((set,k)=>{
      const x=47+74*(k%5),y=218+68*Math.floor(k/5);
      g+=`<g data-choice="${k}" role="button" tabindex="0" aria-pressed="${index===k}" aria-label="Positive positions ${set.map(i=>i+1).join(', ')}">`+
        dot(x,y,32,index===k?red:'transparent','transparent','class="rim"')+partition(x,y,23,set)+'</g>';
    });
    picture(325,g,'Ten partitions of six positions into triples. Choose a partition.');
    for(const b of model.querySelectorAll('[data-choice]')){
      const pick=focus=>{state=+b.dataset.choice;nodes(state);if(focus)model.querySelector(`[data-choice="${state}"]`).focus({preventScroll:true})};
      b.onclick=()=>pick(false);
      b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(true)}};
    }
    caption.textContent=j===4?'Positions 5 and 6 agree. This is one of the four rows in the split-square comparison.':'Positions 5 and 6 have opposite signs. Select a triple containing both to see the link to the four passes.';
  }
  function quartic(deg){
    // Orthonormal basis of this particular section of S(U).
    const values=a=>[4,-1,-1,-1,-1].map((v,i)=>v*cos(a)/sqrt(20)+[0,1,-1,0,0][i]*sin(a)/sqrt(2));
    const Q=a=>(13-20*values(a).reduce((s,x)=>s+x**4,0))/8;
    const a=deg*PI/180, X=t=>195+t*95,Y=y=>237-y*96;
    let g=line(20,71,372,71,soft);
    values(a).forEach((v,i)=>{
      const x=53+71*i;
      g+=line(x,71,x,71-58*v,v<0?red:blue,15)+text(x,149,signed(v.toFixed(2)));
    });
    g+=line(25,237,363,237)+line(195,166,195,237,rule)+text(24,180,'Q',blue,'Q','sphere');
    g+=path('M'+Array.from({length:181},(_,i)=>{
      const t=PI*(i-90)/180;
      return [X(t),Y(Q(t))].join(' ');
    }).join('L'));
    g+=dot(X(a),Y(Q(a)),5,red)+text(46,260,'−90°')+text(195,260,'0°')+text(345,260,'90°');
    picture(270,g,'Five coordinates on a unit circle of the centered space, and the quartic evaluated on that section');
    caption.textContent=deg===0?'Q = 0 at the frame point. The reciprocal diverges here, but its integral in three dimensions is finite.':
      'Q = '+Q(a).toFixed(5)+'. The five coordinates sum to zero and their squares sum to one. Move to 0° to reach a quartic node.';
  }
  function resolve(deg){
    const t=deg*PI/180;
    let g=text(96,27,'At the node')+text(289,27,'After blowup');
    for(const angle of [-50,-25,0,25,50]){
      const a=angle*PI/180, y=130-54*Math.tan(a);
      g+=line(42,260-y,150,y,rule,2)+line(231,y,358,y,rule,2);
    }
    const v=Math.tan(t),y=130-54*v;
    g+=line(42,260-y,150,y,blue,2.5)+dot(96,130,5,red)
       +line(290,55,290,205,red,2)+line(231,y,358,y,blue,2.5)+dot(290,y,5,red)
       +text(96,228,'z = 0')+text(290,228,'r = 0',red)+text(195,268,'η extends across r = 0',blue,'\\eta','residue');
    picture(285,g,'An ordinary double point and a schematic blowup chart. Each line acquires a distinct point on the exceptional set.');
    caption.textContent='Slope '+signed(v.toFixed(2))+'. On the left every line passes through one point. On the right its slope chooses a point on the exceptional set.';
  }
  function lattice(m){
    const X=x=>195+x*47, Y=y=>140-y*21;
    let g=line(24,140,365,140)+line(195,12,195,268);
    for(let i=-3;i<=3;i++)for(let j=-6;j<=6;j++){
      g+=dot(X(i),Y(j),i===m?2.2:1.6,i===m?blue:rule);
    }
    const n=sqrt((90-10*m*m)/3);
    g+=`<ellipse cx="195" cy="140" rx="141" ry="${sqrt(30)*21}" stroke="${blue}" stroke-width="2" fill="none"/>`
       +line(X(m),13,X(m),267,red,1.3,'4 3')+text(378,146,'m',ink,'m','cycle')+text(212,17,'n',ink,'n','cycle');
    for(const i of [-3,3])g+=dot(X(i),Y(0),5,blue,paper)+text(X(i),286,signed(i));
    for(const j of [-n,n])g+=dot(X(m),Y(j),4.5,red);
    picture(295,g,'Only minus three and plus three on the horizontal axis give integer points on the ellipse');
    caption.textContent=n===0?'n = 0. This point gives '+(m<0?'−':'+')+'½ e₆. The two orientations give the same absolute period.':
      'The ellipse requires n ≈ ±'+n.toFixed(3)+'. Neither intersection lies on a lattice point.';
  }
  function primes(index){
    const five=index===0;
    let g=text(195,27,five?'At p = 5':'At every odd p ≠ 5',blue);
    const steps=[five?12:0,five?-6:0,five?-6:0];
    let sum=0;
    const Y=v=>199-11*v;
    g+=line(16,199,376,199);
    steps.forEach((delta,i)=>{
      const x=64+i*130;
      if(i)g+=line(x-104,Y(sum),x-26,Y(sum),soft,1,'4 3');
      g+=line(x,Y(sum),x,Y(sum+delta),delta<0?red:blue,50)
        +text(x,Y(sum+delta/2)+6,delta>0?'+12':signed(delta),delta?paper:ink);
      if(!delta)g+=line(x-25,213,x+25,213,blue,2);
      sum+=delta;
      g+=text(x,238,['5¹²','c₁₃¹²','c₂₅¹²'][i],ink,['','c_{13}','c_{25}'][i],'odd');
    });
    g+=text(195,277,'Valuation of R   0',blue,'R','odd');
    picture(292,g,'Prime valuations of the three factors in the rational ratio, summing to zero');
    caption.textContent=five?'The factor 5¹² contributes +12. Each twelfth power of a comparison factor contributes −6.':'Away from five, each odd valuation already vanishes. The comparison gives no such conclusion at two.';
  }
  function bounds(k){
    const X=v=>195+81*Math.log2(v);
    let g=text(195,25,'R = (d / D)²⁴',blue,'R','bounds')+line(20,91,370,91);
    for(let i=-2;i<=2;i++){
      const x=X(2**i);
      g+=dot(x,91,i===k?7:4,i===k?red:blue)+text(x,73,['¼','½','1','2','4'][i+2]);
    }
    const l=X(.951),r=X(1.068);
    g+=path(`M${l} 82V108L61 172H329L${r} 108V82Z`,blue,1,blue,'fill-opacity=".09"');
    g+=line(61,172,329,172,blue,3)+dot(61,172,4,blue,paper)+dot(329,172,4,blue,paper);
    const one=61+(329-61)*Math.log(1/.951)/Math.log(1.068/.951);
    g+=dot(one,172,5,red)+text(61,197,'0.951')+text(one,197,'1')+text(329,197,'1.068')
      +text(195,241,k===0?'½ < 1 < 2':(k<0?'Too small':'Too large'),k===0?blue:red);
    picture(258,g,'The open interval from 0.951 to 1.068 contains one integer power of two');
    caption.textContent=k===0?'The highlighted power 2⁰ = 1 is the only possibility. Both quantities are positive, so d = D.':
      'The candidate '+2**k+' is outside the certified interval. All powers farther in this direction are excluded as well.';
  }
  function draw(){
    controls.replaceChildren();
    const degrees=v=>signed(v)+'°';
    switch(scene){
      case 'window':slider('Tolerance h',1,50,1,v=>(v/1000).toFixed(3),v=>windowPlot(v/1000));break;
      case 'nodes':nodes(state);break;
      case 'quartic':slider('Angle',-90,90,1,degrees,quartic);break;
      case 'resolve':slider('Direction',-50,50,1,degrees,resolve);break;
      case 'lattice':slider('Integer m',-3,3,1,signed,lattice);break;
      case 'primes':choose(['p = 5','Other odd primes'],primes);break;
      case 'bounds':slider('Exponent k',-2,2,1,signed,bounds);break;
    }
  }
  function show(key,claim,node){
    scene=profile.visuals[key];
    state={window:10,nodes:3,quartic:23,resolve:25,lattice:3,primes:0,bounds:0}[scene];
    const [plate,title,heading,kind,intro,lesson,next]=lessons[scene];
    $('number').textContent=node.number;
    $('page').href=pdf(node.page);$('page').textContent='Paper · p. '+node.page+' ↗';
    $('guideTitle').textContent=title;$('figtitle').textContent=heading;$('kind').textContent=kind;
    for(const a of root.querySelectorAll('.chapters a:not(#indexLink)')){
      if(profile.visuals[a.hash.slice(1)]===scene)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
    $('plate').href=doc+'visual_proof/skewness_visual_proof.pdf#page='+(plate+1);
    $('plate').textContent='Visual guide · plate '+plate;
    $('text').replaceChildren(element('h3',title),element('p',intro),element('p',lesson));
    if(scene==='nodes'){
      const link=element('a','See the four sign rows in the split square →');
      link.href='paper/kuramoto-split-square-barrier/read/#sec:appendix';
      const p=element('p');p.append(link);$('text').append(p);
    }
    if(scene==='bounds'){
      const p=element('p');p.append(jump('node/central-intervals','Verification record →'));$('text').append(p);
    }
    $('text').append(jump(next,lessons[profile.visuals[next]][1]+' →'));
    draw();
  }
  return {show,identify(fn){identify=fn;mark()},save:()=>({scene,state}),restore(s){if(s?.scene===scene){state=s.state;draw()}}};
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
