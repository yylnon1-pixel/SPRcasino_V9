const tg = window.Telegram.WebApp;
tg.expand();

// Инициализация баланса (берем из памяти или ставим 1000)
let balance = parseInt(localStorage.getItem("casino_balance"));
if (isNaN(balance)) {
    balance = 1000;
    localStorage.setItem("casino_balance", balance);
}

// Скрываем кнопку назад в главном меню
tg.BackButton.hide();

const balanceElem = document.getElementById("balance");
const userNameElem = document.querySelector(".profile-name");
const userPhotoElem = document.querySelector(".profile img");

function updateBalanceDisplay() {
    if (balanceElem) {
        balanceElem.textContent = balance + " 💰";
    }
    localStorage.setItem("casino_balance", balance);
}

function initProfile() {
    const user = tg.initDataUnsafe?.user;
    if (user) {
        if (userNameElem) userNameElem.textContent = user.first_name;
        if (userPhotoElem && user.photo_url) {
            userPhotoElem.src = user.photo_url;
        }
    }
    updateBalanceDisplay();
}

function topUp() {
    let amount = prompt("Сумма пополнения:");
    if (amount && !isNaN(amount)) {
        balance += parseInt(amount);
        updateBalanceDisplay();
        tg.HapticFeedback.notificationOccurred('success');
    }
}

function play(game) {
    tg.HapticFeedback.impactOccurred('light');
    if (game === 'wheel') {
        // Переход на страницу колеса
        window.location.href = "wheel.html";
    } else {
        tg.showAlert("Эта игра пока недоступна!");
    }
}

function raffle() {
    tg.showAlert("Розыгрыши будут доступны завтра!");
}

// Запуск приложения
initProfile();