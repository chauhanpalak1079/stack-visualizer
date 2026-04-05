/* ══════════════════════════════════════════
   STACK VISUALIZER — app.js (no-scroll build)
   ══════════════════════════════════════════ */

// ── STATE ──
const ARR_MAX = 6;
let arrStack = [];
let arrTop   = -1;
let llStack  = [];
let nodeIdCtr = 1;
let currentMode = 'array';
let currentCodeTab = 'struct';

// ── HELPERS ──
function showMsg(text, type = 'success') {
  const el = document.getElementById('op-msg');
  el.textContent = text;
  el.className = `op-message ${type} visible`;
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('visible'), 3000);
}

function setSteps(steps) {
  const el = document.getElementById('step-content');
  el.innerHTML = steps.map((s, i) =>
    `<span class="sline" style="animation-delay:${i*.06}s">` +
    `<span class="snum ${s.type}">${i+1}</span>${s.text}</span>`
  ).join('');
}

// ── TAB SWITCH ──
function switchTab(mode) {
  currentMode = mode;
  document.querySelectorAll('.mtab').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.mtab').forEach(b => {
    if ((mode === 'array' && b.textContent.includes('Array')) ||
        (mode === 'linked' && b.textContent.includes('Linked')))
      b.classList.add('active');
  });
  document.getElementById('vis-array') .classList.toggle('hidden', mode !== 'array');
  document.getElementById('vis-linked').classList.toggle('hidden', mode !== 'linked');
  document.getElementById('panel-title').textContent =
    mode === 'array' ? 'Array Stack' : 'Linked List Stack';

  // reset meta
  if (mode === 'array') updateArrMeta();
  else updateLLMeta();

  // reload code for new mode
  showCode(currentCodeTab);

  // reset step hint
  document.getElementById('step-content').textContent =
    'Click PUSH, POP or PEEK to see what the C code is doing — step by step!';
}

