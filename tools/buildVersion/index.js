const fs = require('fs');
const path = require('path');

/// get parameter --clean

const args = process.argv.slice(2);

if (args.includes('--clean')) {
  // Define o caminho do arquivo build-info
  const buildInfoPath = path.join('.', 'src', 'constants', 'index.js');

  // Cria o conteúdo do arquivo build-info
  const content = fs.readFileSync(buildInfoPath, 'utf8').replace(
    /export const BUILD_VERSION = '.*';/,
    `export const BUILD_VERSION = '';`
  );

  // Escreve o conteúdo no arquivo build-info
  fs.writeFileSync(buildInfoPath, content, 'utf8');

  return;
}


// Função para adicionar zero à esquerda se necessário
const pad = (number) => number.toString().padStart(2, '0');

// Obtém a data e hora local atual
const now = new Date();

// Extrai partes da data
const year = now.getFullYear();
const month = pad(now.getMonth() + 1); // Mês é zero-based
const day = pad(now.getDate());
const hours = pad(now.getHours());
const minutes = pad(now.getMinutes());
const seconds = pad(now.getSeconds());

// Formata a data no formato YYYYMMDDHHmmss
const buildVersion = `${year}${month}${day}${hours}${minutes}${seconds}`;


// Define o caminho do arquivo build-info
const buildInfoPath = path.join('.', 'src', 'constants', 'index.js');

// Cria o conteúdo do arquivo build-info
const content = fs.readFileSync(buildInfoPath, 'utf8').replace(
  /export const BUILD_VERSION = '.*';/,
  `export const BUILD_VERSION = '${buildVersion}';`
);

// Escreve o conteúdo no arquivo build-info
fs.writeFileSync(buildInfoPath, content, 'utf8');

console.log('Build version:', '\x1b[32m', buildVersion, '\x1b[0m');

