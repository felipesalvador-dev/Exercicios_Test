import { validarSenha } from "./src/validarSenha";

describe('Teste de Validação de senha', () => {

    test('Senha Vazia', () => {
        expect(() => validarSenha("")).toThrow("Senha não pode estar vazia")
    });

    test('Senha Inválida', () => {
        expect(() => validarSenha("12")).toThrow("Senha muito curta")
    });


    test('Senha Válida', () => {
        expect(validarSenha("123456")).toBe(true)
    });

})