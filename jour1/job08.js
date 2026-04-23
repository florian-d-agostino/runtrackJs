function sommeNombrePremiers(a, n) {

    function premier(b) {
        for (let i = 2; i < b; i++) {
            if (b % i == 0) {
                return false
            }
        }
        return true
    }

    if (premier(a) && premier(n)) {
        return a + n
    }

    else {
        return false
    }
}


console.log(sommeNombrePremiers(3, 7))
console.log(sommeNombrePremiers(4, 6))
console.log(sommeNombrePremiers(4, 5))