// работа с карточками

const fileService = require('./fileService');

// index.js передает путь к хранилищу при старте сервера

let dataFilePath;

function init(filePath) {
  dataFilePath = filePath;
}

//фильрация: чтение массива; контроллер передает фильтр
function findAll(filters = {}) {
  let characters = fileService.readData(dataFilePath);

  if (filters.category) {
    const category = filters.category.toLowerCase();

    characters = characters.filter(character =>
      character.category.toLowerCase().includes(category)
    );
  }
// при запросе фильтрации
  if (filters.name) {
    const name = filters.name.toLowerCase();

    characters = characters.filter(character =>
      character.name.toLowerCase().includes(name)
    );
  }

  return characters;
}

// найти карточку по id
function findOne(id) {
  const characters = fileService.readData(dataFilePath);
  return characters.find(character => character.id === id) || null;
}

//добавить карточку
function create(characterData) {
  const characters = fileService.readData(dataFilePath);

  const nextId = characters.reduce(
    (maximum, character) => Math.max(maximum, character.id),
    0
  ) + 1;

  const newCharacter = {
    id: nextId,
    ...characterData
  };

  characters.push(newCharacter);
  fileService.writeData(dataFilePath, characters);

  return newCharacter;
}

// изменение карточки
function update(id, changes) {
  const characters = fileService.readData(dataFilePath);
  const index = characters.findIndex(character => character.id === id);

  if (index === -1) {
    return null;
  }

  characters[index] = {
    ...characters[index],
    ...changes,
    id
  };

  fileService.writeData(dataFilePath, characters);
  return characters[index];
}

function remove(id) {
  const characters = fileService.readData(dataFilePath);
  const filteredCharacters = characters.filter(
    character => character.id !== id
  );

  if (filteredCharacters.length === characters.length) {
    return false;
  }

  fileService.writeData(dataFilePath, filteredCharacters);
  return true;
}

module.exports = {
  init,
  findAll,
  findOne,
  create,
  update,
  remove
};
