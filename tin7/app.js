const express = require('express');
const db = require('./util/database');

db.execute(`CREATE TABLE Pacjent (
    IdPacjenta INT NOT NULL,
    Imie VARCHAR(20),
    Nazwisko VARCHAR(20),
    Data_urodzenia DATE)`);

const app = express();

app.use('view-engine', 'ejs');
app.use('views', 'views');

app.listen(3000);