// ── CODE SNIPPETS ──
const CODE = {
  array: {
    struct: {
      label: 'STRUCT + INIT',
      explain: 'We define a struct with a fixed-size array and a "top" variable. top = -1 means the stack is empty.',
      code:
`<span class="cc">// Stack using Array in C</span>
<span class="ck">#define</span> <span class="cn">MAX 6</span>

<span class="ck">struct</span> <span class="ct">Stack</span> {
    <span class="ct">int</span> arr[MAX];   <span class="cc">// fixed-size array</span>
    <span class="ct">int</span> top;         <span class="cc">// index of top element</span>
};

<span class="ck">void</span> <span class="cf">initStack</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) {
    s->top = <span class="cn">-1</span>;  <span class="cc">// -1 = empty</span>
}

<span class="ct">int</span> <span class="cf">isFull</span> (<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) { <span class="ck">return</span> s->top == MAX-<span class="cn">1</span>; }
<span class="ct">int</span> <span class="cf">isEmpty</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) { <span class="ck">return</span> s->top == <span class="cn">-1</span>;    }`
    },
    push: {
      label: 'PUSH OPERATION',
      explain: 'Check overflow → increment top → store value at arr[top]. Time: O(1).',
      code:
`<span class="ck">void</span> <span class="cf">push</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>, <span class="ct">int</span> val) {

    <span class="cc">// Step 1: Check overflow</span>
    <span class="ck">if</span> (<span class="cf">isFull</span>(s)) {
        <span class="cf">printf</span>(<span class="cs">"Stack Overflow!\\n"</span>);
        <span class="ck">return</span>;
    }

    <span class="cc">// Step 2: Increment top</span>
    s->top++;

    <span class="cc">// Step 3: Store value</span>
    s->arr[s->top] = val;
}`
    },
    pop: {
      label: 'POP OPERATION',
      explain: 'Check underflow → read arr[top] → decrement top. The value stays in memory but is logically gone.',
      code:
`<span class="ct">int</span> <span class="cf">pop</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) {

    <span class="cc">// Step 1: Check underflow</span>
    <span class="ck">if</span> (<span class="cf">isEmpty</span>(s)) {
        <span class="cf">printf</span>(<span class="cs">"Stack Underflow!\\n"</span>);
        <span class="ck">return</span> <span class="cn">-1</span>;
    }

    <span class="cc">// Step 2: Read value</span>
    <span class="ct">int</span> val = s->arr[s->top];

    <span class="cc">// Step 3: Logical remove</span>
    s->top--;

    <span class="ck">return</span> val;
}`
    },
    peek: {
      label: 'PEEK OPERATION',
      explain: 'Return arr[top] without changing top at all. Stack is completely unchanged.',
      code:
`<span class="ct">int</span> <span class="cf">peek</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) {

    <span class="cc">// Step 1: Check empty</span>
    <span class="ck">if</span> (<span class="cf">isEmpty</span>(s)) {
        <span class="cf">printf</span>(<span class="cs">"Stack is Empty!\\n"</span>);
        <span class="ck">return</span> <span class="cn">-1</span>;
    }

    <span class="cc">// Step 2: Return without removing</span>
    <span class="ck">return</span> s->arr[s->top];
    <span class="cc">// top is NOT changed!</span>
}`
    },
    full: {
      label: 'COMPLETE PROGRAM',
      explain: 'Full runnable C program with all stack operations using a fixed-size array.',
      code:
`<span class="ck">#include</span> <span class="cs">&lt;stdio.h&gt;</span>
<span class="ck">#define</span> <span class="cn">MAX 6</span>

<span class="ck">struct</span> <span class="ct">Stack</span> { <span class="ct">int</span> arr[MAX]; <span class="ct">int</span> top; };

<span class="ck">void</span> <span class="cf">initStack</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) { s->top = <span class="cn">-1</span>; }
<span class="ct">int</span>  <span class="cf">isFull</span> (<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) { <span class="ck">return</span> s->top==MAX-<span class="cn">1</span>; }
<span class="ct">int</span>  <span class="cf">isEmpty</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) { <span class="ck">return</span> s->top==<span class="cn">-1</span>;    }

<span class="ck">void</span> <span class="cf">push</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>, <span class="ct">int</span> v) {
    <span class="ck">if</span>(<span class="cf">isFull</span>(s)){ <span class="cf">printf</span>(<span class="cs">"Overflow\\n"</span>); <span class="ck">return</span>; }
    s->arr[++s->top] = v;
}
<span class="ct">int</span> <span class="cf">pop</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) {
    <span class="ck">if</span>(<span class="cf">isEmpty</span>(s)){ <span class="cf">printf</span>(<span class="cs">"Underflow\\n"</span>); <span class="ck">return</span> <span class="cn">-1</span>; }
    <span class="ck">return</span> s->arr[s->top--];
}
<span class="ct">int</span> <span class="cf">peek</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) {
    <span class="ck">if</span>(<span class="cf">isEmpty</span>(s)){ <span class="cf">printf</span>(<span class="cs">"Empty\\n"</span>); <span class="ck">return</span> <span class="cn">-1</span>; }
    <span class="ck">return</span> s->arr[s->top];
}
<span class="ct">int</span> <span class="cf">main</span>() {
    <span class="ct">struct</span> <span class="ct">Stack</span> s; <span class="cf">initStack</span>(&s);
    <span class="cf">push</span>(&s,<span class="cn">10</span>); <span class="cf">push</span>(&s,<span class="cn">20</span>); <span class="cf">push</span>(&s,<span class="cn">30</span>);
    <span class="cf">printf</span>(<span class="cs">"Peek=%d Pop=%d\\n"</span>,<span class="cf">peek</span>(&s),<span class="cf">pop</span>(&s));
    <span class="ck">return</span> <span class="cn">0</span>;
}`
    }
  },

  linked: {
    struct: {
      label: 'NODE STRUCT',
      explain: 'Each node holds data and a *next pointer. "top" is just a pointer — no fixed size limit!',
      code:
`<span class="ck">#include</span> <span class="cs">&lt;stdio.h&gt;</span>
<span class="ck">#include</span> <span class="cs">&lt;stdlib.h&gt;</span>

<span class="cc">// Each node in the linked list</span>
<span class="ck">struct</span> <span class="ct">Node</span> {
    <span class="ct">int</span>           data;  <span class="cc">// value</span>
    <span class="ct">struct</span> <span class="ct">Node</span>  <span class="cp">*next</span>;  <span class="cc">// pointer to next</span>
};

<span class="cc">// top = pointer to the top node</span>
<span class="ct">struct</span> <span class="ct">Node</span> <span class="cp">*top</span> = <span class="cn">NULL</span>;
<span class="cc">// NULL means stack is empty
// No MAX — grows until RAM runs out</span>`
    },
    push: {
      label: 'PUSH OPERATION',
      explain: 'malloc() a new node → set data → point next to old top → move top to new node. O(1).',
      code:
`<span class="ck">void</span> <span class="cf">push</span>(<span class="ct">int</span> val) {

    <span class="cc">// Step 1: Allocate node on heap</span>
    <span class="ct">struct</span> <span class="ct">Node</span> <span class="cp">*n</span> =
        (<span class="ct">struct</span> <span class="ct">Node</span><span class="cp">*</span>)<span class="cf">malloc</span>(
            <span class="ck">sizeof</span>(<span class="ct">struct</span> <span class="ct">Node</span>));

    <span class="cc">// Step 2: Store value</span>
    n->data = val;

    <span class="cc">// Step 3: Link to old top</span>
    n->next = top;

    <span class="cc">// Step 4: Move top to new node</span>
    top = n;
}`
    },
    pop: {
      label: 'POP OPERATION',
      explain: 'Save top → advance top to next → read value → free() old node to avoid memory leak. O(1).',
      code:
`<span class="ct">int</span> <span class="cf">pop</span>() {

    <span class="cc">// Step 1: Check underflow</span>
    <span class="ck">if</span> (top == <span class="cn">NULL</span>) {
        <span class="cf">printf</span>(<span class="cs">"Underflow!\\n"</span>);
        <span class="ck">return</span> <span class="cn">-1</span>;
    }
    <span class="cc">// Step 2: Save top node</span>
    <span class="ct">struct</span> <span class="ct">Node</span> <span class="cp">*tmp</span> = top;
    <span class="ct">int</span> val = tmp->data;

    <span class="cc">// Step 3: Advance top</span>
    top = top->next;

    <span class="cc">// Step 4: Free memory</span>
    <span class="cf">free</span>(tmp);
    <span class="ck">return</span> val;
}`
    },
    peek: {
      label: 'PEEK OPERATION',
      explain: 'Just return top->data. No malloc, no free — read-only. Stack is completely unchanged.',
      code:
`<span class="ct">int</span> <span class="cf">peek</span>() {

    <span class="cc">// Step 1: Check empty</span>
    <span class="ck">if</span> (top == <span class="cn">NULL</span>) {
        <span class="cf">printf</span>(<span class="cs">"Empty!\\n"</span>);
        <span class="ck">return</span> <span class="cn">-1</span>;
    }

    <span class="cc">// Step 2: Return data, don't free</span>
    <span class="ck">return</span> top->data;
    <span class="cc">// No malloc / free needed!</span>
}`
    },
    full: {
      label: 'COMPLETE PROGRAM',
      explain: 'Full runnable C program using a singly linked list. Each node is dynamically heap-allocated.',
      code:
`<span class="ck">#include</span> <span class="cs">&lt;stdio.h&gt;</span>
<span class="ck">#include</span> <span class="cs">&lt;stdlib.h&gt;</span>

<span class="ck">struct</span> <span class="ct">Node</span> { <span class="ct">int</span> data; <span class="ct">struct</span> <span class="ct">Node</span> <span class="cp">*next</span>; };
<span class="ct">struct</span> <span class="ct">Node</span> <span class="cp">*top</span> = <span class="cn">NULL</span>;

<span class="ck">void</span> <span class="cf">push</span>(<span class="ct">int</span> v) {
    <span class="ct">struct</span> <span class="ct">Node</span> <span class="cp">*n</span>=<span class="cf">malloc</span>(<span class="ck">sizeof</span>(<span class="ct">struct</span> <span class="ct">Node</span>));
    n->data=v; n->next=top; top=n;
}
<span class="ct">int</span> <span class="cf">pop</span>() {
    <span class="ck">if</span>(!top){<span class="cf">printf</span>(<span class="cs">"Underflow\\n"</span>);<span class="ck">return</span> <span class="cn">-1</span>;}
    <span class="ct">struct</span> <span class="ct">Node</span> <span class="cp">*t</span>=top; <span class="ct">int</span> v=t->data;
    top=top->next; <span class="cf">free</span>(t); <span class="ck">return</span> v;
}
<span class="ct">int</span> <span class="cf">peek</span>() {
    <span class="ck">if</span>(!top){<span class="cf">printf</span>(<span class="cs">"Empty\\n"</span>);<span class="ck">return</span> <span class="cn">-1</span>;}
    <span class="ck">return</span> top->data;
}
<span class="ck">void</span> <span class="cf">print</span>() {
    <span class="ct">struct</span> <span class="ct">Node</span> <span class="cp">*c</span>=top;
    <span class="ck">while</span>(c){<span class="cf">printf</span>(<span class="cs">"%d->"</span>,c->data);c=c->next;}
    <span class="cf">printf</span>(<span class="cs">"NULL\\n"</span>);
}
<span class="ct">int</span> <span class="cf">main</span>() {
    <span class="cf">push</span>(<span class="cn">10</span>); <span class="cf">push</span>(<span class="cn">20</span>); <span class="cf">push</span>(<span class="cn">30</span>);
    <span class="cf">print</span>();
    <span class="cf">printf</span>(<span class="cs">"Peek=%d Pop=%d\\n"</span>,<span class="cf">peek</span>(),<span class="cf">pop</span>());
    <span class="cf">print</span>();
    <span class="ck">return</span> <span class="cn">0</span>;
}`
    }
  }
};

