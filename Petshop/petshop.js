// --- 1. CAPTURA DE ELEMENTOS GLOBAIS ---
// Botões
btCadastrar = document.getElementById("btCadastrar");
btAgendar = document.getElementById("btAgendar");
btConcluir = document.getElementById("btConcluir");
btListarClientes = document.getElementById("btListarClientes");
btListarAgenda = document.getElementById("btListarAgenda");

// Inputs de Cadastro
nomePet = document.getElementById("nomePet");
nomeDono = document.getElementById("nomeDono");
radioCachorro = document.getElementById("radioCachorro");
radioGato = document.getElementById("radioGato");

// Inputs Específicos
selectPorte = document.getElementById("selectPorte");
selectPelagem = document.getElementById("selectPelagem");

// Inputs de Agendamento
buscaNomePet = document.getElementById("buscaNomePet");
tipoServico = document.getElementById("tipoServico");

// Área de Relatório
areaRelatorio = document.getElementById("areaRelatorio");


// --- 2. LÓGICA VISUAL (TOGGLE) ---
function alteraFormularioPet(event) {
    // Esconde tudo
    document.getElementById('divradioCachorro').style.display = 'none';
    document.getElementById('divradioGato').style.display = 'none';
    
    // Mostra só o ID selecionado
    document.getElementById('div' + event.currentTarget.id).style.display = 'block';
}

radioCachorro.addEventListener("change", alteraFormularioPet);
radioGato.addEventListener("change", alteraFormularioPet);


// --- 3. CLASSES DE MODELO (HERANÇA) ---

class animal {
    nome
    dono
    constructor(nome, dono) {
        this.nome = nome;
        this.dono = dono;
    }
}

class cachorro extends animal {
    porte
    constructor(nome, dono, porte) {
        super(nome, dono);
        this.porte = porte;
        this.especie = "Cachorro"; // Facilitador
    }
}

class gato extends animal {
    pelagem
    constructor(nome, dono, pelagem) {
        super(nome, dono);
        this.pelagem = pelagem;
        this.especie = "Gato";
    }
}


// --- 4. CLASSE DE REGISTRO (O SERVIÇO) ---
class atendimento {
    pet // Objeto Animal
    servico // String (Banho, Tosa)
    dataAgendamento
    status // "Pendente" ou "Concluido"

    constructor(pet, servico) {
        this.pet = pet;
        this.servico = servico;
        this.dataAgendamento = new Date();
        this.status = "Pendente";
    }

    finalizarAtendimento() {
        this.status = "Concluido";
    }
}


// --- 5. CLASSE GERENCIADORA (O SISTEMA) ---
class petShopSystem {
    listaClientes = new Set() // Guarda os animais
    agendaServicos = new Set() // Guarda os atendimentos

    constructor() {
        // Vazio, igual ao do professor
    }

    cadastrarPet(novoAnimal) {
        // Validação simples de duplicidade
        let existe = buscarPetPorNome(novoAnimal.nome);
        if (existe) {
            alert("Já existe um pet com esse nome!");
            return;
        }

        this.listaClientes.add(novoAnimal);
        alert("Pet cadastrado com sucesso!");
    }

    agendar(nomePet, servico) {
        // 1. Achar o pet
        let petEncontrado = buscarPetPorNome(nomePet);

        if (!petEncontrado) {
            alert("Pet não encontrado! Cadastre-o primeiro.");
            return;
        }

        // 2. Criar o atendimento
        let novoAtendimento = new atendimento(petEncontrado, servico);
        
        // 3. Salvar na agenda
        this.agendaServicos.add(novoAtendimento);
        alert("Serviço agendado para: " + petEncontrado.nome);
    }

    baixarServico(nomePet) {
        let servicoPendente = undefined;

        // Procura serviço pendente para esse pet
        this.agendaServicos.forEach(atend => {
            if (atend.pet.nome == nomePet && atend.status == "Pendente") {
                servicoPendente = atend;
            }
        });

        if (!servicoPendente) {
            alert("Nenhum serviço pendente encontrado para este pet.");
            return;
        }

        servicoPendente.finalizarAtendimento();
        alert("Serviço concluído com sucesso!");
    }

    // RELATÓRIOS (JSON)
    imprimirClientes() {
        areaRelatorio.innerHTML = "<h4>--- Lista de Clientes ---</h4>";
        this.listaClientes.forEach(a => {
            areaRelatorio.innerHTML += JSON.stringify(a) + "<br>";
        });
    }

    imprimirAgenda() {
        areaRelatorio.innerHTML = "<h4>--- Agenda de Serviços ---</h4>";
        this.agendaServicos.forEach(s => {
            // Destaque visual se estiver pendente
            let cor = s.status == "Pendente" ? "orange" : "lightgreen";
            areaRelatorio.innerHTML += `<span style='color:${cor}'>` + JSON.stringify(s) + "</span><br><br>";
        });
    }
}

// --- 6. INSTÂNCIA ---
meuPetShop = new petShopSystem();


// --- 7. FUNÇÃO AUXILIAR (BUSCA) ---
function buscarPetPorNome(nome) {
    let encontrado = undefined;
    meuPetShop.listaClientes.forEach(pet => {
        if (pet.nome.toLowerCase() == nome.toLowerCase()) {
            encontrado = pet;
        }
    });
    return encontrado;
}


// --- 8. FUNÇÕES DE CLICK ---

function clickCadastrar() {
    const nome = nomePet.value;
    const dono = nomeDono.value;

    if (nome == "" || dono == "") { alert("Preencha nome e dono"); return; }

    let novoBicho = null;

    if (radioCachorro.checked) {
        const port = selectPorte.value;
        novoBicho = new cachorro(nome, dono, port);
    } else {
        const pel = selectPelagem.value;
        novoBicho = new gato(nome, dono, pel);
    }

    meuPetShop.cadastrarPet(novoBicho);
}

function clickAgendar() {
    const nome = buscaNomePet.value;
    const serv = tipoServico.value;
    meuPetShop.agendar(nome, serv);
}

function clickConcluir() {
    const nome = buscaNomePet.value;
    meuPetShop.baixarServico(nome);
}

// --- 9. EVENTOS ---
btCadastrar.addEventListener("click", clickCadastrar);
btAgendar.addEventListener("click", clickAgendar);
btConcluir.addEventListener("click", clickConcluir);

btListarClientes.addEventListener("click", () => meuPetShop.imprimirClientes());
btListarAgenda.addEventListener("click", () => meuPetShop.imprimirAgenda());