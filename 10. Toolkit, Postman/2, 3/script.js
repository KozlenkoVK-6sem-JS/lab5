axios.get('https://vk.com')
    .then(res => {
        document.getElementById('vk').textContent =
            'Статус: ' + res.status + '\nДлина ответа: ' + res.data.length + ' символов';
    })
    .catch(err => {
        document.getElementById('vk').textContent =
            'Ошибка: ' + (err.message || err);
    });

axios.get('https://json.geoiplookup.io/')
    .then(res => {
        document.getElementById('geo').textContent =
            JSON.stringify(res.data, null, 2);
    })
    .catch(err => {
        document.getElementById('geo').textContent =
            'Ошибка: ' + (err.message || err);
    });