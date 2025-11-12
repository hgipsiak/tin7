exports.wyswietlPracownikow = (db, res) => {
    db.execute('SELECT * FROM Pacjent')
    .then(res => {
        res.send('pacjenci');
    })
};