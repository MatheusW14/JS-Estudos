// --- 1. ELEMENTOS GLOBAIS ---
btCadFilme = document.getElementById("btCadFilme");
btCriarSessao = document.getElementById("btCriarSessao");
btVender = document.getElementById("btVender");

// Botões Relatório
btRelatorioSessoes = document.getElementById("btRelatorioSessoes");
btRelatorioVendas = document.getElementById("btRelatorioVendas");
areaRelatorio = document.getElementById("areaRelatorio");

// Inputs Filme
tituloFilme = document.getElementById("tituloFilme");
generoFilme = document.getElementById("generoFilme");

// Inputs Sessão
buscaFilmeSessao = document.getElementById("buscaFilmeSessao");
salaSessao = document.getElementById("salaSessao");
horarioSessao = document.getElementById("horarioSessao");
precoBase = document.getElementById("precoBase");

// Inputs Venda
buscaSessaoVenda = document.getElementById("buscaSessaoVenda");
assento = document.getElementById("assento");
tipoIngresso = document.getElementById("tipoIngresso");


// --- 2. CLASSES DE MODELO ---

class filme {
    titulo
    genero
    constructor(titulo, genero) {
        this.titulo = titulo;
        this.genero = genero;
    }
}

class sessao {
    objFilme    // Objeto filme
    sala
    horario
    precoBase   // Valor cheio
    id          // Identificador unico para facilitar
    
    constructor(objFilme, sala, horario, precoBase) {
        this.objFilme = objFilme;
        this.sala = sala;
        this.horario = horario;
        this.precoBase = parseFloat(precoBase);
        this.id = Math.floor(Math.random() * 1000); // Gera ID aleatório simples
    }
}


// --- 3. CLASSES DE TRANSAÇÃO (HERANÇA NO INGRESSO) ---

class ingresso {
    objSessao
    assento
    valorFinal

    constructor(objSessao, assento) {
        this.objSessao = objSessao;
        this.assento = assento;
        this.valorFinal = objSessao.precoBase; // Padrão é preço cheio
    }
}

// Inteira: Não muda nada, mas criamos a classe para manter o padrão
class inteira extends ingresso {
    constructor(objSessao, assento) {
        super(objSessao, assento);
        this.tipo = "INTEIRA";
    }
}

// Meia: Paga metade
class meia extends ingresso {
    constructor(objSessao, assento) {
        super(objSessao, assento);
        this.valorFinal = this.objSessao.precoBase / 2;
        this.tipo = "MEIA";
    }
}

// VIP: Paga cheia + taxa de serviço (ex: pipoca inclusa ou poltrona melhor)
class vip extends ingresso {
    constructor(objSessao, assento) {
        super(objSessao, assento);
        this.valorFinal = this.objSessao.precoBase + 20.00;
        this.tipo = "VIP";
    }
}


// --- 4. CLASSE GERENCIADORA (SISTEMA) ---

class cinemaSystem {
    listaFilmes = new Set()
    listaSessoes = new Set()
    listaVendas = new Set()

    constructor() {}

    cadastrarFilme(novoFilme) {
        this.listaFilmes.add(novoFilme);
        alert("Filme salvo: " + novoFilme.titulo);
    }

    abrirSessao(nomeFilme, sala, horario, preco) {
        // 1. Buscar se o filme existe
        let filmeEncontrado = undefined;
        this.listaFilmes.forEach(f => {
            if(f.titulo == nomeFilme) filmeEncontrado = f;
        });

        if(!filmeEncontrado) {
            alert("Filme não encontrado! Cadastre antes.");
            return;
        }

        // 2. Criar Sessão
        let novaSessao = new sessao(filmeEncontrado, sala, horario, preco);
        this.listaSessoes.add(novaSessao);
        alert("Sessão criada na Sala " + sala);
    }

    venderIngresso(nomeFilmeSessao, numAssento, tipo) {
        // 1. Achar a sessão pelo nome do filme (simplificação para a prova)
        // Obs: Na vida real usaria ID, mas o professor usa nomes
        let sessaoAlvo = undefined;
        this.listaSessoes.forEach(s => {
            if(s.objFilme.titulo == nomeFilmeSessao) sessaoAlvo = s;
        });

        if(!sessaoAlvo) {
            alert("Nenhuma sessão encontrada para este filme.");
            return;
        }

        // 2. VERIFICAÇÃO COMPLEXA: O assento já está ocupado nessa sessão?
        let ocupado = false;
        this.listaVendas.forEach(v => {
            // Se for a mesma sessão E o mesmo assento
            if(v.objSessao.id == sessaoAlvo.id && v.assento == numAssento) {
                ocupado = true;
            }
        });

        if(ocupado) {
            alert("ERRO: O assento " + numAssento + " já está ocupado!");
            return;
        }

        // 3. Polimorfismo: Criar o ingresso certo
        let novoIngresso = null;
        if(tipo == "Inteira") novoIngresso = new inteira(sessaoAlvo, numAssento);
        else if(tipo == "Meia") novoIngresso = new meia(sessaoAlvo, numAssento);
        else if(tipo == "VIP") novoIngresso = new vip(sessaoAlvo, numAssento);

        // 4. Salvar venda
        this.listaVendas.add(novoIngresso);
        alert(`Venda Concluída!\nAssento: ${numAssento}\nValor: R$ ${novoIngresso.valorFinal.toFixed(2)}`);
    }

    // RELATÓRIOS (JSON)
    gerarRelatorio(tipo) {
        areaRelatorio.innerHTML = "";
        let lista = (tipo == 'sessao') ? this.listaSessoes : this.listaVendas;

        if(lista.size == 0) {
            areaRelatorio.innerHTML = "Nenhum registro encontrado.";
            return;
        }

        lista.forEach(item => {
            areaRelatorio.innerHTML += JSON.stringify(item) + "<br><hr>";
        });
    }
}

// INSTÂNCIA
cineMax = new cinemaSystem();


// --- 5. FUNÇÕES DE CLICK ---

function clickSalvarFilme() {
    if(tituloFilme.value == "") return;
    let f = new filme(tituloFilme.value, generoFilme.value);
    cineMax.cadastrarFilme(f);
}

function clickCriarSessao() {
    // Validação básica
    if(buscaFilmeSessao.value == "" || precoBase.value == "") {
        alert("Preencha filme e preço");
        return;
    }
    cineMax.abrirSessao(
        buscaFilmeSessao.value, 
        salaSessao.value, 
        horarioSessao.value, 
        precoBase.value
    );
}

function clickVender() {
    if(buscaSessaoVenda.value == "" || assento.value == "") {
        alert("Preencha filme e assento");
        return;
    }
    cineMax.venderIngresso(
        buscaSessaoVenda.value, 
        assento.value, 
        tipoIngresso.value
    );
}


// --- 6. EVENT LISTENERS ---
btCadFilme.addEventListener("click", clickSalvarFilme);
btCriarSessao.addEventListener("click", clickCriarSessao);
btVender.addEventListener("click", clickVender);

btRelatorioSessoes.addEventListener("click", () => cineMax.gerarRelatorio('sessao'));
btRelatorioVendas.addEventListener("click", () => cineMax.gerarRelatorio('venda'));