import { ehMultiplo } from "./src/multiploFunction";

describe('Teste dos Múltiplos', () => {

    test('Número é múltiplo', () => {
        expect(ehMultiplo(10,2)).toBe(true)
    });

    test('Número não é multiplo', () => {
        expect(ehMultiplo(7,3)).toBe(false)
    })
})