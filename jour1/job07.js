// Liste Jours Fériés 2026

const JoursFerie2026 = [
    new Date(2026, 0, 1),
    new Date(2026, 3, 6),
    new Date(2026, 4, 1),
    new Date(2026, 4, 8),
    new Date(2026, 4, 14),
    new Date(2026, 4, 25),
    new Date(2026, 6, 14),
    new Date(2026, 7, 15),
    new Date(2026, 10, 1),
    new Date(2026, 10, 11),
    new Date(2026, 11, 25)
];




function JourTravaille(date) {

    const ferie = JoursFerie2026.some(ferie => ferie.getTime() == date.getTime());

    const format = { day: 'numeric', month: 'long', year: 'numeric'};

    const datefr = date.toLocaleDateString('fr-FR', format);



    if (ferie) {
        console.log(`Le ${datefr} est un jour férié.`);
    }

    else if (date.getDay() == 0 || date.getDay() == 6) {
    console.log(`Le ${datefr} est un week-end.`);
    }

    else {
        console.log(`Le ${datefr} est un jour travaillé.`);
    }
}



JourTravaille(new Date(2026, 0, 1));
JourTravaille(new Date(2026, 3, 12));
JourTravaille(new Date(2026, 3, 14));