const axios = require('axios');

axios.get('https://vk.com')
    .then(res => {
        console.log(
            'VK Статус: ' + res.status + '\nДлина ответа: ' + res.data.length + ' символов'
        );
    })
    .catch(err => {
        console.log(
            'VK Ошибка: ' + (err.message || err)
        );
    });

axios.get('https://json.geoiplookup.io/')
    .then(res => {
        console.log(
            'GEO ' + JSON.stringify(res.data, null, 2)
        );
    })
    .catch(err => {
        console.log(
            'GEO Ошибка: ' + (err.message || err)
        );
    });