const express = require('express');
const { engine } = require('express-handlebars');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

app.engine('hbs', engine({
    extname: 'hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views/layouts'),
    partialsDir: path.join(__dirname, 'views/partials'),
    helpers: {
        // Хелпер 
        cancelButton: (text) => {
            return `<a href="/" class="cancel">${text}</a>`;
        }
    }
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Вспомогательные функции для работы с JSON
function readData() {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
}

function writeData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// Маршруты
app.get('/', (req, res) => {
    const phonebook = readData();
    res.render('home', { phonebook, rowsDisabled: false });
});

app.get('/Add', (req, res) => {
    const phonebook = readData();
    res.render('add', { phonebook, rowsDisabled: true });
});

app.get('/Update', (req, res) => {
    const id = req.query.id;
    const phonebook = readData();
    const record = phonebook.find(item => item.id == id);
    if (!record) return res.redirect('/');
    res.render('update', { phonebook, rowsDisabled: true, record });
});

app.post('/Add', (req, res) => {
    const { surname, name, patronymic, phone } = req.body;
    if (!surname || !name || !phone) return res.redirect('/Add');
    const phonebook = readData();
    const newRecord = {
        id: Date.now().toString(),
        surname,
        name,
        patronymic: patronymic || '',
        phone
    };
    phonebook.push(newRecord);
    writeData(phonebook);
    res.redirect('/');
});

app.post('/Update', (req, res) => {
    const { id, surname, name, patronymic, phone } = req.body;
    if (!id || !surname || !name || !phone) return res.redirect('/');
    const phonebook = readData();
    const index = phonebook.findIndex(item => item.id == id);
    if (index !== -1) {
        phonebook[index] = { id, surname, name, patronymic: patronymic || '', phone };
        writeData(phonebook);
    }
    res.redirect('/');
});

app.post('/Delete', (req, res) => {
    const { id } = req.body;
    if (!id) return res.redirect('/');
    const phonebook = readData();
    const filtered = phonebook.filter(item => item.id != id);
    writeData(filtered);
    res.redirect('/');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});