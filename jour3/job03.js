const plateau = document.getElementById('plateau');
const msg = document.getElementById('message');
const btnReset = document.getElementById('recommencer');

let tiles = []; // Contiendra les chiffres 1 à 8 et 0 pour la case vide
let partieGagnee = false;

// Initialisation du jeu
function initJeu() {
    tiles = [1, 2, 3, 4, 5, 6, 7, 8, 0]; // 0 est la case vide
    do {
        melanger(tiles);
    } while (!estSolvable(tiles) || estGagne(tiles)); // On s'assure que c'est faisable et pas déjà gagné

    dessinerPlateau();
    partieGagnee = false;
    msg.textContent = "";
    btnReset.style.display = "none";
}

// Mélange de l'array (Fisher-Yates)
function melanger(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Un taquin 3x3 est solvable si le nombre d'inversions est PAIR
function estSolvable(arr) {
    let inversions = 0;
    const items = arr.filter(t => t !== 0);
    for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
            if (items[i] > items[j]) inversions++;
        }
    }
    return inversions % 2 === 0;
}

// Affiche le plateau
function dessinerPlateau() {
    plateau.innerHTML = "";
    tiles.forEach((tile, index) => {
        const div = document.createElement('div');
        div.classList.add('case');
        
        if (tile === 0) {
            div.classList.add('vide');
        } else {
            const img = document.createElement('img');
            img.src = `job03_src/logo${tile}.PNG`;
            div.appendChild(img);
            div.addEventListener('click', () => deplacer(index));
        }
        
        plateau.appendChild(div);
    });
}

// Logique de déplacement
function deplacer(index) {
    if (partieGagnee) return;

    const videIndex = tiles.indexOf(0);
    
    // On vérifie si la case cliquée est à côté de la case vide
    // Haut, Bas, Gauche, Droite
    const estAdjacent = (
        index === videIndex - 1 && videIndex % 3 !== 0 || // Gauche
        index === videIndex + 1 && index % 3 !== 0 ||     // Droite
        index === videIndex - 3 ||                       // Haut
        index === videIndex + 3                          // Bas
    );

    if (estAdjacent) {
        // Swap
        [tiles[index], tiles[videIndex]] = [tiles[videIndex], tiles[index]];
        dessinerPlateau();
        
        if (estGagne(tiles)) {
            terminerPartie();
        }
    }
}

// Vérifie si l'ordre est 1, 2, 3, 4, 5, 6, 7, 8, 0
function estGagne(arr) {
    const solution = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    return arr.every((val, index) => val === solution[index]);
}

function terminerPartie() {
    partieGagnee = true;
    msg.textContent = "Vous avez gagné";
    msg.style.color = "green";
    btnReset.style.display = "inline-block";
}

// Événement bouton recommencer
btnReset.addEventListener('click', initJeu);

// Lancement initial
initJeu();
