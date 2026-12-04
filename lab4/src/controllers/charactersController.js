// читает ID, фильтры и тело запроса, проверяет входные данные, вызывает сервис и выбирает код ответа.
const charactersService = require('../services/charactersService');

// Эти поля клиент может передать в POST и PATCH. ID назначает сервер.
const allowedFields = [
  'name',
  'category',
  'src',
  'shortDesc',
  'birthday',
  'hobby',
  'quote'
];

function parseId(idText) {
  const id = Number(idText);

  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  return id;
}

function validateAndPickFields(body, isPatch = false) {
  if (
    body === null ||
    typeof body !== 'object' ||
    Array.isArray(body)
  ) {
    return {
      error: 'Тело запроса должно быть JSON-объектом'
    };
  }

  // сравниваем ключи запроса со списком полей, разрешенных API
  const bodyFields = Object.keys(body);
  const unknownFields = bodyFields.filter(
    field => !allowedFields.includes(field)
  );

  if (unknownFields.length > 0) {
    return {
      error: `Неизвестные поля: ${unknownFields.join(', ')}`
    };
  }

  if (isPatch && bodyFields.length === 0) {
    return {
      error: 'Укажите хотя бы одно поле для изменения'
    };
  }

  for (const field of bodyFields) {
    if (
      typeof body[field] !== 'string' ||
      body[field].trim().length === 0
    ) {
      return {
        error: `Поле "${field}" должно быть непустой строкой`
      };
    }
  }

  if (!isPatch) {
    const requiredFields = ['name', 'category', 'shortDesc'];
    const missingFields = requiredFields.filter(
      field =>
        typeof body[field] !== 'string' ||
        body[field].trim().length === 0
    );

    if (missingFields.length > 0) {
      return {
        error: `Обязательные поля: ${missingFields.join(', ')}`
      };
    }
  }

  const result = {};

  for (const field of bodyFields) {
    result[field] = body[field].trim();
  }

  return { data: result };
}

function getAll(req, res) {
  // Параметры после знака ? в URL Express складывает в req.query.
  const characters = charactersService.findAll({
    category: req.query.category,
    name: req.query.name
  });

  res.status(200).json(characters);
}

function getById(req, res) {
  const id = parseId(req.params.id);


  if (id === null) {
    return res.status(400).json({
      error: 'ID должен быть положительным целым числом'
    });
  }

  const character = charactersService.findOne(id);

  if (!character) {
    return res.status(404).json({
      error: 'Персонаж не найден'
    });
  }

  return res.status(200).json(character);
}

function create(req, res) {
  const validation = validateAndPickFields(req.body);

  if (validation.error) {
    return res.status(400).json({
      error: validation.error
    });
  }

  // Сервис присваивает ID и сохраняет запись. Ответ 201 содержит созданную карточку.
  const newCharacter = charactersService.create(validation.data);

  return res.status(201).json(newCharacter);
}

function update(req, res) {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({
      error: 'ID должен быть положительным целым числом'
    });
  }

  const validation = validateAndPickFields(req.body, true); // Режим частичного изменения.

  if (validation.error) {
    return res.status(400).json({
      error: validation.error
    });
  }

  const updatedCharacter = charactersService.update(id, validation.data);

  if (!updatedCharacter) {
    return res.status(404).json({
      error: 'Персонаж не найден'
    });
  }

  return res.status(200).json(updatedCharacter);
}

function remove(req, res) {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({
      error: 'ID должен быть положительным целым числом'
    });
  }

  const wasRemoved = charactersService.remove(id);

  if (!wasRemoved) {
    return res.status(404).json({
      error: 'Персонаж не найден'
    });
  }

  return res.status(204).send(); // Успешное удаление, тело ответа пустое.
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};
