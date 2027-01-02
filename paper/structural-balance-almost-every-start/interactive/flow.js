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
'use strict';
// Shared core of the plates. Classic script, so the pages open from disk.
const $=id=>document.getElementById(id), NS='http://www.w3.org/2000/svg';
const el=(tag,attrs,parent,text)=>{const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(text!==undefined)e.textContent=text;parent.append(e);return e};
const set=(e,attrs)=>{for(const k in attrs)e.setAttribute(k,attrs[k])};

// Mathematics. Z is symmetric, hollow, of Frobenius norm one, and C = I + rZ.
const zeros=n=>Array.from({length:n},()=>new Float64Array(n));
function unit(Z){let s=0;for(const a of Z)for(const x of a)s+=x*x;s=Math.sqrt(s);return Z.map(a=>a.map(x=>x/s))}
function randomZ(n){
  const g=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random()),Z=zeros(n);
  for(let i=0;i<n;i++)for(let j=0;j<i;j++)Z[i][j]=Z[j][i]=g();
  return unit(Z);
}
// Cholesky gives both the entropy ½ ln det C and the inverse of C.
function factor(Z,r){
  const n=Z.length,L=zeros(n);let h=0;
  for(let i=0;i<n;i++)for(let j=0;j<=i;j++){
    let s=(i===j?1:0)+r*Z[i][j];
    for(let k=0;k<j;k++)s-=L[i][k]*L[j][k];
    if(i===j){if(!(s>0))return null;L[i][i]=Math.sqrt(s);h+=Math.log(L[i][i])}else L[i][j]=s/L[j][j];
  }
  return {L,h};
}
function inverse(L){
  const n=L.length,M=zeros(n),A=zeros(n);
  for(let c=0;c<n;c++)for(let i=c;i<n;i++){let s=i===c?1:0;for(let k=c;k<i;k++)s-=L[i][k]*M[k][c];M[i][c]=s/L[i][i]}
  for(let i=0;i<n;i++)for(let j=0;j<=i;j++){let s=0;for(let k=i;k<n;k++)s+=M[k][i]*M[k][j];A[i][j]=A[j][i]=s}
  return A;
}
// Gradient on the sphere, divided by r² so that small r runs at a similar speed.
function gradient(Z,r,dir,L){
  const n=Z.length,G=inverse(L);let s=0,q=0;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){G[i][j]=i===j?0:dir*G[i][j]/(r*r);s+=G[i][j]*Z[i][j]}
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){G[i][j]-=s*Z[i][j];q+=G[i][j]**2}
  return {G,size:Math.sqrt(q)};
}
function eigen(Z){ // Jacobi rotations
  const n=Z.length,A=Z.map(a=>Float64Array.from(a)),V=zeros(n);for(let i=0;i<n;i++)V[i][i]=1;
  for(let sweep=0;sweep<30;sweep++){
    let off=0;for(let i=0;i<n;i++)for(let j=0;j<i;j++)off+=A[i][j]**2;
    if(off<1e-22)break;
    for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){
      if(Math.abs(A[p][q])<1e-15)continue;
      const th=(A[q][q]-A[p][p])/(2*A[p][q]),t=(th<0?-1:1)/(Math.abs(th)+Math.sqrt(th*th+1)),c=1/Math.sqrt(t*t+1),s=t*c;
      for(let k=0;k<n;k++){const x=A[k][p],y=A[k][q];A[k][p]=c*x-s*y;A[k][q]=s*x+c*y}
      for(let k=0;k<n;k++){const x=A[p][k],y=A[q][k];A[p][k]=c*x-s*y;A[q][k]=s*x+c*y}
      for(let k=0;k<n;k++){const x=V[k][p],y=V[k][q];V[k][p]=c*x-s*y;V[k][q]=s*x+c*y}
    }
  }
  return Array.from({length:n},(_,i)=>({value:A[i][i],vector:V.map(a=>a[i])})).sort((a,b)=>a.value-b.value);
}
function triads(Z){let bad=0,all=0;const n=Z.length;for(let i=0;i<n;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++){all++;if(Z[i][j]*Z[j][k]*Z[k][i]<0)bad++}return {bad,all}}
function bound(n,r,sign){ // entropy of C = I ± rZ_s
  const a=Math.sqrt((n-1)/n),b=-1/Math.sqrt(n*(n-1));
  return .5*(Math.log(1+sign*r*a)+(n-1)*Math.log(1+sign*r*b));
}


