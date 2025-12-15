// --- 1. CAPTURA DE ELEMENTOS GLOBAIS (Estilo Professor) ---
btCadastrar = document.getElementById("btCadastrar");
btEmprestar = document.getElementById("btEmprestar");
btDevolver = document.getElementById("btDevolver");
btListarAcervo = document.getElementById("btListarAcervo");
btListarEmprestados = document.getElementById("btListarEmprestados");

// Inputs
titulo = document.getElementById("titulo");
ano = document.getElementById("ano");
autor = document.getElementById("autor");   // Só livro
edicao = document.getElementById("edicao"); // Só revista

// Inputs de Empréstimo
nomeAluno = document.getElementById("nomeAluno");
tituloBusca = document.getElementById("tituloBusca");

// Radios
radioLivro = document.getElementById("radioLivro");
radioRevista = document.getElementById("radioRevista");

// Área de Texto
areaRelatorio = document.getElementById("areaRelatorio");


// --- 2. LÓGICA VISUAL (Esconde/Mostra inputs) ---
function alteraTipoPublicacao(event) {
    document.getElementById('divradioLivro').style.display = 'none';
    document.getElementById('divradioRevista').style.display = 'none';
    
    // Truque do ID: 'div' + 'radioLivro' = 'divradioLivro'
    document.getElementById('div' + event.currentTarget.id).style.display = 'block';
}

radioLivro.addEventListener("change", alteraTipoPublicacao);
radioRevista.addEventListener("change", alteraTipoPublicacao);


// --- 3. CLASSES DE MODELO (HERANÇA) ---

class publicacao {
    titulo
    ano
    constructor(titulo, ano) {
        this.titulo = titulo;
        this.ano = ano;
    }
}

class livro extends publicacao {
    autor
    constructor(titulo, ano, autor) {
        super(titulo, ano);
        this.autor = autor;
        this.tipo = "Livro"; // Ajuda no relatório
    }
}

class revista extends publicacao {
    edicao
    constructor(titulo, ano, edicao) {
        super(titulo, ano);
        this.edicao = edicao;
        this.tipo = "Revista";
    }
}

// --- 4. CLASSE DE REGISTRO (O Empréstimo em si) ---
class registroEmprestimo {
    itemPublicacao // Objeto (Livro ou Revista)
    aluno
    dataEmprestimo
    dataDevolucao = null // Começa vazio
    
    constructor(itemPublicacao, aluno) {
        this.itemPublicacao = itemPublicacao;
        this.aluno = aluno;
        this.dataEmprestimo = new Date();
    }

    finalizarDevolucao() {
        this.dataDevolucao = new Date();
    }
}


// --- 5. CLASSE GERENCIADORA (BIBLIOTECA) ---
class biblioteca {
    listaAcervo = new Set()      // Onde guardamos os livros cadastrados
    listaEmprestimos = new Set() // Onde guardamos quem pegou o que

    constructor() {
        // Nada especial aqui
    }

    adicionarAoAcervo(objItem) {
        this.listaAcervo.add(objItem);
        alert("Item cadastrado com sucesso!");
    }

    emprestarItem(titulo, aluno) {
        // 1. Achar o item no acervo
        let itemEncontrado = buscarItemNoAcervo(titulo); // Função externa auxiliar
        
        if (!itemEncontrado) {
            alert("Erro: Este livro/revista não existe no acervo.");
            return;
        }

        // 2. Verificar se já não está emprestado (Opcional, mas bom ter)
        let jaEmprestado = false;
        this.listaEmprestimos.forEach(emp => {
            if(emp.itemPublicacao.titulo == titulo && emp.dataDevolucao == null) {
                jaEmprestado = true;
            }
        });

        if(jaEmprestado) {
            alert("Erro: Item já está emprestado para outra pessoa!");
            return;
        }

        // 3. Criar o registro e salvar
        let novoEmprestimo = new registroEmprestimo(itemEncontrado, aluno);
        this.listaEmprestimos.add(novoEmprestimo);
        alert("Empréstimo realizado para: " + aluno);
    }

    devolverItem(titulo) {
        let emprestimoAtivo = undefined;

        // Procura na lista de emprestimos alguém com esse titulo e SEM data de devolução
        this.listaEmprestimos.forEach(emp => {
            if (emp.itemPublicacao.titulo == titulo && emp.dataDevolucao == null) {
                emprestimoAtivo = emp;
            }
        });

        if (!emprestimoAtivo) {
            alert("Nenhum empréstimo ativo encontrado para este item.");
            return;
        }

        emprestimoAtivo.finalizarDevolucao();
        alert("Devolução confirmada!");
    }

    // RELATÓRIOS (JSON STRINGIFY)
    mostrarAcervo() {
        areaRelatorio.innerHTML = "<h4>Acervo Completo:</h4>";
        this.listaAcervo.forEach(item => {
            areaRelatorio.innerHTML += JSON.stringify(item) + "<br><hr>";
        });
    }

    mostrarEmprestados() {
        areaRelatorio.innerHTML = "<h4>Itens Emprestados (Não devolvidos):</h4>";
        this.listaEmprestimos.forEach(emp => {
            if (emp.dataDevolucao == null) {
                areaRelatorio.innerHTML += JSON.stringify(emp) + "<br><br>";
            }
        });
    }
}

// --- 6. INSTÂNCIA DO SISTEMA ---
sistemaBiblioteca = new biblioteca();


// --- 7. FUNÇÕES AUXILIARES (FORA DAS CLASSES) ---

// Igual ao 'placaCadastrada' do professor
function buscarItemNoAcervo(tituloBusca) {
    let encontrado = undefined;
    sistemaBiblioteca.listaAcervo.forEach(item => {
        if (item.titulo == tituloBusca) {
            encontrado = item;
        }
    });
    return encontrado;
}


// --- 8. FUNÇÕES DOS BOTÕES (CLICK) ---

function clickCadastrar() {
    const tit = titulo.value;
    const an = ano.value;

    if (tit == "") { alert("Preencha o título"); return; }

    let novoItem = null;

    if (radioLivro.checked) {
        const aut = autor.value;
        novoItem = new livro(tit, an, aut);
    } else {
        const edi = edicao.value;
        novoItem = new revista(tit, an, edi);
    }

    sistemaBiblioteca.adicionarAoAcervo(novoItem);
}

function clickEmprestar() {
    const aluno = nomeAluno.value;
    const tit = tituloBusca.value;
    
    if(aluno == "" || tit == "") { alert("Preencha aluno e título"); return; }

    sistemaBiblioteca.emprestarItem(tit, aluno);
}

function clickDevolver() {
    const tit = tituloBusca.value;
    sistemaBiblioteca.devolverItem(tit);
}


// --- 9. ADD EVENT LISTENERS ---
btCadastrar.addEventListener("click", clickCadastrar);
btEmprestar.addEventListener("click", clickEmprestar);
btDevolver.addEventListener("click", clickDevolver);

btListarAcervo.addEventListener("click", () => sistemaBiblioteca.mostrarAcervo());
btListarEmprestados.addEventListener("click", () => sistemaBiblioteca.mostrarEmprestados());