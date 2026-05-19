const dotenv = require('dotenv');

const envFile = process.env.ENV_FILE || '.env.local';

dotenv.config({
    path: envFile
});

console.log('Mode:', process.env.MODE);
console.log('API URL:', process.env.API_URL);
console.log('Debug:', process.env.DEBUG);