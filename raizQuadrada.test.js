import { raizQuadrada } from "./src/raizQuadradaFunction.js";

describe("Teste de raiz quadrada", () => {

    test("entrada inválida", () => {
        expect(() => raizQuadrada("abc")).toThrow("Entrada deve ser um número");
    });

    test("raiz válida", () => {
        expect(raizQuadrada(9)).toBe(3);
    });

    test("raiz de número negativo", () => {
        expect(() => raizQuadrada(-4)).toThrow("Número inválido");
    });

});