function showCode(tab) {
  currentCodeTab = tab;
  const c = CODE[currentMode][tab];
  document.getElementById('code-label-bar').textContent = c.label;
  document.getElementById('code-display').innerHTML     = c.code;
  document.getElementById('code-explain').textContent   = c.explain;
  document.querySelectorAll('.ctab').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tab);
  });
}

// ── ARRAY META ──
function updateArrMeta() {
  document.getElementById('meta-top').textContent  = `TOP = ${arrTop}`;
  document.getElementById('meta-size').textContent = `SIZE = ${arrTop+1} / ${ARR_MAX}`;
  document.getElementById('arr-mem-top').textContent = arrTop;
}

// ── RENDER ARRAY ──
function renderArray(hlIdx = -1, animCls = '') {
  const container = document.getElementById('arr-stack');
  const memEl     = document.getElementById('arr-mem');
  container.innerHTML = '';
  memEl.innerHTML = '';

  for (let i = 0; i < ARR_MAX; i++) {
    const slot = document.createElement('div');
    slot.className = 'arr-slot';
    const hasVal = i <= arrTop;
    const isTop  = i === arrTop;
    if (hasVal) slot.classList.add('has-value');
    if (isTop)  slot.classList.add('top-slot');
    if (i === hlIdx && animCls) slot.classList.add(animCls);

    const box = document.createElement('div');
    box.className = 'slot-box';
    box.textContent = hasVal ? arrStack[i] : '';

    const idx = document.createElement('span');
    idx.className = 'slot-idx';
    idx.innerHTML = `arr[${i}]${isTop ? ' <span class="top-ptr">← top</span>' : ''}`;

    slot.appendChild(box);
    slot.appendChild(idx);
    container.appendChild(slot);

    // mem cell
    const mc = document.createElement('div');
    mc.className = 'mem-cell';
    if (hasVal) mc.classList.add('filled');
    if (isTop)  mc.classList.add('top-cell');
    mc.textContent = hasVal ? arrStack[i] : '—';
    memEl.appendChild(mc);
  }
  updateArrMeta();
}

