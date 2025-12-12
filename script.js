// script.js
// Works with the HTML structure: forms with data-form and UL with data-list
// Keeps tasks in localStorage keyed by section name

(() => {
  const SECTIONS = ['assignments','study','personal','fun'];

  // Load saved data or initialize
  const loadData = () => {
    const raw = localStorage.getItem('todo-panels');
    return raw ? JSON.parse(raw) : { assignments:[], study:[], personal:[], fun:[] };
  };
  let store = loadData();

  // Save to storage
  const saveData = () => {
    localStorage.setItem('todo-panels', JSON.stringify(store));
  };

  // Render a section
  function renderSection(section) {
    const listEl = document.querySelector(`.task-list[data-list="${section}"]`);
    listEl.innerHTML = '';
    const items = store[section] || [];
    items.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = 'task-item' + (item.done ? ' completed' : '');
      // left: checkbox and text
      const left = document.createElement('div'); left.className = 'left';
      const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = !!item.done;
      cb.addEventListener('change', () => {
        store[section][index].done = cb.checked;
        saveData(); renderSection(section);
      });
      const desc = document.createElement('div'); desc.className = 'task-desc';
      desc.textContent = item.text;
      left.appendChild(cb); left.appendChild(desc);

      // meta: priority and remove
      const meta = document.createElement('div'); meta.className = 'task-meta';
      const pr = document.createElement('span');
      pr.className = 'priority-badge ' + (item.priority === 'high' ? 'priority-high' : item.priority === 'medium' ? 'priority-medium' : 'priority-low');
      pr.textContent = item.priority[0].toUpperCase() + item.priority.slice(1);
      const remove = document.createElement('button'); remove.className='btn-remove'; remove.title='Remove';
      remove.innerHTML = '🗑️';
      remove.addEventListener('click', () => {
        store[section].splice(index,1);
        saveData(); renderSection(section);
      });

      meta.appendChild(pr); meta.appendChild(remove);

      li.appendChild(left); li.appendChild(meta);
      listEl.appendChild(li);
    });
  }

  // Render all
  const renderAll = () => SECTIONS.forEach(renderSection);

  // Wire up forms
  document.querySelectorAll('.add-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const section = form.getAttribute('data-form');
      const input = form.querySelector('input[name="task"]');
      const priority = form.querySelector('select[name="priority"]').value || 'medium';
      const text = input.value.trim();
      if (!text) return;
      store[section] = store[section] || [];
      store[section].push({ text, priority, done:false, created: Date.now() });
      saveData();
      input.value = '';
      renderSection(section);
    });
  });

  // initial render
  renderAll();

  // Optional: seed demo tasks if store empty (so it looks like your screenshot)
  const allEmpty = SECTIONS.every(s => (store[s] || []).length === 0);
  if(allEmpty){
    store.assignments = [
      {text:'Research and outline historical paper on World War II.', priority:'high', done:false},
      {text:'Complete Chapter 5 problem sets.', priority:'medium', done:false},
      {text:'Write a book review for the assigned Literature book.', priority:'low', done:false}
    ];
    store.study = [
      {text:'Review class notes and summarize key concepts.', priority:'high', done:false},
      {text:'Take practice tests for upcoming exams.', priority:'medium', done:false},
      {text:'Collaborate with study group on the physics project.', priority:'low', done:false}
    ];
    store.personal = [
      {text:'Complete a 30-minute workout session.', priority:'medium', done:false},
      {text:'Practice vocabulary for Spanish class.', priority:'low', done:false},
      {text:'Update resume and LinkedIn profile.', priority:'low', done:false}
    ];
    store.fun = [
      {text:'Watch a recommended movie for relaxation.', priority:'high', done:false},
      {text:'Take a short break to play a favorite video game.', priority:'medium', done:false},
      {text:'Enjoy a chapter from a leisure book.', priority:'low', done:false}
    ];
    saveData();
    renderAll();
  }
})();
