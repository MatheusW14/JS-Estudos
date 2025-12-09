class Pessoa{

    constructor(nome)
    {
        console.log("Uma pessoa nasceu")
        console.log("Seu nome e ${this.nome}")
        this.nome = nome
    }
    // mais de um metodo com a mesma nomenclatura(Sobrecarga)
    constructor(nome, dataNasc,cpf)
    {
        
    }

    nome;
    dataNasc;
    cpf;
    
    apresentar() 
    {
        console.log('O meu nome é: ${this.nome}')
        console.log("Seu nome e ${nome}")
    }
}

// declara a variavel
let jose 
// inicializa
jose = new Pessoa("Jose Silva")

//Funcao da palavra reservada new