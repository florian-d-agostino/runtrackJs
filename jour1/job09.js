function tri(a, b) {
    if (b == "asc") {
        return a.sort((a,b)=> a -b);
    } else if (b == "desc") {
        return a.sort((a,b)=> b -a);
    }
}

console.log(tri([1,2,3,4,5], "asc"))
console.log(tri([1,2,3,4,5], "desc"))