//регистрация 
async function register()
{
    const name = document.getElementById('register-name').value;
    const phone = document.getElementById('register-phone').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('register-confirm').value;

    if(!name || !phone || !email || !password || !confirm)
    {
        showMessage('Заполните все поля', 'error');
        return;
    }
    if(password !== confirm)
    {
        showMessage('Пароли не совпадают', 'error');
        return;
    }

    if(password.length < 5)
    {
        showMessage('Пароль должен содержать минимум 5 символов', 'error');
        return;
    }
    if(password === '12345' || password === '54321' || password === 'qwerty' || password === 'password')
    {
        showMessage('Пароль слишком простой', 'error');
        return;
    }

    try
    {
        //POST означает, что ты не просто спрашиваешь данные, а отправляешь что-то новое (создаешь пользователя).
        //headers: { 'Content-Type': 'application/json' } — «записка» для сервера, сообщающая: «Внутри этой посылки лежит текст в формате JSON, разбери его правильно».
        //body: JSON.stringify({ ... }) — это и есть содержимое посылки.
        // Объект внутри: берет значения из твоих переменных (name, phone, email и т.д.).
        // JSON.stringify: превращает этот объект (понятный JavaScript) в строку (понятную сети), чтобы данные могли «пролезть» по кабелю.
        const response = await fetch('/api/users/register',{
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                username: name,
                number: phone,
                email: email,
                password: password,
                ChechPass: confirm
            })
        });
        const data = await response.json();
        if(data.success)
        {
            showMessage('Регистрация успешна!', 'success')
            setTimeout(() =>
                {
                    location.href = '/html/login.html';
                }, 2000);
        }
        else
        {
            showMessage(data.error || 'Ошибка регистрации', 'error');
        }
    }
    catch(error)
    {
        showMessage('Ошибка сервера', 'error');
    }
}

 // Вход
async function login() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    if (!email || !password) {
        showMessage('Заполните все поля', 'error');
        return;
    }
    
    try {
        const response = await fetch('/api/users/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            localStorage.setItem('user', JSON.stringify(data.user));
            showMessage('Вход выполнен успешно!', 'success');
            setTimeout(() => {
                location.href = '/catalog';
            }, 1500);
        } else {
            showMessage(data.error || 'Неверный email или пароль', 'error');
        }
    } catch (error) {
        showMessage('Ошибка сервера', 'error');
    }
}

// Выход
function logout() {
    localStorage.removeItem('user');
    showMessage('Вы вышли из системы', 'info');
    setTimeout(() => {
        location.href = '/catalog';
    }, 1500);
}

// Показать сообщение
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

// Проверка авторизации (для профиля)
function checkAuth() {
    const user = localStorage.getItem('user');
    if (!user && window.location.pathname.includes('profile')) {
        location.href = '/html/login.html';
    }
}

// Запускаем проверку при загрузке
document.addEventListener('DOMContentLoaded', checkAuth);