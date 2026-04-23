const code = ["f", "l", "o", "r", "i", "a", "n"];

let input = [];

window.addEventListener("keydown", (e)=> {
    input.push(e.key);

    input = input.slice(-code.length);
    
    if (input.join("") === code.join("")) {
        laPlateforme();
    }
});

function laPlateforme() {
        document.body.classList.add('laPlateforme');

    document.body.innerHTML = "<h1>La Plateforme secrète</h1>";
}
