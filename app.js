/* ════════════════════════════════════════════
   STACK VISUALIZER — app.js
   ════════════════════════════════════════════ */

// ──────────────────────────────────────────
// STATE
// ──────────────────────────────────────────
const ARR_MAX = 6;
let arrStack = [];   // values in stack (index 0 = bottom)
let arrTop   = -1;

let llStack  = [];   // [{id, data, next}...]  index 0 = top

// ──────────────────────────────────────────
// UTILITY
// ──────────────────────────────────────────
function showMsg(id, text, type = 'success') {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = `op-message ${type} visible`;
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('visible'), 3200);
}

function setSteps(id, steps) {
  const el = document.getElementById(id);
  el.innerHTML = steps.map((s, i) =>
    `<div class="step-line" style="animation-delay:${i * .08}s">
      <span class="step-num ${s.type}">${i + 1}</span>
      <span>${s.text}</span>
    </div>`
  ).join('');
}

function hl(code, lines) {
  // wrap specific 1-indexed lines in highlight span
  const arr = code.split('\n');
  return arr.map((line, i) =>
    lines.includes(i + 1)
      ? `<span class="line-highlight">${line}</span>`
      : line
  ).join('\n');
}

// ──────────────────────────────────────────
// TAB SWITCHING
// ──────────────────────────────────────────
function switchTab(tab) {
  document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  document.getElementById(`tab-${tab}`).classList.add('active');
  document.querySelectorAll('.pill').forEach(p => {
    if (p.textContent.toLowerCase().includes(tab)) p.classList.add('active');
  });
  // scroll to main
  document.querySelector('main').scrollIntoView({ behavior: 'smooth' });
}

