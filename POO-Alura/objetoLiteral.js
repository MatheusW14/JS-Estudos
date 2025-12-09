const User = {
    nome: "Juliana",
    email: "j@j.com",
    nascimento: "10/10/1990",
    role: "estudante",
    ativo: true,
    exibirInfos: function() {
        console.log(this.nome, this.email);
    } 
}

User.exibirInfos()