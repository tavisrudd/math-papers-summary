// compositional-recovery, visual guide plates 1–2. Each live helper can
// serve one request. The three minimal supports here are pairwise disjoint.
(() => {
  const root = document.querySelector('#repair-demo');
  if (!root) return;
  const story = document.querySelector('#repair .story');
  const caption = document.querySelector('#repair figcaption');
  const [lead,task,why,answer] = story.querySelectorAll('.setup, .task, summary, details p');
  const contexts = [
    {
      label:'Storage', prefix:'D', noun:'drive', unit:'', roles:['Copy','Copy','Data','Parity'],
      text:[lead,task,why,answer,caption].map(el=>el.textContent),
      a:11, b:5, y:6, other:3, reference:'data block', mixed:'Parity',
      goal:'Find the bitwise XOR of two missing blocks. Only parity and the companion data block remain at each station.',
      same:'Both parity blocks use the same companion. Its two contributions cancel, leaving the XOR of the missing blocks.',
      different:'The companion blocks differ. Their XOR remains in the result until we read both and remove it.'
    },
    {
      label:'Parcel scales', prefix:'S', noun:'scale', unit:' kg', roles:['Net','Net','Crate','Gross'],
      text:['Two scales weigh a parcel before packing. A third records the empty crate, and a fourth weighs the loaded crate. All readings are in kilograms.',
        'Take both net scales offline. Which two readings still give the parcel’s weight? Switch to storage to see the same pattern of failures.',
        'Why subtraction works',
        'The gross weight includes the parcel and the crate. Subtract the empty crate’s weight to isolate the parcel.',
        'Assume exact weights. Each scale supplies one reading per round, and independent requests cannot share a reading.'],
      a:18,b:11,y:4,other:7,reference:'crate weight',mixed:'Gross',
      goal:'By how much does parcel A outweigh parcel B? At both packing stations the net scales are offline. We can read the loaded and empty crate weights.',
      same:'Equal crate weights cancel. Subtract the two loaded weights directly, without looking up either empty weight.',
      different:'The crates differ. The difference in loaded weights now includes a difference in crate weights. Read both empty weights to correct it.'
    },
    {
      label:'Visitor counters', prefix:'C', noun:'counter', unit:'', roles:['Public','Public','Staff','Total'],
      text:['Two counters track visitors at the public entrance. Another counts staff. The final counter records everyone entering the building.',
        'Turn off the two public counters. Can you still count visitors? Then take the staff counter offline and see what information is lost.',
        'Why the total alone falls short',
        'Everyone enters exactly once, as a visitor or a staff member. Subtracting staff from the total gives the visitor count.',
        'Each counter supplies one report per round. Independent requests cannot share reports.'],
      a:138,b:96,y:12,other:19,reference:'staff count',mixed:'Total',
      goal:'How many more visitors came on day A than on day B? Each day’s reporting station has only the total and staff count available.',
      same:'With the same number of staff each day, subtracting the two totals cancels the staff contribution.',
      different:'Different staffing levels change the totals too. Read both staff counts to separate that change from the change in visitors.'
    }
  ];
  let context = contexts[0];
  const binary = () => context===contexts[0];
  const format = n => binary() ? n.toString(2).padStart(4,'0') : String(n);
  const combine = (a,b) => binary() ? a^b : a+b;
  const difference = (a,b) => binary() ? a^b : a-b;
  const op = () => binary() ? 'XOR' : '−';
  const menu = document.createElement('div');
  menu.className = 'scenarios';
  menu.setAttribute('role','group');
  menu.setAttribute('aria-label','Choose a setting');
  menu.innerHTML = contexts.map(c=>`<button>${c.label}</button>`).join('');
  lead.before(menu);
  const same = document.createElement('input');
  same.type = 'checkbox';
  same.checked = true;
  const compose = document.querySelector('#composition');
  compose.innerHTML = `<p></p><label><span></span></label><div class="pair-cost" aria-live="polite"></div>`;
  compose.querySelector('label').prepend(same);
  const mirror = menu.cloneNode(true);
  compose.prepend(mirror);
  function composeView() {
    const {a,b,y,other,reference,mixed,goal,unit} = context;
    const z = same.checked ? y : other;
    const A = combine(a,y), B = combine(b,z);
    const naive = difference(A,B);
    const total = difference(a,b);
    const equation = (x,y) => `${format(x)} ${op()} ${format(y)} = ${format(difference(x,y))}`;
    compose.querySelector('p').textContent = goal;
    compose.querySelector('label span').textContent = 'Both stations are guaranteed to have the same '+reference;
    const balance = same.checked ? 'Cancels' : 'Must read';
    const station = (name,raw,offset) => `<div class="station">
      <div class="eyebrow">Station ${name}</div>
      <div>${mixed}<b>${format(raw)}${unit}</b></div>
      <div class="${same.checked?'cancel':''}">${reference}<b>${format(offset)}${unit}</b></div>
      <small>${balance} when combined</small></div>`;
    compose.querySelector('.pair-cost').innerHTML = `<div class="station-pair">
      ${station('A',A,y)}${station('B',B,z)}</div>
      <div class="method"><div>Recover each first</div>
      <div><code>${equation(A,y)}<br>${equation(B,z)}<br>${equation(a,b)}</code></div>
      <strong>4 reads</strong></div>
      <div class="method"><div>Combine first</div>
      <div><code>${equation(A,B)}${same.checked?'':`<br>${equation(y,z)}<br>${equation(naive,difference(y,z))}`}</code></div>
      <strong>${same.checked?2:4} reads</strong></div>
      <p><strong>The answer is ${format(total)}${unit}.</strong> ${same.checked?context.same:context.different}</p>`;
  }
  same.onchange = composeView;
  const supports = [[0], [1], [2, 3]];
  root.innerHTML = `
    <style>
      #repair-demo {container-type:inline-size; color:var(--ink)}
      #repair-demo .helpers {display:grid; grid-template-columns:repeat(4,1fr)}
      #repair-demo button {display:grid; justify-items:center; gap:3px; padding:6px 0;
        color:var(--blue); background:transparent; border:1px solid currentColor;
        margin:0 3%; font:clamp(14px,3.3cqw,16px)/1.3 var(--mono)}
      #repair-demo button:focus-visible {outline:2px solid var(--ink); outline-offset:2px}
      #repair-demo button:hover {background:color-mix(in srgb,currentColor 8%,transparent)}
      #repair-demo button b {font:clamp(16px,4.5cqw,24px)/1.45 var(--mono)}
      #repair-demo .drive-label {display:flex;gap:5px;align-items:center;font-size:clamp(12px,3cqw,16px)}
      #repair-demo .drive-label::before {content:"";width:7px;height:7px;border-radius:50%;background:currentColor}
      #repair-demo button[aria-pressed=false] .drive-label::before {background:transparent;outline:1px solid}
      #repair-demo .junction {font:18px/1.2 var(--mono)}
      #repair-demo .junction.target {width:76px;border-radius:0}
      #repair-demo .recovered {text-align:center;margin-bottom:.7em;font:15px var(--mono)}
      #repair-demo .xor {margin-top:1em;text-align:center;font:clamp(14px,3.8cqw,19px) var(--mono);color:var(--blue)}
      #repair-demo button[aria-pressed=false] {color:var(--rust); border-style:dashed}
      #repair-demo button[aria-pressed=false] b {text-decoration:line-through}
      #repair-demo .wires {height:clamp(110px,25cqw,146px);position:relative}
      #repair-demo .wires svg {display:block;width:100%;height:100%;fill:none}
      #repair-demo path {stroke:var(--blue); stroke-width:2;vector-effect:non-scaling-stroke}
      #repair-demo path.off {stroke:var(--muted);stroke-width:1;stroke-dasharray:4 5}
      #repair-demo .junction {position:absolute;transform:translate(-50%,-50%);display:grid;
        place-items:center;background:var(--paper);border-radius:50%;border:2px solid;
        color:var(--blue);left:50%;top:80%;width:44px;height:44px}
      #repair-demo .join {left:75%;top:31%;width:48px;height:36px;font-size:16px}
      #repair-demo .junction.off {color:var(--rust);border-style:dashed}
      #repair-demo .counts {display:flex;justify-content:space-around;gap:.5rem;
        border-block:1px solid var(--rule);padding:.6rem 0;text-align:center;
        font:clamp(14px,3.3cqw,16px)/1.3 var(--mono)}
      #repair-demo .counts b {display:block;font:1.75rem/1.1 "STIX Two Text",serif;color:var(--blue)}
      #repair-demo .explanation {font-size:1.15rem;line-height:1.45;margin:.75rem 0 0}
    </style>
    <div class="helpers" role="group" aria-label="Toggle storage drives">
      ${context.roles.map((role,i) => `<button type="button" aria-pressed="true">
        <span class="drive-label">D${i+1}</span><span>${role}</span><b></b><span>Online</span></button>`).join('')}
    </div>
    <div class="wires" aria-hidden="true">
      <svg viewBox="0 0 400 100" preserveAspectRatio="none">
        <path d="M50 0V80H200"/><path d="M150 0V28L200 80"/>
        <path d="M250 0V31H300"/><path d="M350 0V31H300"/>
        <path d="M300 31V80H200"/>
      </svg>
      <span class="junction join">XOR</span><span class="junction target"></span>
    </div>
    <div role="status" aria-atomic="true">
      <div class="recovered"></div>
      <div class="counts"><span><b></b>Min. reads</span><span><b></b>Parallel requests</span></div>
      <div class="xor"></div>
      <p class="explanation"></p>
    </div>`;
  const buttons = [...root.querySelectorAll('button')];
  const counts = root.querySelectorAll('.counts b');
  const live = buttons.map(() => true);
  function update() {
    const {a:target,y:other,noun} = context;
    const encoded = combine(target,other);
    const inputs = [target,target,other,encoded];
    buttons.forEach((button,i) => {
      const label = context.prefix+(i+1);
      button.children[0].textContent = label;
      button.children[1].textContent = context.roles[i];
      button.children[2].textContent = format(inputs[i]);
      button.setAttribute('aria-label',noun+' '+(i+1)+', '+context.roles[i]+', '+format(inputs[i]));
    });
    root.querySelector('.helpers').setAttribute('aria-label','Toggle each '+noun);
    root.querySelector('.join').textContent = op();
    const routes = supports.filter(route => route.every(i => live[i]));
    const pair = live[2] && live[3];
    const copies = Number(live[0]) + Number(live[1]);
    root.querySelectorAll('path').forEach((path,i) =>
      path.classList.toggle('off', !(i < 2 ? live[i] : pair)));
    root.querySelector('.join').classList.toggle('off', !pair);
    root.querySelector('.target').classList.toggle('off', !routes.length);
    counts[0].textContent = routes.length ? routes[0].length : '—';
    counts[1].textContent = routes.length;
    const result = root.querySelector('.target');
    result.textContent = routes.length ? format(target) : '????';
    root.querySelector('.recovered').textContent = routes.length ? ['Block recovered','Parcel weight (kg)','Visitors'][contexts.indexOf(context)] : 'Unavailable';
    const xor = root.querySelector('.xor');
    xor.hidden = !pair;
    xor.textContent = format(encoded)+' '+op()+' '+format(other)+' = '+format(difference(encoded,other));
    const source = context.prefix;
    const direct = copies === 2 ? `${source}1 and ${source}2 can each serve one request.` :
      `${source}${live[0] ? 1 : 2} can serve one request.`;
    root.querySelector('.explanation').textContent = !routes.length
      ? `Restore ${source}1 or ${source}2, or bring both ${source}3 and ${source}4 online.`
      : !copies ? `The only remaining route uses both ${source}3 and ${source}4.`
      : direct + (pair ? ` ${source}3 and ${source}4 together serve one more.`
                       : ` The fallback requires both ${source}3 and ${source}4.`);
  }
  function select(index) {
    context = contexts[index];
    [lead,task,why,answer,caption].forEach((el,i)=>el.textContent=context.text[i]);
    for (const group of [menu,mirror]) {
      [...group.children].forEach((button,i)=>button.setAttribute('aria-pressed',String(index===i)));
    }
    update();
    composeView();
  }
  for (const group of [menu,mirror]) {
    [...group.children].forEach((button,i)=>button.onclick=()=>select(i));
  }
  buttons.forEach((button,i) => button.addEventListener('click', () => {
    live[i] = !live[i];
    button.setAttribute('aria-pressed', String(live[i]));
    button.lastElementChild.textContent = live[i] ? 'Online' : 'Offline';
    update();
  }));
  select(0);
})();
