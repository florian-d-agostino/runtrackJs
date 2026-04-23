window.addEventListener("scroll", function() {


    let scroll = document.documentElement.scrollHeight - window.innerHeight;
    let pourcentage = (window.scrollY / scroll) * 100;

    let footer = this.document.querySelector("footer");

    footer.style.backgroundColor = `hsl(${pourcentage * 3.6}, 100%, 50%)`;
    

})