// ──────────────────────────────────────────
// C CODE SNIPPETS
// ──────────────────────────────────────────
const CODE = {
  array: {
    struct: {
      label: 'STRUCT + INIT',
      explain: 'We define a struct with a fixed-size array and a "top" variable. top = -1 means the stack is empty.',
      code: `<span class="cc">// Stack using Array in C</span>
<span class="ck">#define</span> <span class="cn">MAX 6</span>

<span class="ck">struct</span> <span class="ct">Stack</span> {
    <span class="ct">int</span> arr[MAX];   <span class="cc">// fixed-size array</span>
    <span class="ct">int</span> top;         <span class="cc">// index of top element</span>
};

<span class="cc">// Initialize the stack</span>
<span class="ck">void</span> <span class="cf">initStack</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) {
    s->top = <span class="cn">-1</span>;  <span class="cc">// -1 means empty</span>
}

<span class="cc">// Check if stack is full</span>
<span class="ct">int</span> <span class="cf">isFull</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) {
    <span class="ck">return</span> s->top == MAX - <span class="cn">1</span>;
}

<span class="cc">// Check if stack is empty</span>
<span class="ct">int</span> <span class="cf">isEmpty</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) {
    <span class="ck">return</span> s->top == <span class="cn">-1</span>;
}`
    },
    push: {
      label: 'PUSH OPERATION',
      explain: 'PUSH adds an element at the top. First check overflow, then increment top, then store the value at arr[top].',
      code: `<span class="ck">void</span> <span class="cf">push</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>, <span class="ct">int</span> val) {

    <span class="cc">// Step 1: Check for stack overflow</span>
    <span class="ck">if</span> (<span class="cf">isFull</span>(s)) {
        <span class="cf">printf</span>(<span class="cs">"Stack Overflow!\\n"</span>);
        <span class="ck">return</span>;
    }

    <span class="cc">// Step 2: Increment top pointer</span>
    s->top++;

    <span class="cc">// Step 3: Insert value at new top</span>
    s->arr[s->top] = val;

    <span class="cf">printf</span>(<span class="cs">"Pushed %d\\n"</span>, val);
}`
    },
    pop: {
      label: 'POP OPERATION',
      explain: 'POP removes the top element. Check for underflow, read the value, then DECREMENT top (data stays in memory but is now "unreachable").',
      code: `<span class="ct">int</span> <span class="cf">pop</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) {

    <span class="cc">// Step 1: Check for stack underflow</span>
    <span class="ck">if</span> (<span class="cf">isEmpty</span>(s)) {
        <span class="cf">printf</span>(<span class="cs">"Stack Underflow!\\n"</span>);
        <span class="ck">return</span> <span class="cn">-1</span>;
    }

    <span class="cc">// Step 2: Read value at current top</span>
    <span class="ct">int</span> val = s->arr[s->top];

    <span class="cc">// Step 3: Decrement top (logical remove)</span>
    s->top--;

    <span class="ck">return</span> val;
}`
    },
    peek: {
      label: 'PEEK OPERATION',
      explain: 'PEEK just reads arr[top] WITHOUT modifying top. The stack remains unchanged.',
      code: `<span class="ct">int</span> <span class="cf">peek</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) {

    <span class="cc">// Step 1: Check if stack is empty</span>
    <span class="ck">if</span> (<span class="cf">isEmpty</span>(s)) {
        <span class="cf">printf</span>(<span class="cs">"Stack is Empty!\\n"</span>);
        <span class="ck">return</span> <span class="cn">-1</span>;
    }

    <span class="cc">// Step 2: Return value without removing</span>
    <span class="ck">return</span> s->arr[s->top];

    <span class="cc">// top is NOT changed — just reading!</span>
}`
    },
    full: {
      label: 'COMPLETE PROGRAM',
      explain: 'Full runnable C program with all stack operations using an array.',
      code: `<span class="ck">#include</span> <span class="cs">&lt;stdio.h&gt;</span>
<span class="ck">#define</span> <span class="cn">MAX 6</span>

<span class="ck">struct</span> <span class="ct">Stack</span> {
    <span class="ct">int</span> arr[MAX];
    <span class="ct">int</span> top;
};

<span class="ck">void</span> <span class="cf">initStack</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) { s->top = <span class="cn">-1</span>; }
<span class="ct">int</span>  <span class="cf">isFull</span> (<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) { <span class="ck">return</span> s->top == MAX-<span class="cn">1</span>; }
<span class="ct">int</span>  <span class="cf">isEmpty</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) { <span class="ck">return</span> s->top == <span class="cn">-1</span>; }

<span class="ck">void</span> <span class="cf">push</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>, <span class="ct">int</span> val) {
    <span class="ck">if</span> (<span class="cf">isFull</span>(s))  { <span class="cf">printf</span>(<span class="cs">"Overflow!\\n"</span>); <span class="ck">return</span>; }
    s->arr[++s->top] = val;
    <span class="cf">printf</span>(<span class="cs">"Pushed: %d\\n"</span>, val);
}

<span class="ct">int</span> <span class="cf">pop</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) {
    <span class="ck">if</span> (<span class="cf">isEmpty</span>(s)) { <span class="cf">printf</span>(<span class="cs">"Underflow!\\n"</span>); <span class="ck">return</span> <span class="cn">-1</span>; }
    <span class="ck">return</span> s->arr[s->top--];
}

<span class="ct">int</span> <span class="cf">peek</span>(<span class="ct">struct</span> <span class="ct">Stack</span> <span class="cp">*s</span>) {
    <span class="ck">if</span> (<span class="cf">isEmpty</span>(s)) { <span class="cf">printf</span>(<span class="cs">"Empty!\\n"</span>); <span class="ck">return</span> <span class="cn">-1</span>; }
    <span class="ck">return</span> s->arr[s->top];
}

<span class="ct">int</span> <span class="cf">main</span>() {
    <span class="ct">struct</span> <span class="ct">Stack</span> s;
    <span class="cf">initStack</span>(&s);
    <span class="cf">push</span>(&s, <span class="cn">10</span>);
    <span class="cf">push</span>(&s, <span class="cn">20</span>);
    <span class="cf">push</span>(&s, <span class="cn">30</span>);
    <span class="cf">printf</span>(<span class="cs">"Peek: %d\\n"</span>, <span class="cf">peek</span>(&s));
    <span class="cf">printf</span>(<span class="cs">"Pop:  %d\\n"</span>, <span class="cf">pop</span>(&s));
    <span class="ck">return</span> <span class="cn">0</span>;
}`
    }
  },

  linked: {
    struct: {
      label: 'NODE STRUCT',
      explain: 'Each node holds data and a pointer to the next node. "top" is just a pointer to the first node — no fixed size needed!',
      code: `<span class="ck">#include</span> <span class="cs">&lt;stdio.h&gt;</span>
<span class="ck">#include</span> <span class="cs">&lt;stdlib.h&gt;</span>

<span class="cc">// Each node in the linked list</span>
<span class="ck">struct</span> <span class="ct">Node</span> {
    <span class="ct">int</span>            data;  <span class="cc">// actual value</span>
    <span class="ct">struct</span> <span class="ct">Node</span><span class="cp">   *next</span>;  <span class="cc">// pointer to next node</span>
};

<span class="cc">// Stack = just a pointer to the top node</span>
<span class="ct">struct</span> <span class="ct">Node</span> <span class="cp">*top</span> = <span class="cn">NULL</span>;

<span class="cc">// NULL means the stack is empty!
// No size limit — grows until RAM runs out</span>`
    },
    push: {
      label: 'PUSH OPERATION',
      explain: 'PUSH: allocate a new node with malloc(), set its data, point its next to the old top, then move top to the new node.',
      code: `<span class="ck">void</span> <span class="cf">push</span>(<span class="ct">int</span> val) {

    <span class="cc">// Step 1: Create a new node on the heap</span>
    <span class="ct">struct</span> <span class="ct">Node</span> <span class="cp">*newNode</span> =
        (<span class="ct">struct</span> <span class="ct">Node</span><span class="cp">*</span>) <span class="cf">malloc</span>(
            <span class="ck">sizeof</span>(<span class="ct">struct</span> <span class="ct">Node</span>)
        );

    <span class="cc">// Step 2: Store the value</span>
    newNode->data = val;

    <span class="cc">// Step 3: New node points to old top</span>
    newNode->next = top;

    <span class="cc">// Step 4: Move top to new node</span>
    top = newNode;

    <span class="cf">printf</span>(<span class="cs">"Pushed %d\\n"</span>, val);
}`
    },
    pop: {
      label: 'POP OPERATION',
      explain: 'POP: save the top node, advance top to next, read the value, then free() the old node to prevent memory leaks.',
      code: `<span class="ct">int</span> <span class="cf">pop</span>() {

    <span class="cc">// Step 1: Check for underflow</span>
    <span class="ck">if</span> (top == <span class="cn">NULL</span>) {
        <span class="cf">printf</span>(<span class="cs">"Stack Underflow!\\n"</span>);
        <span class="ck">return</span> <span class="cn">-1</span>;
    }

    <span class="cc">// Step 2: Remember the top node</span>
    <span class="ct">struct</span> <span class="ct">Node</span> <span class="cp">*temp</span> = top;
    <span class="ct">int</span> val = temp->data;

    <span class="cc">// Step 3: Advance top to next node</span>
    top = top->next;

    <span class="cc">// Step 4: Free memory (no memory leak!)</span>
    <span class="cf">free</span>(temp);

    <span class="ck">return</span> val;
}`
    },
    peek: {
      label: 'PEEK OPERATION',
      explain: 'PEEK simply returns top->data. No allocation, no free — just read the data field of the current top node.',
      code: `<span class="ct">int</span> <span class="cf">peek</span>() {

    <span class="cc">// Step 1: Check if empty</span>
    <span class="ck">if</span> (top == <span class="cn">NULL</span>) {
        <span class="cf">printf</span>(<span class="cs">"Stack is Empty!\\n"</span>);
        <span class="ck">return</span> <span class="cn">-1</span>;
    }

    <span class="cc">// Step 2: Return data without freeing</span>
    <span class="ck">return</span> top->data;

    <span class="cc">// No malloc/free needed — just read!</span>
}`
    },
    full: {
      label: 'COMPLETE PROGRAM',
      explain: 'Full runnable C program using a singly linked list for the stack. Each node is heap-allocated.',
      code: `<span class="ck">#include</span> <span class="cs">&lt;stdio.h&gt;</span>
<span class="ck">#include</span> <span class="cs">&lt;stdlib.h&gt;</span>

<span class="ck">struct</span> <span class="ct">Node</span> {
    <span class="ct">int</span>           data;
    <span class="ct">struct</span> <span class="ct">Node</span>  <span class="cp">*next</span>;
};

<span class="ct">struct</span> <span class="ct">Node</span> <span class="cp">*top</span> = <span class="cn">NULL</span>;

<span class="ck">void</span> <span class="cf">push</span>(<span class="ct">int</span> val) {
    <span class="ct">struct</span> <span class="ct">Node</span> <span class="cp">*n</span> = <span class="cf">malloc</span>(<span class="ck">sizeof</span>(<span class="ct">struct</span> <span class="ct">Node</span>));
    n->data = val;
    n->next = top;
    top = n;
    <span class="cf">printf</span>(<span class="cs">"Pushed %d\\n"</span>, val);
}

<span class="ct">int</span> <span class="cf">pop</span>() {
    <span class="ck">if</span> (!top) { <span class="cf">printf</span>(<span class="cs">"Underflow\\n"</span>); <span class="ck">return</span> <span class="cn">-1</span>; }
    <span class="ct">struct</span> <span class="ct">Node</span> <span class="cp">*tmp</span> = top;
    <span class="ct">int</span> val = tmp->data;
    top = top->next;
    <span class="cf">free</span>(tmp);
    <span class="ck">return</span> val;
}

<span class="ct">int</span> <span class="cf">peek</span>() {
    <span class="ck">if</span> (!top) { <span class="cf">printf</span>(<span class="cs">"Empty\\n"</span>); <span class="ck">return</span> <span class="cn">-1</span>; }
    <span class="ck">return</span> top->data;
}

<span class="ck">void</span> <span class="cf">printStack</span>() {
    <span class="ct">struct</span> <span class="ct">Node</span> <span class="cp">*cur</span> = top;
    <span class="cf">printf</span>(<span class="cs">"Stack: "</span>);
    <span class="ck">while</span> (cur) {
        <span class="cf">printf</span>(<span class="cs">"%d → "</span>, cur->data);
        cur = cur->next;
    }
    <span class="cf">printf</span>(<span class="cs">"NULL\\n"</span>);
}

<span class="ct">int</span> <span class="cf">main</span>() {
    <span class="cf">push</span>(<span class="cn">10</span>);
    <span class="cf">push</span>(<span class="cn">20</span>);
    <span class="cf">push</span>(<span class="cn">30</span>);
    <span class="cf">printStack</span>();
    <span class="cf">printf</span>(<span class="cs">"Peek: %d\\n"</span>, <span class="cf">peek</span>());
    <span class="cf">printf</span>(<span class="cs">"Pop:  %d\\n"</span>, <span class="cf">pop</span>());
    <span class="cf">printStack</span>();
    <span class="ck">return</span> <span class="cn">0</span>;
}`
    }
  }
};