// ── ARRAY OPERATIONS ──
function doPush() {
  if (currentMode === 'array') arrayPush();
  else linkedPush();
}
function doPop() {
  if (currentMode === 'array') arrayPop();
  else linkedPop();
}
function doPeek() {
  if (currentMode === 'array') arrayPeek();
  else linkedPeek();
}
function doReset() {
  if (currentMode === 'array') arrayReset();
  else linkedReset();
}

function getVal() {
  const v = parseInt(document.getElementById('val-input').value);
  if (isNaN(v) || v < 0 || v > 99) { showMsg('⚠️  Enter a number 0–99', 'error'); return null; }
  document.getElementById('val-input').value = '';
  return v;
}

function arrayPush() {
  const val = getVal(); if (val === null) return;
  if (arrTop >= ARR_MAX - 1) {
    showMsg('🚫 Stack Overflow! Array is full', 'error');
    setSteps([
      {type:'push', text:`Tried to push <code>${val}</code> — isFull() → top == MAX-1 → <code>TRUE</code>`},
      {type:'push', text:`<code>printf("Stack Overflow!");</code> — return without pushing`}
    ]);
    showCode('push'); return;
  }
  arrTop++;
  arrStack[arrTop] = val;
  renderArray(arrTop, 'pushing');
  showMsg(`✅ Pushed ${val} → arr[${arrTop}]  |  top = ${arrTop}`, 'success');
  setSteps([
    {type:'push', text:`isFull()? top=${arrTop-1} < MAX-1 → <code>NO</code>, proceed`},
    {type:'push', text:`<code>s->top++</code> → top is now <code>${arrTop}</code>`},
    {type:'push', text:`<code>s->arr[${arrTop}] = ${val}</code> — value stored ✅`}
  ]);
  showCode('push');
}

