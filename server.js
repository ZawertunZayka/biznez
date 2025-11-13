// server.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();
const PORT = process.env.PORT || 3000;

const KEYS_FILE = path.join(__dirname, 'klucz.txt'); // ваш файл
const USED_FILE = path.join(__dirname, 'klucz_used.json');

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname))); // отдаём index.html + файлы

// Загружаем ключи в память
function loadKeys() {
  const data = fs.readFileSync(KEYS_FILE, 'utf8');
  return data.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
}

// Загруженные используемые ключи (persist)
function loadUsed() {
  try {
    return JSON.parse(fs.readFileSync(USED_FILE, 'utf8'));
  } catch (e) {
    return {}; // { key: visitorId }
  }
}

function saveUsed(used) {
  fs.writeFileSync(USED_FILE, JSON.stringify(used, null, 2), 'utf8');
}

app.post('/claim-key', (req, res) => {
  // ждем { visitorId } в теле
  const { visitorId } = req.body || {};
  if (!visitorId) return res.status(400).json({ error: 'Missing visitorId' });

  const keys = loadKeys();
  const used = loadUsed();

  // Если этому visitorId уже назначен ключ — вернём тот же
  for (const [k, v] of Object.entries(used)) {
    if (v === visitorId) return res.json({ success: true, key: k });
  }

  // Найдём первый доступный ключ
  const available = keys.find(k => !(k in used));
  if (!available) return res.json({ success: false, error: 'No keys left' });

  // Назначим ключ и сохраним
  used[available] = visitorId;
  saveUsed(used);

  return res.json({ success: true, key: available });
});

// Опциональный endpoint для отладки: список (НЕ использовать публично)
app.get('/_debug/keys-status', (req, res) => {
  const used = loadUsed();
  res.json({ used });
});

app.listen(PORT, () => {
  console.log(`Key server running on port ${PORT}`);
});
