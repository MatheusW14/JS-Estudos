class Livro{
    #titulo;
    autor;
    disponivel = true;
    constructor(titulo, autor){
        this.#titulo = titulo;
        this.autor = autor;
    }

    get titulo(){
        return this.#titulo.toUpperCase();
    }
}   

class Pessoa{
    nome;
    identidade;
    constructor(nome, identidade){
        this.nome = nome;
        this.identidade = identidade;
    }
}

class Usuario extends Pessoa{
    #matricula;
    constructor(nome, identidade, matricula){
        super(nome, identidade);
        this.#matricula = matricula;
    }

    get matricula(){
        return this.#matricula;
    }

    set matricula(novaMatricula){
        if (this.#matricula.lenght < 3){
            console.log("A matricula precisa de pelo menos 3 caracteres!");
            this.#matricula = "MATRICULA PENDENTE";
        } else {
            this.#matricula = novaMatricula;
        }
    }
}

class Emprestimo{
    usuario;
    livro;
    constructor(usuario, livro){
        this.usuario = usuario;
        this.livro = livro;
    }

    confirmarEmprestimo(){
        if (this.livro.disponivel === true){
            console.log(`Sucesso! O livro "${this.livro.titulo}" foi emprestado para ${this.usuario.nome}.`);

            this.livro.disponivel = false;
        } else {
            console.log(`Infelizmente o livro "${this.livro.titulo}" não está disponível.`);
        }
    } 
}

const livro1 = new Livro("Harry Potter", "J.K. Rowling"); 
const usuario1 = new Usuario("Lucas", "222.222.222-22", "A001");


const emprestimo1 = new Emprestimo(usuario1, livro1);

emprestimo1.confirmarEmprestimo();

const emprestimo2 = new Emprestimo(usuario1, livro1);
emprestimo2.confirmarEmprestimo();