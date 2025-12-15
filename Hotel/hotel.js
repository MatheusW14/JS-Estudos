// --- CAPTURA DE ELEMENTOS  ---
btCheckIn = document.getElementById("btCheckIn");
btCheckOut = document.getElementById("btCheckOut");
btListarHospedes = document.getElementById("btListarHospedes");
btHistorico = document.getElementById("btHistorico");

// Inputs gerais
nomeHospede = document.getElementById("nomeHospede");
cpfHospede = document.getElementById("cpfHospede");
numeroQuarto = document.getElementById("numeroQuarto");
quartoSaida = document.getElementById("quartoSaida");

// Radios e Divs
radioSimples = document.getElementById("radioSimples");
radioLuxo = document.getElementById("radioLuxo");

// --- LÓGICA VISUAL (Troca os inputs dependendo do rádio) ---
function alteraTipoQuarto(event) {
    document.getElementById('divradioSimples').style.display = 'none';
    document.getElementById('divradioLuxo').style.display = 'none';
    
    // Mostra a div correspondente ao ID do radio clicado
    document.getElementById('div' + event.currentTarget.id).style.display = 'block';
}

radioSimples.addEventListener("change", alteraTipoQuarto);
radioLuxo.addEventListener("change", alteraTipoQuarto);


// --- CLASSES DE MODELO (QUARTO) ---

class quarto {
    numero
    precoBase
    constructor(numero, precoBase) {
        this.numero = numero;
        this.precoBase = precoBase;
    }
}

class simples extends quarto {
    temArCondicionado
    constructor(numero, temArCondicionado) {
        super(numero, 100.00); // Preço base fixo
        this.temArCondicionado = temArCondicionado;
    }
}

class luxo extends quarto {
    temHidromassagem
    constructor(numero, temHidromassagem) {
        super(numero, 250.00); // Preço base mais caro
        this.temHidromassagem = temHidromassagem;
    }
}

// --- CLASSE DE REGISTRO (A "COMANDA") ---
class hospedagem {
    quartoOcupado // Objeto do quarto
    nomeHospede
    cpf
    dataIn
    dataOut = false // Começa falso
    
    constructor(quartoOcupado, nomeHospede, cpf) {
        this.quartoOcupado = quartoOcupado;
        this.nomeHospede = nomeHospede;
        this.cpf = cpf;
        this.dataIn = new Date();
    }

    registrarSaida() {
        this.dataOut = new Date();
    }
}


// --- CLASSE GERENCIADORA (HOTEL) ---
class hotel {
    listaHospedagens = new Set() // Usando Set conforme o professor
    relatorioCampo

    constructor() {
        this.relatorioCampo = document.getElementById('relatorios');
    }

    fazerCheckIn(objHospedagem) {
        this.listaHospedagens.add(objHospedagem);
        alert("Check-in realizado com sucesso!");
    }

    fazerCheckOut(numeroQuarto) {
        let hospedagemEncontrada = undefined;

        // Varre o Set procurando o quarto que NÃO saiu ainda
        this.listaHospedagens.forEach(h => {
            // Verifica se é o quarto certo E se ainda está ocupado (!dataOut)
            if (h.quartoOcupado.numero == numeroQuarto && !h.dataOut) {
                hospedagemEncontrada = h;
            }
        });

        if (!hospedagemEncontrada) {
            alert("Quarto não encontrado ou já está vazio.");
            return;
        }

        hospedagemEncontrada.registrarSaida();
        alert("Check-out realizado! Quarto liberado.");
    }

    // Relatório usando JSON.stringify (Estilo Professor)
    listarHospedesAtuais() {
        this.relatorioCampo.innerHTML = '<h4>Hóspedes Atuais:</h4>';
        this.listaHospedagens.forEach(h => {
            if (!h.dataOut) { // Só quem não saiu
                this.relatorioCampo.innerHTML += JSON.stringify(h) + '<br><br>';
            }
        });
    }

    listarHistorico() {
        this.relatorioCampo.innerHTML = '<h4>Histórico Completo:</h4>';
        this.listaHospedagens.forEach(h => {
            this.relatorioCampo.innerHTML += JSON.stringify(h) + '<br><hr>';
        });
    }
}

// --- INSTÂNCIA GLOBAL ---
hotelCentral = new hotel();


// --- FUNÇÕES DOS BOTÕES (CONTROLADORES) ---

function clickCheckIn() {
    const nome = nomeHospede.value;
    const cpf = cpfHospede.value;
    const num = numeroQuarto.value;

    if (nome == "" || num == "") {
        alert("Preencha os dados!");
        return;
    }

    // Verificar se quarto já está ocupado (Função auxiliar)
    if (verificarQuartoOcupado(num)) {
        alert("Erro: Este quarto já está ocupado!");
        return;
    }

    let novoQuarto = null;

    if (radioSimples.checked) {
        const ar = document.getElementById("inputAr").value;
        novoQuarto = new simples(num, ar);
    } else {
        const hidro = document.getElementById("inputHidro").value;
        novoQuarto = new luxo(num, hidro);
    }

    // Cria o registro da hospedagem
    const novaHospedagem = new hospedagem(novoQuarto, nome, cpf);

    // Manda para o hotel
    hotelCentral.fazerCheckIn(novaHospedagem);
}

function clickCheckOut() {
    const num = quartoSaida.value;
    hotelCentral.fazerCheckOut(num);
}

// Função Auxiliar (Fora da classe, igual ele fez com 'placaCadastrada')
function verificarQuartoOcupado(numero) {
    let ocupado = false;
    hotelCentral.listaHospedagens.forEach(h => {
        if (h.quartoOcupado.numero == numero && !h.dataOut) {
            ocupado = true;
        }
    });
    return ocupado;
}


// --- EVENT LISTENERS ---
btCheckIn.addEventListener("click", clickCheckIn);
btCheckOut.addEventListener("click", clickCheckOut);

btListarHospedes.addEventListener("click", function() {
    hotelCentral.listarHospedesAtuais();
});

btHistorico.addEventListener("click", function() {
    hotelCentral.listarHistorico();
});