// ──────────────────────────────────────────
// CODE PANEL DISPLAY
// ──────────────────────────────────────────
let currentCodeTab = { array: 'struct', linked: 'struct' };

function showCode(mode, tab) {
  currentCodeTab[mode] = tab;
  const key = mode === 'array' ? 'arr' : 'll';
  const c   = CODE[mode][tab];

  // Update tab active state
  const panel = document.getElementById(`tab-${mode}`);
  panel.querySelectorAll('.ctab').forEach(ct => ct.classList.remove('active'));
  panel.querySelectorAll('.ctab').forEach(ct => {
    if (ct.textContent.trim().toLowerCase().includes(tab.toLowerCase().replace('full','full')))
      ct.classList.add('active');
  });

  document.getElementById(`${key}-code-label`).textContent   = c.label;
  document.getElementById(`${key}-code-display`).innerHTML   = c.code;
  document.getElementById(`${key}-code-explain`).textContent = c.explain;
}

function highlightCodeLines(mode, lines) {
  const key = mode === 'array' ? 'arr' : 'll';
  const tab = currentCodeTab[mode];
  const raw = CODE[mode][tab].code;
  // Strip existing highlight spans for line counting
  const plain = raw.replace(/<span class="line-highlight">(.*?)<\/span>/gs, '$1');
  const arr = plain.split('\n');
  const out = arr.map((line, i) =>
    lines.includes(i + 1)
      ? `<span class="line-highlight">${line}</span>`
      : line
  ).join('\n');
  document.getElementById(`${key}-code-display`).innerHTML = out;
}

