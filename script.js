let idCounter = 1;

// Динамический id (для RPA)
const addBtn = document.getElementById('btn_add_12345');
addBtn.id = "btn_add_" + Math.floor(Math.random() * 10000);

// Асинхронная загрузка
setTimeout(() => {
    document.getElementById('form_container').classList.remove('hidden');
}, 1000);

setTimeout(() => {
    document.getElementById('client_table').classList.remove('hidden');
}, 1500);

// Валидация
function validate(showErrors = false) {
    let name = document.getElementById('client_name');
    let email = document.getElementById('email');
    let company = document.getElementById('company');
    let type = document.getElementById('client_type');

    let valid = true;
    let errorMessage = "";

    [name, email, company, type].forEach(el => el.classList.remove('error'));

    if (name.value.length < 3) {
        name.classList.add('error');
        valid = false;
        errorMessage = "Client Name must contain at least 3 characters";
    }

    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        email.classList.add('error');
        valid = false;
        errorMessage = "Invalid email format";
    }

    if (company.value.length < 3) {
        company.classList.add('error');
        valid = false;
        errorMessage = "Company must contain at least 3 characters";
    }

    if (!type.value) {
        type.classList.add('error');
        valid = false;
        errorMessage = "Please select a client type";
    }

    document.getElementById(addBtn.id).disabled = !valid;

    if (!valid && showErrors) {
        showMessage(errorMessage, "red");
    }

    return valid;
}

// Слушатели
document.querySelectorAll('#client_name, #email, #company, #client_type')
    .forEach(el => el.addEventListener('input', () => validate(false)));

// Добавление клиента
function addClient() {
    if (!validate(true)) return;

    let name = document.getElementById('client_name').value;
    let email = document.getElementById('email').value;
    let company = document.getElementById('company').value;
    let type = document.getElementById('client_type').value;

    // Имитация загрузки + добавление строки
    setTimeout(() => {
        let row = document.createElement('tr');
        row.id = "row_" + idCounter;

        row.style.opacity = "0";

        row.innerHTML = `
            <td>${idCounter++}</td>
            <td>${name}</td>
            <td>${email}</td>
            <td>${company}</td>
            <td>${type}</td>
            <td>New</td>
        `;

        document.getElementById('table_body').appendChild(row);

        // Плавное появление (частичная подгрузка)
        setTimeout(() => {
            row.style.transition = "0.5s";
            row.style.opacity = "1";
        }, 100);

    }, 1000);

    // Задержка сообщения об успехе
    setTimeout(() => {
        showMessage("Client successfully added");
    }, 1000);

    // Очистка формы
    document.getElementById('client_name').value = "";
    document.getElementById('email').value = "";
    document.getElementById('company').value = "";
    document.getElementById('client_type').value = "";

    document.getElementById(addBtn.id).disabled = true;
}

// Сообщение
function showMessage(text, color = "green") {
    let msg = document.getElementById('message');
    msg.innerText = text;
    msg.style.color = color;
    msg.style.display = "block";

    setTimeout(() => {
        msg.style.display = "none";
    }, 2500);
}

// Кнопки (две одинаковые — для RPA)
document.getElementById(addBtn.id).onclick = addClient;
document.getElementById('btn_duplicate').onclick = addClient;

