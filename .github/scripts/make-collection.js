// Wraps your Postman test script in a one-request collection that Newman can run.
// Reads postman/assignment1-postman-fruit.js and writes collection.json. No packages are needed.
const fs = require('fs');

const scriptPath = 'postman/assignment1-postman-fruit.js';
if (!fs.existsSync(scriptPath)) {
  console.error(`Cannot find ${scriptPath}. The file must be there, with exactly that name.`);
  process.exit(1);
}

const collection = {
  info: {
    name: 'Assignment 1',
    schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
  },
  item: [
    {
      name: 'Get products',
      event: [{ listen: 'test', script: { type: 'text/javascript', exec: fs.readFileSync(scriptPath, 'utf8').split('\n') } }],
      request: {
        method: 'GET',
        url: { raw: '{{baseUrl}}/v1/products', host: ['{{baseUrl}}'], path: ['v1', 'products'] },
      },
    },
  ],
};

fs.writeFileSync('collection.json', JSON.stringify(collection, null, 2));
console.log(`Wrote collection.json from ${scriptPath}`);