// ──────────────────────────────────────────
// ARRAY STACK RENDER
// ──────────────────────────────────────────
function renderArrayStack(highlightIdx = -1, animClass = '') {
  const container = document.getElementById('arr-stack-container');
  const mem       = document.getElementById('arr-mem');

  // Build slots top→bottom (visual: index 0 at bottom via flex-column-reverse)
  container.innerHTML = '';
  for (let i = 0; i < ARR_MAX; i++) {
    const slot = document.createElement('div');
    slot.className = 'arr-slot';

    const isTop    = i === arrTop;
    const hasValue = i <= arrTop;
    const isHighlight = i === highlightIdx;

    slot.classList.toggle('has-value', hasValue);
    slot.classList.toggle('top-slot', isTop);
    if (isHighlight && animClass) slot.classList.add(animClass);

    // Index label + top pointer
    const idxLabel = document.createElement('span');
    idxLabel.className = 'slot-index';
    idxLabel.innerHTML = `arr[${i}]${isTop ? ' <span class="top-pointer">← top</span>' : ''}`;

    // Box
    const box = document.createElement('div');
    box.className = 'slot-box';
    box.textContent = hasValue ? arrStack[i] : '';

    slot.appendChild(box);
    slot.appendChild(idxLabel);
    container.appendChild(slot);
  }

  // Memory diagram
  mem.innerHTML = '';
  for (let i = 0; i < ARR_MAX; i++) {
    const cell = document.createElement('div');
    cell.className = 'mem-cell';
    if (i <= arrTop) cell.classList.add('filled');
    if (i === arrTop) cell.classList.add('top-cell');
    cell.textContent = i <= arrTop ? arrStack[i] : '—';
    mem.appendChild(cell);
  }

  // Meta
  document.getElementById('arr-top-val').textContent  = arrTop;
  document.getElementById('arr-size-val').textContent = arrTop + 1;
  document.getElementById('arr-mem-top-val').textContent = arrTop;
}

