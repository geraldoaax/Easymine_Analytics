const wrench = require('wrench');
const fs = require('fs');
const _ = require('lodash');

const files = wrench.readdirSyncRecursive('../src/pages');
const models = files
  .filter(f => f.indexOf('models') > -1 && f.indexOf('.js') > -1)
  .map(f => `../src/pages/${f}`);

const preText = 'namespace:';
const searchText = ',';

const updateFile = f => {
  let file = JSON.stringify(fs.readFileSync(f, 'utf8'), null, 2);
  const preIndex = file.indexOf(preText);
  const searchIndex = preIndex + file.substring(preIndex).indexOf(searchText);
  const currentNamespace = file.substring(preIndex, searchIndex);
  file = file
    .replace(currentNamespace, `namespace: '${_.kebabCase(f.replace('.js', ''))}'`)
    .replace('src-pages-', '');

  const newModel = JSON.parse(file);
  fs.writeFileSync(f, newModel);
};

// JSON.stringify(file, null, 2)
models.map(updateFile);
