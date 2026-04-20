export function raizQuadrada(num) {

    if (typeof num !== "number") {
        throw new Error("Entrada deve ser um número");
    }

    if (num < 0) {
        throw new Error("Número inválido");
    }

    return Math.sqrt(num);
}