// ──────────────────────────────────────────
// ARRAY OPERATIONS
// ──────────────────────────────────────────
function arrayPush() {
  const input = document.getElementById('arr-input');
  const val   = parseInt(input.value);
  if (isNaN(val) || val < 0 || val > 99) {
    showMsg('arr-msg', '⚠️  Enter a number 0–99', 'error');
    return;
  }

  if (arrTop >= ARR_MAX - 1) {
    showMsg('arr-msg', '🚫 Stack Overflow! top == MAX-1, cannot push', 'error');
    setSteps('arr-step-content', [
      { type: 'push', text: `Tried to push <code>${val}</code> — but isFull() returned 1!` },
      { type: 'push', text: `top is already at index <code>${arrTop}</code> (MAX-1 = ${ARR_MAX - 1})` },
      { type: 'push', text: `In C: <code>printf("Stack Overflow!");</code> and return` }
    ]);
    showCode('array', 'push');
    return;
  }

  arrTop++;
  arrStack[arrTop] = val;
  input.value = '';

  renderArrayStack(arrTop, 'pushing');
  showMsg('arr-msg', `✅  Pushed ${val} → arr[${arrTop}] | top is now ${arrTop}`, 'success');

  setSteps('arr-step-content', [
    { type: 'push', text: `Call <code>push(&s, ${val})</code>` },
    { type: 'push', text: `isFull() check: top == MAX-1? → <code>NO</code>, we can proceed` },
    { type: 'push', text: `Increment top: <code>s->top++</code> → top is now <code>${arrTop}</code>` },
    { type: 'push', text: `Store value: <code>s->arr[${arrTop}] = ${val}</code>` },
    { type: 'info', text: `Memory: arr[${arrTop}] now holds <code>${val}</code> ✅` }
  ]);
  showCode('array', 'push');
}

