import { verificaLogin } from "../src/loginUsuario.js";
import assert from 'node:assert';

describe("Testes para o Login", function(){
    it("Validar login com sucesso", function(){
    const resultadoLogin = verificaLogin("ropesilva", "123")
    assert.equal(resultadoLogin, "Logado com sucesso.")

    }),

    it("Validar erro no login", function(){
    const resultadoLogin = verificaLogin("ropesilva", "124")
    assert.equal(resultadoLogin, "Usuário não encontrado")

    })



})