function arrayPop() {
  if (arrTop < 0) {
    showMsg('🚫 Stack Underflow! Stack is empty', 'error');
    setSteps([
      {type:'pop', text:`isEmpty() → top == -1 → <code>TRUE</code>`},
      {type:'pop', text:`<code>printf("Stack Underflow!");</code> — return -1`}
    ]);
    showCode('pop'); return;
  }
  const val = arrStack[arrTop];
  renderArray(arrTop, 'popping');
  setTimeout(() => {
    arrStack[arrTop] = undefined;
    arrTop--;
    renderArray();
    showMsg(`⬇️  Popped ${val}  |  top = ${arrTop}`, 'success');
  }, 380);
  setSteps([
    {type:'pop', text:`isEmpty()? top=${arrTop} ≥ 0 → <code>NO</code>, proceed`},
    {type:'pop', text:`<code>int val = s->arr[${arrTop}]</code> = <code>${val}</code>`},
    {type:'pop', text:`<code>s->top--</code> → top is now <code>${arrTop-1}</code>`},
    {type:'info', text:`${val} still sits at arr[${arrTop}] in memory — but top no longer points to it`}
  ]);
  showCode('pop');
}

function arrayPeek() {
  if (arrTop < 0) {
    showMsg('🚫 Stack is Empty!', 'error');
    setSteps([{type:'peek', text:`isEmpty() → top == -1 → <code>TRUE</code> → return -1`}]);
    showCode('peek'); return;
  }
  const val = arrStack[arrTop];
  renderArray(arrTop, 'peeking');
  showMsg(`👁  Peek → arr[${arrTop}] = ${val}  (stack unchanged)`, 'info');
  setSteps([
    {type:'peek', text:`isEmpty()? → <code>NO</code>`},
    {type:'peek', text:`<code>return s->arr[s->top]</code> = <code>${val}</code>`},
    {type:'info', text:`top stays at <code>${arrTop}</code> — nothing was modified ✅`}
  ]);
  showCode('peek');
}

function arrayReset() {
  arrStack = []; arrTop = -1;
  renderArray();
  showMsg('↺  Stack reset — top = -1', 'success');
  setSteps([
    {type:'info', text:`<code>initStack(&s)</code> → top = <code>-1</code>`},
    {type:'info', text:`Stack is logically empty (array data still in memory but unreachable)`}
  ]);
}

// ── LL META ──
function updateLLMeta() {
  document.getElementById('meta-top').textContent  =
    `TOP = ${llStack.length ? 'node('+llStack[0].data+')' : 'NULL'}`;
  document.getElementById('meta-size').textContent = `SIZE = ${llStack.length}`;
}

// ── RENDER LINKED LIST ──
function renderLL() {
  const container = document.getElementById('ll-nodes');
  container.innerHTML = '';
  if (llStack.length === 0) {
    container.innerHTML = '<div class="ll-null">NULL</div>';
    document.getElementById('anat-data').textContent = '?';
    document.getElementById('anat-next').textContent = 'NULL';
    updateLLMeta(); return;
  }
  document.getElementById('anat-data').textContent = llStack[0].data;
  document.getElementById('anat-next').textContent =
    llStack.length > 1 ? `→ node(${llStack[1].data})` : 'NULL';

  llStack.forEach((node, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'll-node';
    wrap.id = `llnode-${node.id}`;

    const box = document.createElement('div');
    box.className = 'node-box' + (i === 0 ? ' top-node' : '');

    const dDiv = document.createElement('div');
    dDiv.className = 'node-data';
    dDiv.innerHTML = `<span class="nd-label">data</span><span class="nd-val">${node.data}</span>`;

    const nDiv = document.createElement('div');
    nDiv.className = 'node-next';
    const nv = i < llStack.length-1 ? `→node(${llStack[i+1].data})` : 'NULL';
    nDiv.innerHTML = `<span class="nd-label">*next</span><span class="nd-val">${nv}</span>`;

    box.appendChild(dDiv);
    box.appendChild(nDiv);
    wrap.appendChild(box);

    if (i < llStack.length - 1) {
      const arr = document.createElement('span');
      arr.className = 'node-arr'; arr.textContent = '↓';
      wrap.appendChild(arr);
    }
    container.appendChild(wrap);
  });

  const nullEl = document.createElement('div');
  nullEl.className = 'll-null';
  nullEl.textContent = 'NULL';
  container.appendChild(nullEl);
  updateLLMeta();
}