function arrayPop() {
  if (arrTop < 0) {
    showMsg('arr-msg', '🚫 Stack Underflow! Stack is empty', 'error');
    setSteps('arr-step-content', [
      { type: 'pop', text: `Called <code>pop()</code> on an empty stack` },
      { type: 'pop', text: `isEmpty() → top == -1 → <code>TRUE</code>` },
      { type: 'pop', text: `In C: <code>printf("Stack Underflow!");</code> and return -1` }
    ]);
    showCode('array', 'pop');
    return;
  }

  const val = arrStack[arrTop];

  // Animate pop BEFORE removing
  renderArrayStack(arrTop, 'popping');

  setTimeout(() => {
    arrStack[arrTop] = undefined;
    arrTop--;
    renderArrayStack();
    showMsg('arr-msg', `⬇️  Popped ${val} from arr[${arrTop + 1}] | top is now ${arrTop}`, 'success');
  }, 400);

  setSteps('arr-step-content', [
    { type: 'pop', text: `Call <code>pop(&s)</code>` },
    { type: 'pop', text: `isEmpty() check: top == -1? → <code>NO</code>, proceed` },
    { type: 'pop', text: `Read value: <code>int val = s->arr[s->top]</code> = <code>${val}</code>` },
    { type: 'pop', text: `Decrement top: <code>s->top--</code> → top is now <code>${arrTop - 1}</code>` },
    { type: 'info', text: `⚠️ Note: ${val} still sits in memory at arr[${arrTop}], but top no longer points to it — it's logically removed!` }
  ]);
  showCode('array', 'pop');
}

function arrayPeek() {
  if (arrTop < 0) {
    showMsg('arr-msg', '🚫 Stack is Empty! Nothing to peek', 'error');
    setSteps('arr-step-content', [
      { type: 'peek', text: `Called <code>peek()</code> on an empty stack` },
      { type: 'peek', text: `isEmpty() → top == -1 → <code>TRUE</code> → return -1` }
    ]);
    showCode('array', 'peek');
    return;
  }

  const val = arrStack[arrTop];
  renderArrayStack(arrTop, 'peeking');

  showMsg('arr-msg', `👁  Peek → arr[${arrTop}] = ${val} (stack unchanged)`, 'info');
  setSteps('arr-step-content', [
    { type: 'peek', text: `Call <code>peek(&s)</code>` },
    { type: 'peek', text: `isEmpty() → <code>FALSE</code>, stack has elements` },
    { type: 'peek', text: `Read: <code>return s->arr[s->top]</code> = <code>${val}</code>` },
    { type: 'info', text: `top is <code>${arrTop}</code> — top did NOT change. Stack is intact! ✅` }
  ]);
  showCode('array', 'peek');
}

function arrayReset() {
  arrStack = [];
  arrTop   = -1;
  renderArrayStack();
  showMsg('arr-msg', '↺  Stack reset — top = -1', 'success');
  setSteps('arr-step-content', [
    { type: 'info', text: `<code>initStack(&s)</code> called — top set to <code>-1</code>` },
    { type: 'info', text: `Stack is now empty. Existing data in array is now unreachable.` }
  ]);
}

