


class SistemaCadastro {
    constructor() {
        this.participantes = [];
        this.contadorId = 0;
        this.init();
    }

    init() {
        
        document.addEventListener('DOMContentLoaded', () => {
            this.setupEventListeners();
            this.atualizarContadores();
        });
    }

    setupEventListeners() {
        const form = document.getElementById('cadastroForm');
        if (form) {
            form.addEventListener('submit', (e) => this.handleSubmit(e));
        }

        
        const campos = ['nome', 'email', 'senha'];
        campos.forEach(campo => {
            const elemento = document.getElementById(campo);
            if (elemento) {
                elemento.addEventListener('blur', () => this.validarCampo(campo));
                elemento.addEventListener('input', () => this.limparErro(campo));
            }
        });
    }

    handleSubmit(event) {
        event.preventDefault();
        
        const botao = event.target.querySelector('button[type="submit"]');
        this.mostrarLoading(botao);

        
        setTimeout(() => {
            if (this.validarFormulario()) {
                this.adicionarParticipante();
                this.limparFormulario();
                this.mostrarSucesso();
            }
            this.esconderLoading(botao);
        }, 800);
    }

    validarFormulario() {
        let valido = true;
        
        
        if (!this.validarCampo('nome')) {
            valido = false;
        }
        
        
        if (!this.validarCampo('email')) {
            valido = false;
        }
        
        
        if (!this.validarCampo('senha')) {
            valido = false;
        }

        return valido;
    }

    validarCampo(campo) {
        const elemento = document.getElementById(campo);
        const valor = elemento.value.trim();
        let valido = true;
        let mensagem = '';

        switch (campo) {
            case 'nome':
                if (!valor) {
                    mensagem = 'Nome é obrigatório.';
                    valido = false;
                } else if (valor.length < 2) {
                    mensagem = 'Nome deve ter pelo menos 2 caracteres.';
                    valido = false;
                } else if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(valor)) {
                    mensagem = 'Nome deve conter apenas letras e espaços.';
                    valido = false;
                }
                break;

            case 'email':
                if (!valor) {
                    mensagem = 'Email é obrigatório.';
                    valido = false;
                } else if (!this.validarFormatoEmail(valor)) {
                    mensagem = 'Formato de email inválido.';
                    valido = false;
                } else if (this.emailJaExiste(valor)) {
                    mensagem = 'Este email já está cadastrado.';
                    valido = false;
                }
                break;

            case 'senha':
                if (!valor) {
                    mensagem = 'Senha é obrigatória.';
                    valido = false;
                } else if (valor.length < 6) {
                    mensagem = 'Senha deve ter pelo menos 6 caracteres.';
                    valido = false;
                }
                break;
        }

