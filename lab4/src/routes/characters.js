// выбирает обработчик по методу и пути
const express = require('express');
const controller = require('../controllers/charactersController');

const router = express.Router();

// обработчики
router.get('/', controller.getAll);        // cписок и фильтрация
router.get('/:id', controller.getById);    // одна карточка по id
router.post('/', controller.create);      // новая карточка
router.patch('/:id', controller.update);  // изменение полей карточки
router.delete('/:id', controller.remove); // удаление карточки по id

module.exports = router;
