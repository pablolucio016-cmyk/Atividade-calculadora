function somarNumeros(n1, n2) {
    if (typeof n1 !== 'number' || typeof n2 !== 'number') {
        throw new Error("Ambos os parâmetros devem ser números.");
    }
    return n1 + n2;
}
