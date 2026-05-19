function updateClock() {
    const clock = document.getElementById('clock');
    if (clock) {
        clock.innerText = new Date().toLocaleTimeString();
    }
}
setInterval(updateClock, 1000);
updateClock();

// Функция для калькулятора(считывание чисел из полей и выичисление итога)
function calculate() {
    // Получаем значения из полей ввода
    const price = document.getElementById('price').value;
    const discount = document.getElementById('discount').value;
    const resultElement = document.getElementById('result');

    // Простая проверка: ввел ли пользователь числа
    if (price > 0 && discount >= 0 && discount <= 100) {
        const finalPrice = price - (price * discount / 100);
        resultElement.innerText = `Итоговая цена: ${finalPrice.toFixed(2)} руб.`; // Округление результата до двух знаков после запятой
    } else {
        resultElement.innerText = "Введите корректные данные!";
        resultElement.style.color = "red";
    }
}

// Функция для добавления задачи
function addTask() {
    const input = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');

    if (input.value.trim() === "") {
        alert("Введите текст задачи!");
        return;
    }

    // Создаем элемент списка li
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${input.value}</span>
        <span class="delete-btn" onclick="this.parentElement.remove()">X</span>
    `;

    // При клике на текст задачи — она будет зачеркиваться
    li.onclick = function(e) {
        if (e.target.tagName !== 'BUTTON' && !e.target.classList.contains('delete-btn')) {
            this.style.textDecoration = this.style.textDecoration === 'line-through' ? 'none' : 'line-through';
        }
    };

    taskList.appendChild(li);
    input.value = ""; // Очищаем поле ввода
}

// 1. База данных вопросов
const myQuestions = [
    { q: "Как расшифровывается HTML?", a: "HyperText Markup Language", options: ["HyperText Markup Language", "High Tech Modern Language", "Hyperlink Text Mode"] },
    { q: "Какой язык делает страницы живыми?", a: "JavaScript", options: ["Java", "JavaScript", "Python"] },
    { q: "Внутри какого тега пишут JS код?", a: "script", options: ["js", "javascript", "script"] },
    { q: "Как называется стиль для всей страницы?", a: "CSS", options: ["CSS", "PHP", "C++"] },
    { q: "Какая компания создала VS Code?", a: "Microsoft", options: ["Google", "Microsoft", "Apple"] },
    { q: "Символ 'id' в CSS?", a: "#", options: [".", "#", "*"] },
    { q: "Какой тег создает ссылку?", a: "a", options: ["link", "href", "a"] },
    { q: "Как вывести сообщение в консоль?", a: "console.log()", options: ["print()", "console.log()", "alert()"] },
    { q: "Является ли Java тем же самым, что и JavaScript?", a: "Нет", options: ["Да", "Нет", "Иногда"] },
    { q: "Какая переменная не меняется?", a: "const", options: ["let", "var", "const"] }
];

// 2. Функция для отрисовки вопросов на странице
function renderQuiz() {
    const container = document.getElementById('quiz-content');
    if (!container) return;

    let html = "";
    myQuestions.forEach((item, index) => {
        html += `<div class="question-block">
            <p><strong>${index + 1}. ${item.q}</strong></p>
            <div class="options-list">`;
        item.options.forEach(opt => {
            html += `<label style="display: block;"><input type="radio" name="question${index}" value="${opt}"> ${opt}</label>`;
        });
        html += `</div></div>`;
    });
    container.innerHTML = html;
}

// 3. Функция проверки результата
function checkBigQuiz() {
    let score = 0;
    myQuestions.forEach((item, index) => {
        const selected = document.querySelector(`input[name="question${index}"]:checked`);
        if (selected && selected.value === item.a) {
            score++;
        }
    });

    const resultDiv = document.getElementById('quiz-result');
    
    // 1. Сначала удаляем класс анимации (чтобы можно было нажать снова)
    resultDiv.classList.remove('animate-result');
    
    // Магия: заставляем браузер "забыть", что класс был удален (хитрый трюк с перерисовкой)
    void resultDiv.offsetWidth; 

    // 2. Пишем текст и красим его
    resultDiv.innerHTML = `Вы набрали ${score} из ${myQuestions.length} баллов!`;
    
    if (score === 10) resultDiv.style.color = "gold";
    else if (score >= 7) resultDiv.style.color = "green";
    else resultDiv.style.color = "red";

    // 3. Добавляем класс анимации обратно
    resultDiv.classList.add('animate-result');
}


