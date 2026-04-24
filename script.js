
// 1. ОТОБРАЖЕНИЕ ДАТЫ И ВРЕМЕНИ (Критерий №6)

function showDateTime() {
    const dateElement = document.getElementById('datetime');
    if (dateElement) {
        const now = new Date();
        // Форматируем дату для Казахстана
        const options = { 
            year: 'numeric', month: 'long', day: 'numeric', 
            hour: '2-digit', minute: '2-digit', second: '2-digit' 
        };
        dateElement.innerText = now.toLocaleDateString('ru-RU', options);
    }
}
// Обновляем время каждую секунду
setInterval(showDateTime, 1000);


// 2. СМЕНА ЦВЕТА ФОНА (Критерий №5)

function changeBg() {
    const colors = ['#f4f6f0', '#e9ecef', '#fff3cd', '#d1e7dd', '#f8d7da', '#e2e3e5'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
}


// 3. ВАЛИДАЦИЯ ФОРМЫ (Критерий №2)

function validateForm(event) {
    event.preventDefault(); // Чтобы страница не перезагружалась
    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;
    const errorMsg = document.getElementById('error-message');
    
    if (name.trim().length < 2) {
        errorMsg.innerText = "Ошибка: Имя должно быть не короче 2 символов!";
        return false;
    }
    if (!email.includes('@') || !email.includes('.')) {
        errorMsg.innerText = "Ошибка: Введите корректный Email!";
        return false;
    }
    
    alert("Успешно отправлено! Спасибо, " + name);
    errorMsg.innerText = "";
    event.target.reset(); 
    return true;
}


// 4. СПИСОК ЧТЕНИЯ / TO-DO LIST (Критерий №3)

function addReadingBook() {
    const input = document.getElementById('book-input');
    const list = document.getElementById('reading-list');
    
    if (input.value.trim() === "") {
        alert("Введите название книги!");
        return;
    }

    const li = document.createElement('li');
    li.className = "list-group-item d-flex justify-content-between align-items-center shadow-sm mb-1";
    li.style.cursor = "pointer";
    li.innerHTML = `
        <span>${input.value}</span>
        <button class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">✕</button>
    `;
    
    // Клик на текст зачеркивает книгу (отметка "прочитано")
    li.onclick = function(e) {
        if(e.target.tagName !== 'BUTTON') {
            this.style.textDecoration = this.style.textDecoration === 'line-through' ? 'none' : 'line-through';
            this.classList.toggle('list-group-item-light');
        }
    };
    
    list.appendChild(li);
    input.value = "";
}


// 5. СОРТИРОВКА РЕЙТИНГОВ (Критерий №4)

function sortRatings(order) {
    const inputField = document.getElementById('ratings-input');
    const resultField = document.getElementById('sort-result');
    
    // Превращаем строку в массив чисел
    let arr = inputField.value.split(',').map(item => item.trim()).filter(item => item !== "").map(Number);
    
    if (arr.length === 0 || arr.some(isNaN)) {
        alert("Введите числа через запятую (например: 5, 10, 2)!");
        return;
    }

    if (order === 'asc') {
        arr.sort((a, b) => a - b); // По возрастанию
    } else {
        arr.sort((a, b) => b - a); // По убыванию
    }
    
    resultField.innerText = "Результат: " + arr.join(' → ');
}

// 6 & 7. БОНУС: ИГРА "УГАДАЙ ЧИСЛО" 

let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function guessNumber() {
    const input = document.getElementById('guess-input');
    const message = document.getElementById('guess-message');
    const attemptsDisplay = document.getElementById('guess-attempts');
    const userGuess = parseInt(input.value);

    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        message.innerText = "Введите число от 1 до 100!";
        return;
    }

    attempts++;

    if (userGuess === randomNumber) {
        message.className = "fw-bold text-success";
        message.innerText = `🎉 Победа! Загаданное число: ${randomNumber}`;
        attemptsDisplay.innerText = `Всего попыток: ${attempts}`;
    } else if (userGuess > randomNumber) {
        message.className = "fw-bold text-danger";
        message.innerText = "Меньше! Попробуй еще раз.";
    } else {
        message.className = "fw-bold text-danger";
        message.innerText = "Больше! Попробуй еще раз.";
    }
    
    input.value = ""; 
}

function resetGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    document.getElementById('guess-message').innerText = "Игра сброшена. Новое число загадано!";
    document.getElementById('guess-attempts').innerText = "";
}

// Запускаем часы сразу при загрузке
window.onload = showDateTime;