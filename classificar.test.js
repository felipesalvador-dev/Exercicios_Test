import { classificarNumero } from "./src/classificarFunction";

describe('Teste de Classificar Número', () => {

    test('Número é positivo', () => {
        expect(classificarNumero(5)).toBe(true)
    });

    test('Número é negativo', () => {
        expect(classificarNumero(-2)).toBe(false)
    })

})