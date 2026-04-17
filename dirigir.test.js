import { podeDirigir } from "./src/dirigirFunction";

describe('Teste de Idade para Dirigir', () => {

    test('Pode dirigir', () =>{
        expect(podeDirigir(18)).toBe(true)
    });

    test('Não pode dirigir', () =>{
        expect(podeDirigir(10)).toBe(false)
    });

    test('Idade Inválida', () => {
        expect(() => podeDirigir(-5)).toThrow("Não existe idade negativa")
    })

})