        this.mostrarErro(campo, mensagem, !valido);
        return valido;
    }

    validarFormatoEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    emailJaExiste(email) {
        return this.participantes.some(p => p.email.toLowerCase() === email.toLowerCase());
    }

    mostrarErro(campo, mensagem, temErro) {
        const elemento = document.getElementById(campo);
        const errorDiv = document.getElementById(campo + 'Error');
        
        if (temErro) {
            elemento.classList.add('is-invalid', 'shake');
            elemento.classList.remove('is-valid');
            if (errorDiv) {
                errorDiv.textContent = mensagem;
            }
            
            
            setTimeout(() => {
                elemento.classList.remove('shake');
            }, 500);
        } else {
            elemento.classList.remove('is-invalid');
            elemento.classList.add('is-valid');
            if (errorDiv) {
                errorDiv.textContent = '';
            }
        }
    }

    limparErro(campo) {
        const elemento = document.getElementById(campo);
        const errorDiv = document.getElementById(campo + 'Error');
        
        elemento.classList.remove('is-invalid', 'is-valid');
        if (errorDiv) {
            errorDiv.textContent = '';
        }
    }

    adicionarParticipante() {
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        
        const participante = {
            id: ++this.contadorId,
            nome: nome,
            email: email,
            dataHora: new Date().toLocaleString('pt-BR')
        };

        this.participantes.push(participante);
        this.renderizarParticipante(participante);
        this.atualizarContadores();
        this.esconderMensagemVazia();
    }

    renderizarParticipante(participante) {
        const lista = document.getElementById('listaParticipantes');
        
        const itemHTML = `
            <div class="list-group-item participante-novo" id="participante-${participante.id}">
                <div class="d-flex justify-content-between align-items-start">
                    <div class="flex-grow-1">
                        <div class="d-flex align-items-center mb-2">
                            <i class="bi bi-person-circle text-primary me-2 fs-4"></i>
                            <div>
                                <h6 class="mb-0 fw-bold">${participante.nome}</h6>
                                <small class="text-muted">
                                    <i class="bi bi-envelope me-1"></i>${participante.email}
                                </small>
                            </div>
                        </div>
                        <small class="text-muted">
                            <i class="bi bi-clock me-1"></i>Cadastrado em: ${participante.dataHora}
                        </small>
                    </div>
                    <button class="btn btn-danger btn-sm ms-2" onclick="sistemaCadastro.removerParticipante(${participante.id})" title="Remover participante">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </div>
        `;

        lista.insertAdjacentHTML('beforeend', itemHTML);
    }

    removerParticipante(id) {
        
        if (confirm('Tem certeza que deseja remover este participante?')) {
            
            this.participantes = this.participantes.filter(p => p.id !== id);
            
            
            const elemento = document.getElementById(`participante-${id}`);
            if (elemento) {
                elemento.style.transition = 'all 0.3s ease';
                elemento.style.transform = 'translateX(-100%)';
                elemento.style.opacity = '0';
                
                setTimeout(() => {
                    elemento.remove();
                    this.atualizarContadores();
                    this.verificarMensagemVazia();
                }, 300);
            }
        }
    }

    atualizarContadores() {
        const total = this.participantes.length;
        
        
        const contador = document.getElementById('contadorParticipantes');
        if (contador) {
            contador.textContent = total;
        }
        
        
        const totalCadastrados = document.getElementById('totalCadastrados');
        if (totalCadastrados) {
            totalCadastrados.textContent = total;
        }
    }

    verificarMensagemVazia() {
        const mensagem = document.getElementById('mensagemVazia');
        if (this.participantes.length === 0) {
            mensagem.style.display = 'block';
        }
    }

    esconderMensagemVazia() {
        const mensagem = document.getElementById('mensagemVazia');
        if (mensagem) {
            mensagem.style.display = 'none';
        }
    }

    limparFormulario() {
        const form = document.getElementById('cadastroForm');
        if (form) {
            form.reset();
            
            
            const campos = ['nome', 'email', 'senha'];
            campos.forEach(campo => {
                this.limparErro(campo);
            });
        }
    }

    mostrarSucesso() {
        
        const alerta = document.createElement('div');
        alerta.className = 'alert alert-success alert-dismissible fade show position-fixed';
        alerta.style.cssText = 'top: 20px; right: 20px; z-index: 1050; min-width: 300px;';
        alerta.innerHTML = `
            <i class="bi bi-check-circle me-2"></i>
            <strong>Sucesso!</strong> Participante cadastrado com sucesso.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(alerta);
        
        
        setTimeout(() => {
            if (alerta.parentNode) {
                alerta.remove();
            }
        }, 3000);
    }

    mostrarLoading(botao) {
        botao.classList.add('loading');
        botao.disabled = true;
    }

    esconderLoading(botao) {
        botao.classList.remove('loading');
        botao.disabled = false;
    }

    
    exportarDados() {
        if (this.participantes.length === 0) {
            alert('Nenhum participante para exportar.');
            return;
        }

        const dados = {
            evento: 'COP-30 Belém 2024',
            dataExportacao: new Date().toLocaleString('pt-BR'),
            totalParticipantes: this.participantes.length,
            participantes: this.participantes
        };

        const json = JSON.stringify(dados, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `participantes-cop30-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}


const sistemaCadastro = new SistemaCadastro();


document.addEventListener('DOMContentLoaded', function() {
    
    const cardHeader = document.querySelector('#listaParticipantes').closest('.card').querySelector('.card-header');
    if (cardHeader) {
        const btnExportar = document.createElement('button');
        btnExportar.className = 'btn btn-outline-light btn-sm ms-2';
        btnExportar.innerHTML = '<i class="bi bi-download me-1"></i>Exportar';
        btnExportar.onclick = () => sistemaCadastro.exportarDados();
        cardHeader.appendChild(btnExportar);
    }

    
    const titulo = document.querySelector('header h1');
    if (titulo) {
        const textoOriginal = titulo.textContent;
        titulo.textContent = '';
        let i = 0;
        
        const digitarTitulo = () => {
            if (i < textoOriginal.length) {
                titulo.textContent += textoOriginal.charAt(i);
                i++;
                setTimeout(digitarTitulo, 100);
            }
        };
        
        setTimeout(digitarTitulo, 500);
    }
});

