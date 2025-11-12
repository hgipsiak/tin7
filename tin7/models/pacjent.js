module.exports = class Pacjent {

    idPacjenta;
    imie;
    nazwisko;
    dataUrodzenia;

    constructor(idPacjenta, imie, nazwisko, dataUrodzenia) {
        this.idPacjenta = idPacjenta;
        this.imie = imie;
        this.nazwisko = nazwisko;
        this.dataUrodzenia = dataUrodzenia;
    }


}