// ──────────────────────────────────────────
// LINKED LIST RENDER
// ──────────────────────────────────────────
function renderLinkedList(animTopClass = '') {
  const container = document.getElementById('ll-nodes-container');
  container.innerHTML = '';

  if (llStack.length === 0) {
    container.innerHTML = '<div class="ll-null">NULL</div>';
    document.getElementById('ll-top-label').textContent = 'NULL';
    document.getElementById('ll-size-val').textContent  = 0;
    document.getElementById('anatomy-data').textContent = '?';
    document.getElementById('anatomy-next').textContent = 'NULL';
    return;
  }

  document.getElementById('ll-size-val').textContent  = llStack.length;
  document.getElementById('ll-top-label').textContent = `addr of node(${llStack[0].data})`;
  document.getElementById('anatomy-data').textContent = llStack[0].data;
  document.getElementById('anatomy-next').textContent = llStack.length > 1 ? `→ node(${llStack[1].data})` : 'NULL';

  llStack.forEach((node, i) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'll-node';
    wrapper.id = `ll-node-${node.id}`;

    const box = document.createElement('div');
    box.className = 'node-box';
    if (i === 0) {
      if (animTopClass) box.classList.add(animTopClass);
      else box.classList.add('top-node');
    }

    const dataDiv = document.createElement('div');
    dataDiv.className = 'node-data';
    dataDiv.innerHTML = `<span class="nd-label">data</span><span class="nd-val">${node.data}</span>`;

    const nextDiv = document.createElement('div');
    nextDiv.className = 'node-next';
    const nextVal = i < llStack.length - 1 ? `→ node(${llStack[i+1].data})` : 'NULL';
    nextDiv.innerHTML = `<span class="nd-label">*next</span><span class="nd-val">${nextVal}</span>`;

    box.appendChild(dataDiv);
    box.appendChild(nextDiv);
    wrapper.appendChild(box);

    if (i < llStack.length - 1) {
      const arrow = document.createElement('span');
      arrow.className = 'node-arrow';
      arrow.textContent = '↓';
      wrapper.appendChild(arrow);
    } else {
      const nullDiv = document.createElement('span');
      nullDiv.className = 'node-arrow';
      nullDiv.style.color = 'var(--text-dim)';
      nullDiv.textContent = '↓';
      wrapper.appendChild(nullDiv);
    }

    container.appendChild(wrapper);
  });

  // Add final null
  const nullEl = document.createElement('div');
  nullEl.className = 'll-null';
  nullEl.textContent = 'NULL';
  container.appendChild(nullEl);

  document.getElementById('ll-top-label').textContent =
    llStack.length ? `→ node(${llStack[0].data})` : 'NULL';
}

// ──────────────────────────────────────────
// LINKED LIST OPERATIONS
// ──────────────────────────────────────────
let nodeIdCounter = 1;

function linkedPush() {
  const input = document.getElementById('ll-input');
  const val   = parseInt(input.value);
  if (isNaN(val) || val < 0 || val > 99) {
    showMsg('ll-msg', '⚠️  Enter a number 0–99', 'error');
    return;
  }

  const newNode = { id: nodeIdCounter++, data: val };
  llStack.unshift(newNode); // prepend = new top
  input.value = '';

  renderLinkedList('top-node');
  showMsg('ll-msg', `✅  Pushed ${val} → new node malloc'd | top → node(${val})`, 'success');

  setSteps('ll-step-content', [
    { type: 'push', text: `Call <code>push(${val})</code>` },
    { type: 'push', text: `<code>malloc(sizeof(struct Node))</code> — allocate new node on the heap` },
    { type: 'push', text: `<code>newNode->data = ${val}</code> — store value` },
    { type: 'push', text: `<code>newNode->next = top</code> — new node points to old top` },
    { type: 'push', text: `<code>top = newNode</code> — head pointer moves to new node` },
    { type: 'info', text: `No size limit! Nodes live on the heap until free()'d ✅` }
  ]);
  showCode('linked', 'push');
}

