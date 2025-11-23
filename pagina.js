    let array_1 = [
      ['un', 'per', 'incatenarli.'],
      ['Anello', 'trovarli,'],
      ['ghermirli', 'e'],
      ['gondor', 'mark'],
    ];

    let array_2 = [
      [['trovarli,']],
      ['tu,', 'sciocchi'],
      ['tu,', 'sciocchi', ['padron', 'Sauron']],
      ['nel', ['fuggite', 'gandalf']],
      [['domarli','passare'],'buio']
    ];

    let parola_un_minuscola = "un";

    let parola_Un_maiuscola = "U" + parola_un_minuscola.slice(1);

    let parola_Anello = array_1[1][0];
    let parola_per = array_1[0][1];
    let parola_domarli = array_2[4][0];
    let parola_trovarli = array_1[1][1];
    let parola_ghermirli = array_1[2][0];
    let parola_e = array_1[2][1];
    let parola_nel = array_2[3][0];
    let parola_buoio = array_2[4][1];
    let parola_incatenarli = array_1[0][2];

    let frase = `${parola_Un_maiuscola} ${parola_Anello} ${parola_per} ${parola_domarli} ${parola_un_minuscola} ${parola_Anello} ${parola_per} ${parola_trovarli} ${parola_un_minuscola} ${parola_Anello} ${parola_per} ${parola_ghermirli} ${parola_e} ${parola_nel} ${parola_buoio} ${parola_incatenarli}.`;

    console.log(frase);
    

