// читает json файл и превращает его в массив js
const fs = require('node:fs');

function readData(filePath) {
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(fileContents);

  if (!Array.isArray(data)) {
    throw new Error('Файл данных должен содержать массив');
  }

  return data;
}

function writeData(filePath, data) {
  fs.writeFileSync(
    filePath,
    JSON.stringify(data, null, 2),
    'utf8'
  );
}

module.exports = {
  readData,
  writeData
};