function linkedPop() {
  if (llStack.length === 0) {
    showMsg('ll-msg', '🚫 Stack Underflow! top == NULL', 'error');
    setSteps('ll-step-content', [
      { type: 'pop', text: `Called <code>pop()</code> but top is <code>NULL</code>` },
      { type: 'pop', text: `Return -1 (underflow)` }
    ]);
    showCode('linked', 'pop');
    return;
  }

  const val = llStack[0].data;
  const removedId = llStack[0].id;

  // Animate removal
  const nodeEl = document.getElementById(`ll-node-${removedId}`);
  if (nodeEl) nodeEl.classList.add('removing');

  setTimeout(() => {
    llStack.shift();
    renderLinkedList();
    showMsg('ll-msg', `⬇️  Popped ${val} | free(temp) called | top → ${llStack.length ? 'node('+llStack[0].data+')' : 'NULL'}`, 'success');
  }, 400);

  setSteps('ll-step-content', [
    { type: 'pop', text: `Call <code>pop()</code>` },
    { type: 'pop', text: `top != NULL → proceed` },
    { type: 'pop', text: `<code>struct Node *temp = top</code> — save reference to top node` },
    { type: 'pop', text: `<code>int val = temp->data</code> = <code>${val}</code>` },
    { type: 'pop', text: `<code>top = top->next</code> — advance head pointer` },
    { type: 'pop', text: `<code>free(temp)</code> — deallocate the old node from heap ♻️` },
    { type: 'info', text: `Unlike array pop, memory is actually freed — no leak! ✅` }
  ]);
  showCode('linked', 'pop');
}

function linkedPeek() {
  if (llStack.length === 0) {
    showMsg('ll-msg', '🚫 Stack is Empty! top == NULL', 'error');
    setSteps('ll-step-content', [
      { type: 'peek', text: `Called <code>peek()</code> but top is <code>NULL</code>` },
      { type: 'peek', text: `Return -1` }
    ]);
    showCode('linked', 'peek');
    return;
  }

  const val = llStack[0].data;

  // Temporarily add peek class
  renderLinkedList();
  const topBox = document.querySelector('#ll-nodes-container .node-box');
  if (topBox) {
    topBox.classList.remove('top-node');
    topBox.classList.add('peek-node');
    setTimeout(() => {
      topBox.classList.remove('peek-node');
      topBox.classList.add('top-node');
    }, 900);
  }

  showMsg('ll-msg', `👁  Peek → top->data = ${val} (no free, no change)`, 'info');
  setSteps('ll-step-content', [
    { type: 'peek', text: `Call <code>peek()</code>` },
    { type: 'peek', text: `top != NULL → <code>TRUE</code>, proceed` },
    { type: 'peek', text: `<code>return top->data</code> = <code>${val}</code>` },
    { type: 'info', text: `No malloc(), no free() — just reading top->data pointer. Stack unchanged! ✅` }
  ]);
  showCode('linked', 'peek');
}

function linkedReset() {
  llStack      = [];
  nodeIdCounter = 1;
  renderLinkedList();
  showMsg('ll-msg', '↺  Stack reset — top = NULL, all nodes freed', 'success');
  setSteps('ll-step-content', [
    { type: 'info', text: `In real C you'd loop through nodes calling <code>free()</code> on each` },
    { type: 'info', text: `<code>top = NULL</code> — stack is empty again` }
  ]);
}

// ──────────────────────────────────────────
// INIT
// ──────────────────────────────────────────
(function init() {
  // Render initial empty states
  renderArrayStack();
  renderLinkedList();

  // Load default code snippets
  showCode('array', 'struct');
  showCode('linked', 'struct');

  // Wire code tab buttons
  document.querySelectorAll('#tab-array .ctab').forEach((btn, i) => {
    const tabs = ['struct', 'push', 'pop', 'peek', 'full'];
    btn.addEventListener('click', () => showCode('array', tabs[i]));
  });
  document.querySelectorAll('#tab-linked .ctab').forEach((btn, i) => {
    const tabs = ['struct', 'push', 'pop', 'peek', 'full'];
    btn.addEventListener('click', () => showCode('linked', tabs[i]));
  });

  // Enter key support
  document.getElementById('arr-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') arrayPush();
  });
  document.getElementById('ll-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') linkedPush();
  });
})();