// Power flows: gradient of tr Z^(m+1)/(m+1) on the sphere.
function product(A,B){const n=A.length,C=zeros(n);for(let i=0;i<n;i++)for(let k=0;k<n;k++){const a=A[i][k];if(a)for(let j=0;j<n;j++)C[i][j]+=a*B[k][j]}return C}
function inner(A,B){let s=0;A.forEach((a,i)=>a.forEach((x,j)=>s+=x*B[i][j]));return s}
function combine(A,B,t){return A.map((a,i)=>a.map((x,j)=>x+t*B[i][j]))}
function powerGradient(Z,m){
  let W=Z;for(let k=1;k<m;k++)W=product(W,Z);
  const value=inner(W,Z)/(m+1),n=Z.length;
  // Symmetrize, or rounding lets an antisymmetric part grow.
  const G=zeros(n);for(let i=0;i<n;i++)for(let j=0;j<i;j++)G[i][j]=G[j][i]=(W[i][j]+W[j][i])/2;
  const s=inner(G,Z),D=combine(G,Z,-s);return {G:D,size:Math.sqrt(inner(D,D)),value};
}
function powerFlow(Z,m,span){ // Heun steps over a fixed span of flow time
  const steps=Math.max(1,Math.ceil(span/.05)),d=span/steps;let size=0;
  for(let k=0;k<steps;k++){const g=powerGradient(Z,m);size=g.size;
    const h=powerGradient(unit(combine(Z,g.G,d)),m);Z=unit(combine(combine(Z,g.G,d/2),h.G,d/2))}
  return {Z,size};
}
// 1: balanced, -1: every triad unbalanced, 0: neither. Distance to the nearest two-camp pattern.
function ending(Z){
  for(const d of [1,-1]){const n=Z.length,s=Z[0].map((z,i)=>i===0||d*z>0?1:-1),c=1/Math.sqrt(n*(n-1));
    if(Z.every((a,i)=>a.every((x,j)=>i===j||Math.abs(x-d*s[i]*s[j]*c)<1e-3)))return d}
  return 0;
}
const ring=n=>unit(Array.from({length:n},(_,i)=>Float64Array.from({length:n},(_,j)=>i===j?0:Math.cos(2*Math.PI*(i-j)/n))));
function pentagon(){const S=zeros(6);for(let i=0;i<6;i++)for(let j=0;j<i;j++)S[i][j]=S[j][i]=i<5&&(i-j===1||i-j===4)?1:-1;return unit(S)}
const minus=(x,d=2)=>x.toFixed(d).replace(/^-(0\.?0*)$/,'$1').replace('-','−');

// Page frame: running label, plate links and theme. The theme is kept across plates.
// The public copy sets PUBLIC.
const PUBLIC=true;
const PLATES=[['entropy','Entropy'],['three','Three variables'],['rest','Unstable rest points'],['convex','Convexity'],['race','Four people'],['spread','Sensitivity']];
// Inside a Reader the plate shows only its controls and figures, and follows the Reader's theme.
const EMBED=parent!==window&&new URLSearchParams(location.search).has('embed');
let repaint=()=>{};
function page(name){
  figureType(document.body);
  const root=document.documentElement,h=$('head'),k=PLATES.findIndex(p=>p[0]===name);
  const back=PUBLIC?'<a href="../../">← Structural balance</a>':'INTERACTIVE / STRUCTURAL BALANCE';
  h.innerHTML=`<div class="trail"><span>${back}</span><button id="theme" type="button"></button></div><nav class="plates" aria-label="Plates"></nav>`;
  PLATES.forEach(([key,title],i)=>{const a=document.createElement('a');a.textContent=title;if(i===k)a.setAttribute('aria-current','page');a.href=PUBLIC?`../${key}/`:`${key}.html`;h.querySelector('nav').append(a)});
  const theme=t=>{root.dataset.theme=t;$('theme').textContent=t==='carbon'?'◑ Atlas':'◐ Carbon';repaint()};
  if(EMBED){
    root.classList.add('embed');
    const outer=parent.document.documentElement,follow=()=>theme(outer.dataset.theme==='carbon'?'carbon':'atlas');
    follow();new MutationObserver(follow).observe(outer,{attributes:true,attributeFilter:['data-theme']});
    const main=document.querySelector('main'),pane=frameElement.parentElement;
    const size=()=>{const px=parent.getComputedStyle(pane).fontSize;if(document.body.style.fontSize!==px){document.body.style.fontSize=px;repaint()}};
    size();new parent.ResizeObserver(size).observe(pane);
    new ResizeObserver(()=>parent.postMessage({plateHeight:Math.ceil(main.getBoundingClientRect().height)},location.origin)).observe(main);
    return;
  }
  // The theme choice is shared with the rest of the site.
  let saved;try{saved=localStorage.theme}catch(e){}
  $('theme').onclick=()=>{const t=root.dataset.theme==='carbon'?'atlas':'carbon';try{localStorage.theme=t}catch(e){}theme(t)};
  theme(saved||(matchMedia('(prefers-color-scheme:dark)').matches?'carbon':'atlas'));
}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
