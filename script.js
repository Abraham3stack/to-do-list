const input = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('todoList');

function addTask() {
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const li = document.createElement('li');

  li.className = "flex justify-between items-center bg-gray-50 p-3 rounded border border-grey-200 group animate-in fade-in duration-300";

  li.innerHTML = `
    <div class="flex items-center gap-2">
      <input type="checkbox" class="cursor-pointer h-4 w-4 rounded border-gray-300">
      <span class="text-grey-700">${taskText}</span>
    </div>
      <button class="delete-btn text-gray-400 hover:text-red-500 font-bold transition">X</button>
  `;


  const checkbox = li.querySelector('input[type="checkbox"]');
  const span = li.querySelector('span');
  checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
      span.classList.add('line-through', 'text-gray-400');
    } else {
      span.classList.remove('line-through', 'text-gray-400');
    }
  });

  const deleteBtn = li.querySelector('.delete-btn');
  deleteBtn.addEventListener('click', () => {
    li.remove();
  });

  list.appendChild(li);

  input.value = "";
  input.focus();
}

addBtn.addEventListener('click', addTask);
input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});