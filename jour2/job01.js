function citation(){
    let element = document.getElementById("citation");
    let texte = element.textContent;
    console.log(texte);
}


document.getElementById("button").addEventListener("click", citation);