function mudarNome(){
    let nome = document.getElementById("nome").value

    if(nome.trim() === ""){
        alert("Digite um nome primeiro 😅")
        return
    }

    document.getElementById("ola").textContent = "Olá " + nome + " 👋"
}