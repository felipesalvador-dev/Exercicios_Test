export function podeDirigir(idade) {
    if (idade < 0) {
        throw new Error("Não existe idade negativa");
    }

    return idade >= 18;
}