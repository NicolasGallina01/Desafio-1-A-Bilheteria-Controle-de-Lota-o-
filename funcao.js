var mensagem = document.getElementById("mensagem")
var lista_convidados = []
var lotado = false

function adicionarNome(){
    let nome = document.getElementById("nome").value;
    let novo_convidado = document.getElementById("novo_convidado")
    
    if(lotado){
        return
    }
    if(nome === ""){
        mensagem.textContent = "Por favor, insira um nome."
        mensagem.style.color = "red"
        return
    }

    lista_convidados.push(nome)
    mensagem.textContent = "Nome aceito"
    mensagem.style.color = "green"

    let nomes = document.createElement("li")
    nomes.textContent = nome
    novo_convidado.appendChild(nomes)

    if(lista_convidados.length === 5){
        mensagem.textContent = "bilheteria lotada! Temos 5 inscritos!"
        mensagem.style.color = "red"
        lotado = true
    }
}
