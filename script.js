const btnMenu = document.getElementById('btn-menu');
const menuLateral = document.getElementById('menuLateral');

if (btnMenu && menuLateral) {
    btnMenu.addEventListener('click', () => {
        menuLateral.classList.toggle('aberto');
        btnMenu.setAttribute('aria-expanded', menuLateral.classList.contains('aberto'));
    });
}

document.querySelectorAll('.menu-lateral a').forEach(link => {
    link.addEventListener('click', () => {
        if(menuLateral) menuLateral.classList.remove('aberto');
    });
});

const btnAcessibilidade = document.getElementById('btn-acessibilidade');
const painelAcessibilidade = document.getElementById('painel-acessibilidade');

if (btnAcessibilidade && painelAcessibilidade) {
    btnAcessibilidade.addEventListener('click', () => {
        painelAcessibilidade.classList.toggle('escondido');
    });
}

let tamanhoFonteAtual = 16;
function mudarFonte(modificador) {
    tamanhoFonteAtual += modificador;
    if (tamanhoFonteAtual < 12) tamanhoFonteAtual = 12;
    if (tamanhoFonteAtual > 26) tamanhoFonteAtual = 26;
    document.body.style.fontSize = tamanhoFonteAtual + "px";
}

function toggleAltoContraste() {
    document.body.classList.toggle('alto-contraste');
    localStorage.setItem('altoContraste', document.body.classList.contains('alto-contraste'));
}

function toggleMonocromatico() {
    document.body.classList.toggle('monocromatico');
    localStorage.setItem('monocromatico', document.body.classList.contains('monocromatico'));
}

function mudarIdioma(idioma) {
    const textosPt = document.querySelectorAll('.txt-pt');
    const textosEn = document.querySelectorAll('.txt-en');
    if (idioma === 'en') {
        textosPt.forEach(txt => txt.classList.add('escondido'));
        textosEn.forEach(txt => txt.classList.remove('escondido'));
    } else {
        textosEn.forEach(txt => txt.classList.add('escondido'));
        textosPt.forEach(txt => txt.classList.remove('escondido'));
    }
    localStorage.setItem('idioma', idioma);
}

const modalLogin = document.getElementById('modal-login');
let modoCadastro = false;

function abrirModalLogin() {
    if(modalLogin) modalLogin.classList.remove('escondido');
}

function fecharModal() {
    if(modalLogin) {
        modalLogin.classList.add('escondido');
        if(modoCadastro) alternarModalCadastro(); 
    }
}

function alternarModalCadastro() {
    modoCadastro = !modoCadastro; 
    
    const grupoNome = document.getElementById('grupo-nome');
    const tituloModal = document.getElementById('titulo-modal');
    const btnAcao = document.getElementById('btn-acao-modal').querySelector('.txt-pt');
    const textoTroca = document.getElementById('texto-troca-modal');
    const btnTroca = document.getElementById('btn-troca-modal');

    const tituloModalEn = document.getElementById('titulo-modal-en');
    const btnAcaoEn = document.getElementById('btn-acao-modal').querySelector('.txt-en');
    const textoTrocaEn = document.getElementById('texto-troca-modal-en');
    const btnTrocaEn = document.getElementById('btn-troca-modal-en');

    if (modoCadastro) {
        grupoNome.classList.remove('escondido');
        tituloModal.innerText = "Criar Conta";
        tituloModalEn.innerText = "Create Account";
        btnAcao.innerText = "Cadastrar";
        btnAcaoEn.innerText = "Register";
        textoTroca.innerText = "Já tem uma conta?";
        textoTrocaEn.innerText = "Already have an account?";
        btnTroca.innerText = "Fazer Login";
        btnTrocaEn.innerText = "Login";
    } else {
        grupoNome.classList.add('escondido');
        tituloModal.innerText = "Acessar Equilibra";
        tituloModalEn.innerText = "Access Equilibra";
        btnAcao.innerText = "Entrar";
        btnAcaoEn.innerText = "Login";
        textoTroca.innerText = "Primeira vez no Equilibra?";
        textoTrocaEn.innerText = "First time at Equilibra?";
        btnTroca.innerText = "Criar Conta";
        btnTrocaEn.innerText = "Create Account";
    }
}

function fazerLogin() {
    const nomeDigitado = document.getElementById('nome')?.value;
    const emailDigitado = document.getElementById('email').value.toLowerCase().trim();
    const senhaDigitada = document.getElementById('senha').value;
    
    if (modoCadastro) {
        if(nomeDigitado && emailDigitado && senhaDigitada) {
            alert("Conta criada com sucesso! Bem-vindo(a), " + nomeDigitado);
            localStorage.setItem('usuarioLogado', 'true'); 
            localStorage.setItem('nomeUsuario', nomeDigitado); 
            localStorage.setItem('emailUsuario', emailDigitado);
            window.location.href = "gerenciador.html"; 
        } else {
            alert("Preencha todos os campos (Nome, E-mail e Senha).");
        }
    } else {
        if(emailDigitado && senhaDigitada) {
            alert("Sucesso! Seja bem-vindo.");
            localStorage.setItem('usuarioLogado', 'true'); 
            const nomeCurto = emailDigitado.split('@')[0];
            localStorage.setItem('nomeUsuario', nomeCurto); 
            localStorage.setItem('emailUsuario', emailDigitado);
            window.location.href = "gerenciador.html"; 
        } else {
            alert("Preencha e-mail e senha.");
        }
    }
}

function solicitarLogin() {
    abrirModalLogin();
}

function irParaGerenciador() {
    const usuarioLogado = localStorage.getItem('usuarioLogado');
    if (usuarioLogado === 'true') {
        window.location.href = "gerenciador.html";
    } else {
        alert("Para acessar o Gerenciador de Gastos, é necessário se identificar.");
        abrirModalLogin();
    }
}

