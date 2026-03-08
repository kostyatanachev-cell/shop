// document.addEventListener('DOMContentLoaded', ...):
// Это «сигнал старта». Код внутри этой функции запустится только тогда, когда браузер полностью построит HTML-дерево страницы.
// localStorage.getItem('user'):
// localStorage — это маленькая «база данных» прямо внутри твоего браузера. Данные в ней не стираются даже после перезагрузки страницы или закрытия браузера.
// getItem('user') — команда «дай мне то, что лежит под ключом user».
document.addEventListener('DOMContentLoaded', function() {
    const user = localStorage.getItem('user');
    if(!user)
    {
        this.location.href='/html/login.html';
        return;
    }
    //JSON.parse(user) - Она превращает текстовую строку обратно в живой JavaScript-объект.
    const userData = JSON.parse(user);
    document.getElementById('user-info').style.display = 'block';
    document.getElementById('user-name').textContent = userData.username || 'Не указано';
    document.getElementById('user-email').textContent = userData.email || 'Не указано';
    document.getElementById('user-phone').textContent = userData.number || 'Не указано';
});

function logout() {
    localStorage.removeItem('user');
    showMessage('Вы вышли из системы', 'info');
    setTimeout(() => {
        location.href = '/catalog';
    }, 1500);
}

function showMessage(text, type) {
    const message = document.getElementById('message');
    if (message) {
        message.textContent = text;
        message.className = `message ${type}`;
        message.style.display = 'block';
        
        setTimeout(() => {
            message.style.display = 'none';
        }, 3000);
    }
}