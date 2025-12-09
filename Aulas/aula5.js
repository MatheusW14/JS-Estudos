class Pessoa{

    constructor(nome)
    {
        console.log("Uma pessoa nasceu")
        console.log(`Seu nome e ${this.nome}`)
        this.nome = nome
    }
   
    nome;
    dataNasc;
    cpf;
    
    apresentar() 
    {
        console.log(`O meu nome é: ${this.nome}`)
    }
}

let nome = new Pessoa()

class Funcionario extends Pessoa{
    funcao;
    matricula;
    apresentar()
    {
        super.apresentar()
        console.log(`Minha funcao e ${this.funcao}`)
    }
}

let empacotador = new Funcionario()
empacotador.nome = "Jose Silva"
empacotador.cpf = "939499302"
empacotador.dataNasc = "06/10/1950"
empacotador.matricula = "23452353"
empacotador.funcao = "Empacotador"

empacotador.apresentar()