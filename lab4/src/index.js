// запускает сервер на порту 3000, подключает разбор JSON, пишет запросы в терминал и передаёт запросы к /characters роутеру.
const express = require('express');
const path = require('node:path');

const charactersRouter = require('./routes/characters');
const charactersService = require('./services/charactersService');

const app = express();
const PORT = Number(process.env.PORT ?? 3000);

// __dirname указывает на папку src
const dataFilePath = path.join(
  __dirname,
  'data',
  'characters.json'
);

charactersService.init(dataFilePath);

app.use(express.json());

// запись метода и полного пути запроса в терминал сервера
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
});

// все пути внутри роутера начинаются с /characters.
app.use('/characters', charactersRouter);
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use((req, res) => {
  res.status(404).json({
    error: 'маршрут не найден'
  });
});

app.use((err, req, res, next) => {
  console.error(err);

  const status = err.status || err.statusCode || 500;


  if (status === 400) {
    return res.status(400).json({
      error: 'Некорректный JSON в теле запроса'
    });
  }

  return res.status(500).json({
    error: 'Внутренняя ошибка сервера'
  });
});

// После запуска приложение принимает HTTP-запросы на этом порту.
app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});
