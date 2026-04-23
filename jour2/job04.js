function keyinput(event){
    let key = event.key;
    let textarea = document.getElementById("keylogger");
    textarea.value += key;
}
console.log(key);
console.log(textarea);
document.getElementById("keylogger").addEventListener("keydown", keyinput);