function fazerLogout() {
    localStorage.setItem('usuarioLogado', 'false');
    localStorage.removeItem('nomeUsuario');
    localStorage.removeItem('emailUsuario');
    window.location.href = "index.html";
}

if(modalLogin) {
    modalLogin.addEventListener("click", (e) => {
        if (e.target === modalLogin) fecharModal();
    });
}
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fecharModal();
});

function abrirModulo(idDoModulo) {
    const todosModulos = document.querySelectorAll('.conteudo-modulo');
    todosModulos.forEach(modulo => {
        if (modulo.id !== idDoModulo) {
            modulo.classList.add('escondido');
        }
    });

    const alvo = document.getElementById(idDoModulo);
    if(alvo) {
        alvo.classList.toggle('escondido');
        if (!alvo.classList.contains('escondido')) {
            alvo.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
}

let transacoes = [];
window.saldoAtual = 0; 
let chaveGavetaUsuario = 'transacoes';

function carregarGerenciador() {
    const nomeExibicao = document.getElementById('nome-exibicao');
    const nomeExibicaoEn = document.getElementById('nome-exibicao-en');
    
    const nomeSalvo = localStorage.getItem('nomeUsuario') || 'Usuário';
    const emailSalvo = localStorage.getItem('emailUsuario') || 'generico';
    
    chaveGavetaUsuario = 'transacoes_' + emailSalvo;
    
    transacoes = JSON.parse(localStorage.getItem(chaveGavetaUsuario)) || [];
    
    if(nomeExibicao && nomeExibicaoEn) {
        nomeExibicao.innerText = nomeSalvo;
        nomeExibicaoEn.innerText = nomeSalvo;
        atualizarPainel();
    }
}

function atualizarPainel() {
    const listaExtrato = document.getElementById('lista-extrato');
    const saldoEl = document.getElementById('valor-saldo');
    if(!listaExtrato || !saldoEl) return;

    listaExtrato.innerHTML = '';
    let saldo = 0;

    if (transacoes.length === 0) {
        listaExtrato.innerHTML = '<li style="color: #64748B; text-align: center; padding: 15px;">Nenhum lançamento registrado ainda.</li>';
    }

    transacoes.forEach(t => {
        const li = document.createElement('li');
        li.className = `item-extrato ${t.tipo}`;
        
        const valorFormatado = t.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        const sinal = t.tipo === 'entrada' ? '+' : '-';
        
        li.innerHTML = `<span>${t.categoria}</span> <span>${sinal} ${valorFormatado}</span>`;
        listaExtrato.appendChild(li);

        if(t.tipo === 'entrada') {
            saldo += t.valor;
        } else {
            saldo -= t.valor;
        }
    });

    window.saldoAtual = saldo;
    saldoEl.innerText = saldo.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function adicionarLancamento(tipo) {
    const categoriaInput = document.getElementById('categoria-lancamento');
    const categoria = categoriaInput.value.trim();
    const valorInput = document.getElementById('valor-lancamento');
    
    const valorTexto = valorInput.value.replace(',', '.');
    const valor = parseFloat(valorTexto);

    if (categoria === "") {
        alert('Por favor, informe uma categoria para o lançamento.');
        return;
    }

    if (isNaN(valor) || valor <= 0) {
        alert('Por favor, insira um valor numérico maior que zero.');
        return;
    }

    transacoes.push({ categoria, valor, tipo });
    
    localStorage.setItem(chaveGavetaUsuario, JSON.stringify(transacoes));
    
    categoriaInput.value = '';
    valorInput.value = ''; 
    
    atualizarPainel(); 
}

function analisarGasto() {
    if (transacoes.length === 0) {
        alert('Você precisa registrar pelo menos uma Entrada (como o seu salário) antes de usar o "Posso Gastar".');
        return;
    }

    const inputAnalise = document.getElementById('valor-analise');
    const resultado = document.getElementById('resultado-analise');

    const valorTexto = inputAnalise.value.replace(',', '.');
    const valorAnaliseNum = parseFloat(valorTexto);

    if (isNaN(valorAnaliseNum) || valorAnaliseNum <= 0) {
        resultado.innerHTML = "⚠️ Por favor, insira o valor da compra que deseja analisar.";
        resultado.style.color = "#F59E0B"; 
        return;
    }

    const saldoSobrando = window.saldoAtual - valorAnaliseNum;
    const margemDezPorcento = window.saldoAtual * 0.1;

    if (saldoSobrando >= margemDezPorcento) {
        resultado.innerHTML = "✅ O valor cabe no seu orçamento e ainda sobrará uma margem segura. Mas lembre-se: compre apenas se for realmente necessário!";
        resultado.style.color = "#10B981"; 
    } else if (saldoSobrando >= 0 && saldoSobrando < margemDezPorcento) {
        resultado.innerHTML = "⚠️ Atenção! Se você fizer essa compra, sobrará muito pouco na sua conta. Avalie bem se é algo urgente.";
        resultado.style.color = "#F59E0B"; 
    } else {
        resultado.innerHTML = "❌ Melhor segurar o cartão! Essa compra vai te deixar no vermelho e pode gerar dívidas.";
        resultado.style.color = "#EF4444"; 
    }
}

window.addEventListener('load', () => {
    const idiomaSalvo = localStorage.getItem('idioma');
    if (idiomaSalvo) mudarIdioma(idiomaSalvo);
    if (localStorage.getItem('altoContraste') === 'true') document.body.classList.add('alto-contraste');
    if (localStorage.getItem('monocromatico') === 'true') document.body.classList.add('monocromatico');
    
    carregarGerenciador();
});