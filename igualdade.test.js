import { saoIguais } from "./src/igualdadeFunction";

describe('Teste de Igualdade', () => {

    test('São iguais', () => {
        expect(saoIguais(4,4)).toBe(true)
    });

    test ('São diferentes', () => {
        expect(saoIguais(5,6)).toBe(false)
    });

})