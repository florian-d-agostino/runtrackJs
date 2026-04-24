async function afficher(){
    const req = await fetch("./job01.txt");
    const txt = await req.text();
    document.getElementById("p").innerText = txt;
    console.log(txt);
}


document.getElementById("button").addEventListener("click", afficher);
