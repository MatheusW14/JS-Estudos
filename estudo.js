class Produto {
    id;
    nome;
    #preco;
    constructor(id, nome, preco) {
        this.id = id;
        this.nome = nome;
        this.preco = preco;
    }

    get preco(){    // O GET permite ler o valor
        return this.#preco
    }

    set preco(novoValor){
        if (novoValor < 0){
            console.log(`O valor não pode ser negativo!`)
        }else{
            this.#preco = novoValor
        }
    }
}
class Pessoa{ 
    nome;
    CPF;
    constructor(nome,CPF){
        this.nome = nome;
        this.CPF = CPF;
    }
}
class Vendedor extends Pessoa{
    constructor(nome, CPF, loja){
        super(nome, CPF);
        this.loja = loja;
    }
}
class Cliente extends Pessoa{
    constructor(nome, CPF, telefone){
        super(nome, CPF);
        this.telefone = telefone;
    }
}
class Venda{
    constructor(vendedor, cliente){
        this.vendedor = vendedor; // Guarda o objeto vendedor inteiro
        this.cliente = cliente;   // guarda o objeto cliente inteiro
        this.produtos = [];       // lista vazia
        this.total = 0;           // total zerado no começo
    }

    adicionarProduto(produto){
        this.produtos.push(produto); // adiciona na lista
        this.total += produto.preco; // soma o preco total da venda
    }

    finalizandoVenda(){
        console.log("Resumo da Venda:");
        console.log(`Vendedor: ${this.vendedor.nome}, Loja: ${this.vendedor.loja}`);
        console.log(`Cliente: ${this.cliente.nome}, CPF: ${this.cliente.CPF}`);
        console.log("Itens comprados:");
        console.table(this.produtos);

        console.log(`Total a pagar: R$ ${this.total}`);
    }
}

const vendedor1 = new Vendedor("Ricardo", "111.111.111-11", "Insider");
const cliente1 = new Cliente("Jonas", "222.222.222-22", "(11)11111-1111");

const mouse = new Produto(1, "Mouse Gamer", 150.00);
const teclado = new Produto(2, "Teclado Gamer", 400.00);
const monitor = new Produto(3, "Monitor LED", 800.00);

const venda1 = new Venda(vendedor1, cliente1);

venda1.adicionarProduto(mouse);
venda1.adicionarProduto(mouse);
venda1.adicionarProduto(teclado);

venda1.finalizandoVenda();

// Testando o Set
mouse.preco = -50; // O console vai gritar o erro e não vai mudar!
console.log(mouse.preco); // Vai continuar sendo 100.