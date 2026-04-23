let i = 0;

function compteur(){
    let article = document.getElementById("compteur");
    article.textContent = i;
    i++;
    article.style.color = "green";
}

document.getElementById("button").addEventListener("click", compteur);