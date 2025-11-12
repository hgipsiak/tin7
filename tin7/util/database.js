const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    database: 'sklep',
    password: 'root'
});

module.exports = pool.promise();

