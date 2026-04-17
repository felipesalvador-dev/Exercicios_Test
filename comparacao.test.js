import { maiorQue } from "./src/comparacaoFunction";

describe('Teste de Comparação', () => {

    test('A é maior que B',() =>{
        expect(maiorQue(10, 5)).toBe(true)
    });

    test('A não é maior que B',() =>{
        expect(maiorQue(1, 2)).toBe(false)
    });
})