// ── LL OPERATIONS ──
function linkedPush() {
  const val = getVal(); if (val === null) return;
  llStack.unshift({ id: nodeIdCtr++, data: val });
  renderLL();
  showMsg(`✅ Pushed ${val} → malloc'd new node  |  top → node(${val})`, 'success');
  setSteps([
    {type:'push', text:`<code>malloc(sizeof(struct Node))</code> — new node on heap`},
    {type:'push', text:`<code>n->data = ${val}</code>`},
    {type:'push', text:`<code>n->next = top</code> — new node links to old top`},
    {type:'push', text:`<code>top = n</code> — head pointer moves to new node ✅`}
  ]);
  showCode('push');
}

function linkedPop() {
  if (llStack.length === 0) {
    showMsg('🚫 Stack Underflow! top == NULL', 'error');
    setSteps([{type:'pop', text:`top == NULL → <code>printf("Underflow");</code> → return -1`}]);
    showCode('pop'); return;
  }
  const val = llStack[0].data;
  const rid = llStack[0].id;
  const el  = document.getElementById(`llnode-${rid}`);
  if (el) el.classList.add('removing');
  setTimeout(() => {
    llStack.shift();
    renderLL();
    showMsg(`⬇️  Popped ${val}  |  free(tmp) called  |  top → ${llStack.length ? 'node('+llStack[0].data+')' : 'NULL'}`, 'success');
  }, 370);
  setSteps([
    {type:'pop', text:`top != NULL → proceed`},
    {type:'pop', text:`<code>struct Node *tmp = top</code> — save reference`},
    {type:'pop', text:`<code>int val = tmp->data</code> = <code>${val}</code>`},
    {type:'pop', text:`<code>top = top->next</code> — advance head`},
    {type:'pop', text:`<code>free(tmp)</code> — memory released from heap ♻️`}
  ]);
  showCode('pop');
}

function linkedPeek() {
  if (llStack.length === 0) {
    showMsg('🚫 Stack is Empty! top == NULL', 'error');
    setSteps([{type:'peek', text:`top == NULL → return -1`}]);
    showCode('peek'); return;
  }
  const val = llStack[0].data;
  const topBox = document.querySelector('#ll-nodes .node-box');
  if (topBox) {
    topBox.classList.remove('top-node');
    topBox.classList.add('peek-node');
    setTimeout(() => { topBox.classList.remove('peek-node'); topBox.classList.add('top-node'); }, 800);
  }
  showMsg(`👁  Peek → top->data = ${val}  (no free, stack unchanged)`, 'info');
  setSteps([
    {type:'peek', text:`top != NULL → proceed`},
    {type:'peek', text:`<code>return top->data</code> = <code>${val}</code>`},
    {type:'info', text:`No malloc / free — just reading top->data ✅`}
  ]);
  showCode('peek');
}

function linkedReset() {
  llStack = []; nodeIdCtr = 1;
  renderLL();
  showMsg('↺  Stack reset — top = NULL, all nodes freed', 'success');
  setSteps([
    {type:'info', text:`In real C: loop through nodes calling <code>free()</code> on each`},
    {type:'info', text:`<code>top = NULL</code> — stack is empty again`}
  ]);
}

// ── INIT ──
(function init() {
  renderArray();
  renderLL();
  showCode('struct');

  // wire buttons
  document.getElementById('btn-push') .addEventListener('click', doPush);
  document.getElementById('btn-pop')  .addEventListener('click', doPop);
  document.getElementById('btn-peek') .addEventListener('click', doPeek);
  document.getElementById('btn-reset').addEventListener('click', doReset);

  // code tabs
  document.querySelectorAll('.ctab').forEach(btn => {
    btn.addEventListener('click', () => showCode(btn.dataset.tab));
  });

  // enter key
  document.getElementById('val-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') doPush();
  });
})();
