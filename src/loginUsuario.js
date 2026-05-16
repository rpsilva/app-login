
/** 
export function verificaLogin(login, senha){
    usuarios.forEach(function (usuario){
        if(usuario.login == login && usuario.senha == senha ){
            return "Logado com sucesso."
        } else
            return"Usuário não encontrado."


    })

    }

*/

/*
Exercício:

Preciso de uma função capaz de receber duas entradas: Login e Senha. Ela deverá navegar em um lista pre-existente, com 3 usuários e então retornar o texto “Logado com sucesso.” caso exista um usuário com login e senha iguais aos informados. Caso não exista um usuário com login e senha informados, uma mensagem dizendo “Usuário não encontrado.” deverá ser exibida.


1. Entradas (o que é informado)
- Login
- Senha

2. Regras (relacionadas à entrada)
- Login e senha são alfanuméricos

3. Processamento (O que é informado)
- Se ao percorrer a lista, encontrar um usuário com login e senha iguais aos informados, retornar "Logado com sucesso"
- Se nenhum usuário corresponder após percorrer toda a lista, retornar "Usuário não encontrado"

4. Saídas (O que o computador deve trazer como resposta)
- "Logado com sucesso" ou "Usuário não encontrado."

*/

export function verificaLogin(login, senha) {
  
  const usuarios = 
[
    {login:"ropesilva", senha: "123"},
    {login:"ruthalencar", senha:"456"},
    {login:"agathacris", senha:""}
]

let resultado = 'Usuário não encontrado'; 
  
  usuarios.forEach(function(usuario) {
    if (usuario.login == login && usuario.senha == senha) {
      resultado = "Logado com sucesso.";
    }
  });
  
  return resultado
}