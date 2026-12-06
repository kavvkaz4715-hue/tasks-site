
let tasks = JSON.parse(localStorage.getItem('myTasks')) || [
  {
    title: "Задача 1 #37021 (Пример)",
    text: "Укажите варианты ответов, в которых во всех словах одного ряда пропущена одна и та же буква.\n\n1) с..бачий (лай), ут..пический, обр..зность\n2) песс..мистический, осв..тить (дорогу), экстр..мальный\n3) возр..ждение, др..матургический, ав..нтюрист\n4) разр..дить (обстановку), см..гчить (тон), вы..вленный\n5) разв..твление, ш..птаться, прор..дить (всходы)",
    answer: "45",
    explanation: "1) сОбачий (словарное слово), утОпический (уто́пия), обрАзность (о́браз) — не подходит;\n2) пессИмистический (словарное слово), освЕтить (свет), экстрЕмальный (словарное слово) — не подходит;\n3) возрОждение (ро́ды), дрАматургический (дра́ма), авАнтюрист (словарное слово) — не подходит;\n4) разрЯдить обстановку (разря́дка), смЯгчить тон (мя́гкий), выЯвленный (явь) — подходит;\n5) развЕтвление (ве́тка), шЕптаться (шёпот), прорЕдить всходы (ре́дкий) — подходит."
  }
];

function saveTasks() {
  localStorage.setItem('myTasks', JSON.stringify(tasks));
}

function renderTasks() {
  const list = document.getElementById('tasksList');
  list.innerHTML = '';

  tasks.forEach((task, index) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="task-header">
        <span>${task.title || 'Задание #' + (index + 1)}</span>
        <button class="delete-btn" onclick="deleteTask(${index})">Удалить</button>
      </div>
      <div class="task-text">${task.text}</div>
      <div class="answer-row">
        <input type="text" id="input-${index}" placeholder="Твой ответ">
        <button onclick="checkAnswer(${index})">Проверить</button>
        <button onclick="toggleExplanation(${index})">Ответ и решение</button>
      </div>
      <div id="result-${index}" class="result"></div>
      <div id="exp-${index}" class="explanation"><b>Ответ: ${task.answer}</b>\n${task.explanation || ''}</div>
    `;
    list.appendChild(card);
  });
}

function addTask() {
  const title = document.getElementById('taskTitle').value.trim();
  const text = document.getElementById('taskText').value.trim();
  const answer = document.getElementById('taskAnswer').value.trim();
  const explanation = document.getElementById('taskExplanation').value.trim();

  if (!text || !answer) {
    alert('Вставь хотя бы текст задания и правильный ответ!');
    return;
  }

  tasks.unshift({ title, text, answer, explanation });
  saveTasks();
  renderTasks();

  // Очищаем поля после добавления
  document.getElementById('taskTitle').value = '';
  document.getElementById('taskText').value = '';
  document.getElementById('taskAnswer').value = '';
  document.getElementById('taskExplanation').value = '';
}

function checkAnswer(index) {
  const userAns = document.getElementById(`input-${index}`).value.trim().toLowerCase();
  const rightAns = tasks[index].answer.trim().toLowerCase();
  const resDiv = document.getElementById(`result-${index}`);

  if (userAns === rightAns) {
    resDiv.textContent = 'Верно!';
    resDiv.className = 'result correct';
  } else {
    resDiv.textContent = 'Неверно, попробуй ещё раз.';
    resDiv.className = 'result wrong';
  }
}

function toggleExplanation(index) {
  const expDiv = document.getElementById(`exp-${index}`);
  expDiv.style.display = expDiv.style.display === 'block' ? 'none' : 'block';
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

renderTasks();