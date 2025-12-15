// --- 1. ELEMENTOS GLOBAIS ---
btCadMedico = document.getElementById("btCadMedico");
btCadPaciente = document.getElementById("btCadPaciente");
btAgendar = document.getElementById("btAgendar");
btFinalizar = document.getElementById("btFinalizar");

// Relatorios
btRelatorioMedicos = document.getElementById("btRelatorioMedicos");
btRelatorioPacientes = document.getElementById("btRelatorioPacientes");
btRelatorioConsultas = document.getElementById("btRelatorioConsultas");
areaRelatorio = document.getElementById("areaRelatorio");

// Inputs Médico
nomeMedico = document.getElementById("nomeMedico");
crm = document.getElementById("crm");
especialidade = document.getElementById("especialidade");

// Inputs Paciente
nomePaciente = document.getElementById("nomePaciente");
cpf = document.getElementById("cpf");
radioParticular = document.getElementById("radioParticular");
radioConvenio = document.getElementById("radioConvenio");

// Inputs Busca
buscaMedico = document.getElementById("buscaMedico");
buscaPaciente = document.getElementById("buscaPaciente");
buscaPacienteFinalizar = document.getElementById("buscaPacienteFinalizar");


// --- 2. CLASSES DE MODELO (HERANÇA) ---

class pessoa {
    nome
    constructor(nome) {
        this.nome = nome;
    }
}

class medico extends pessoa {
    crm
    especialidade
    precoBase // Cada especialidade tem um preço
    
    constructor(nome, crm, especialidade) {
        super(nome);
        this.crm = crm;
        this.especialidade = especialidade;
        
        // Define preço baseado na especialidade (Lógica de Negócio no Construtor)
        if(especialidade == "Clinico") this.precoBase = 200.00;
        else if(especialidade == "Cardiologista") this.precoBase = 400.00;
        else if(especialidade == "Cirurgiao") this.precoBase = 800.00;
    }
}

class paciente extends pessoa {
    cpf
    temConvenio // Boolean
    
    constructor(nome, cpf, temConvenio) {
        super(nome);
        this.cpf = cpf;
        this.temConvenio = temConvenio;
    }
}


// --- 3. CLASSE DE TRANSAÇÃO (CONSULTA) ---

class consulta {
    objMedico    // Objeto Inteiro
    objPaciente  // Objeto Inteiro
    dataHora
    status       // "Agendado" ou "Finalizado"
    valorFinal   // Calculado só no final
    
    constructor(objMedico, objPaciente) {
        this.objMedico = objMedico;
        this.objPaciente = objPaciente;
        this.dataHora = new Date();
        this.status = "Agendado";
        this.valorFinal = 0.00;
    }

    // AQUI ESTÁ A COMPLEXIDADE: O cálculo cruza dados do Médico com o Paciente
    finalizarConsulta() {
        let valor = this.objMedico.precoBase;

        // Se tiver convênio, paga apenas 30% do valor (desconto de 70%)
        if (this.objPaciente.temConvenio == true) {
            valor = valor * 0.30;
        }

        this.valorFinal = valor;
        this.status = "Finalizado";
        return valor;
    }
}


// --- 4. CLASSE GERENCIADORA (SISTEMA) ---

class sistemaClinica {
    listaMedicos = new Set()
    listaPacientes = new Set()
    listaConsultas = new Set()

    constructor() {}

    cadastrarMedico(med) {
        // Verifica CRM duplicado
        let existe = false;
        this.listaMedicos.forEach(m => { if(m.crm == med.crm) existe = true; });
        
        if(existe) { alert("CRM já cadastrado!"); return; }

        this.listaMedicos.add(med);
        alert("Médico cadastrado: " + med.nome);
    }

    cadastrarPaciente(pac) {
        this.listaPacientes.add(pac);
        alert("Paciente cadastrado: " + pac.nome);
    }

    agendarConsulta(nomeMed, nomePac) {
        // Busca Manual nos Sets
        let medEncontrado = undefined;
        let pacEncontrado = undefined;

        this.listaMedicos.forEach(m => { 
            if(m.nome == nomeMed) medEncontrado = m; 
        });

        this.listaPacientes.forEach(p => { 
            if(p.nome == nomePac) pacEncontrado = p; 
        });

        if(!medEncontrado || !pacEncontrado) {
            alert("Médico ou Paciente não encontrados!");
            return;
        }

        // Cria a transação
        let novaConsulta = new consulta(medEncontrado, pacEncontrado);
        this.listaConsultas.add(novaConsulta);
        alert("Consulta Agendada com Sucesso!");
    }

    baixarConsulta(nomePac) {
        let consultaPendente = undefined;

        // Procura consulta desse paciente que ainda não foi finalizada
        this.listaConsultas.forEach(c => {
            if(c.objPaciente.nome == nomePac && c.status == "Agendado") {
                consultaPendente = c;
            }
        });

        if(!consultaPendente) {
            alert("Nenhuma consulta agendada encontrada para este paciente.");
            return;
        }

        // Executa o cálculo complexo
        let valorPagar = consultaPendente.finalizarConsulta();
        
        alert(`Atendimento Finalizado!\nPaciente: ${consultaPendente.objPaciente.nome}\nMédico: ${consultaPendente.objMedico.nome}\nValor a Pagar: R$ ${valorPagar.toFixed(2)}`);
    }

    // RELATÓRIOS (JSON STRINGIFY)
    gerarRelatorio(tipo) {
        areaRelatorio.innerHTML = "";
        let listaAlvo = null;

        if(tipo == 'medico') listaAlvo = this.listaMedicos;
        else if(tipo == 'paciente') listaAlvo = this.listaPacientes;
        else if(tipo == 'consulta') listaAlvo = this.listaConsultas;

        listaAlvo.forEach(item => {
            areaRelatorio.innerHTML += JSON.stringify(item) + "<br><hr>";
        });
    }
}

// INSTÂNCIA
clinicaCentral = new sistemaClinica();


// --- 5. FUNÇÕES DE CLICK ---

function clickCadMedico() {
    if(nomeMedico.value == "") return;
    let novo = new medico(nomeMedico.value, crm.value, especialidade.value);
    clinicaCentral.cadastrarMedico(novo);
}

function clickCadPaciente() {
    if(nomePaciente.value == "") return;
    
    // Verifica qual radio está marcado
    let temConv = false;
    if(radioConvenio.checked) temConv = true;

    let novo = new paciente(nomePaciente.value, cpf.value, temConv);
    clinicaCentral.cadastrarPaciente(novo);
}

function clickAgendar() {
    clinicaCentral.agendarConsulta(buscaMedico.value, buscaPaciente.value);
}

function clickFinalizar() {
    clinicaCentral.baixarConsulta(buscaPacienteFinalizar.value);
}


// --- 6. EVENTOS ---
btCadMedico.addEventListener("click", clickCadMedico);
btCadPaciente.addEventListener("click", clickCadPaciente);
btAgendar.addEventListener("click", clickAgendar);
btFinalizar.addEventListener("click", clickFinalizar);

btRelatorioMedicos.addEventListener("click", () => clinicaCentral.gerarRelatorio('medico'));
btRelatorioPacientes.addEventListener("click", () => clinicaCentral.gerarRelatorio('paciente'));
btRelatorioConsultas.addEventListener("click", () => clinicaCentral.gerarRelatorio('consulta'));