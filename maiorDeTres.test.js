import { maiordeTres } from "./src/maiorDeTresFunction";

describe('Teste de qual número é maior', () => {

    test('A é o maior número', () => {
        expect(maiordeTres(8,3,2)).toBe(8)
    })

    test('B é o maior número', () => {
        expect(maiordeTres(1,9,7)).toBe(9)
    })

    test('C é o maior número', () => {
        expect(maiordeTres(2,4,5)).toBe(5)
    })

})