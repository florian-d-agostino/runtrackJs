const btn = document.getElementById('button');
const rainbow = document.getElementById('rainbow');
const msg = document.getElementById('message');
const images = document.querySelectorAll('img');

// --- 1. FONCTION MÉLANGER ---
btn.addEventListener('click', () => {
    // On mélange les dossiers dans le conteneur
    for (let i = rainbow.children.length; i >= 0; i--) {
        rainbow.appendChild(rainbow.children[Math.random() * i | 0]);
    }
    msg.textContent = ""; // On reset le message
});

// --- 2. DRAG AND DROP (DANS LE MÊME CONTAINER) ---
let draggedImg = null;

images.forEach(img => {
    // Quand on commence à faire glisser
    img.addEventListener('dragstart', (e) => {
        draggedImg = img;
        e.dataTransfer.setData('text/plain', img.id);
    });

    // Quand on survole une autre image
    img.addEventListener('dragover', (e) => {
        e.preventDefault(); // Autorise le drop
    });

    // Quand on lâche l'image
    img.addEventListener('drop', (e) => {
        e.preventDefault();
        if (draggedImg !== img) {
            // Logique d'échange (swap) simple
            let allImgs = Array.from(rainbow.children);
            let draggedIdx = allImgs.indexOf(draggedImg);
            let targetIdx = allImgs.indexOf(img);

            // On déplace l'image glissée avant ou après la cible
            if (draggedIdx < targetIdx) {
                img.after(draggedImg);
            } else {
                img.before(draggedImg);
            }

            checkWin(); // On vérifie si c'est gagné
        }
    });
});

// --- 3. VÉRIFICATION DE L'ORDRE ---
function checkWin() {
    let order = "";
    const currentImgs = rainbow.querySelectorAll('img');
    
    currentImgs.forEach(img => {
        order += img.alt; // Récupère 1, 2, 3...
    });

    if (order === "123456") {
        msg.textContent = "Vous avez gagné";
        msg.style.color = "green";
    } else {
        msg.textContent = "Vous avez perdu";
        msg.style.color = "red";
    }
}
