export function validarSenha(senha){

    if (senha.length === 0){
        throw new Error("Senha não pode estar vazia");
    }

    if (senha.length < 6){
        throw new Error("Senha muito curta")
    }
    
    return true
}