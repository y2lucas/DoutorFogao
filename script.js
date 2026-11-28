// =========================================================
// BANCO DE DADOS DOS SERVIÇOS (Exatamente conforme solicitado)
// =========================================================
const servicosData = {
    fogao: {
        titulo: "Conserto e Manutenção de Fogão",
        badge: "Todas as Marcas Nacionais",
        subtitulo: "Atendimento completo a domicílio para fogões de piso e cooktop. Escolha o serviço desejado:",
        itens: [
            { nome: "Reparo geral de funcionamento", icone: "bi-tools" },
            { nome: "Desobstrução de bocas e queimadores", icone: "bi-fire" },
            { nome: "Limpeza técnica de forno", icone: "bi-stars" },
            { nome: "Regulagem de chama e temperatura", icone: "bi-sliders" },
            { nome: "Instalação completa de fogão", icone: "bi-house-gear" },
            { nome: "Troca de registro, tubulação e mangueiras", icone: "bi-shield-check" }
        ]
    },
    geladeira: {
        titulo: "Conserto e Manutenção de Geladeira",
        badge: "Refrigeração Residencial",
        subtitulo: "Diagnóstico técnico na sua casa para geladeiras convencionais e Frost Free. Escolha o serviço:",
        itens: [
            { nome: "Troca de compressor (motor)", icone: "bi-cpu" },
            { nome: "Avaliação completa de rede sensora", icone: "bi-activity" },
            { nome: "Troca e reparo de placa eletrônica", icone: "bi-motherboard" },
            { nome: "Troca de moto ventilador", icone: "bi-fan" },
            { nome: "Troca de resistência de degelo", icone: "bi-thermometer-snow" }
        ]
    },
    maquina: {
        titulo: "Conserto de Máquina de Lavar",
        badge: "Lavanderia • Todas as Marcas",
        subtitulo: "Manutenção preventiva e corretiva a domicílio. Selecione o tipo de conserto necessário:",
        itens: [
            { nome: "Limpeza periódica e higienização interna", icone: "bi-droplet-half" },
            { nome: "Troca de mecanismo completo", icone: "bi-gear-wide-connected" },
            { nome: "Troca de placa de potência", icone: "bi-motherboard" },
            { nome: "Troca de válvula de entrada de água", icone: "bi-moisture" },
            { nome: "Troca de eletrobomba de drenagem", icone: "bi-arrow-repeat" }
        ]
    }
};

// =========================================================
// INICIALIZAÇÃO E INTERATIVIDADE DO MODAL DE SERVIÇOS
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
    const whatsappNumero = "555491920998";
    const modalElement = document.getElementById("serviceDetailsModal");
    const serviceModal = new bootstrap.Modal(modalElement);

    const modalTitle = document.getElementById("modalTitle");
    const modalBadge = document.getElementById("modalBadge");
    const modalSubtitle = document.getElementById("modalSubtitle");
    const modalServicesList = document.getElementById("modalServicesList");
    const modalWhatsappBtn = document.getElementById("modalWhatsappBtn");

    let aparelhoAtual = "";
    let servicoSelecionado = "";

    // Função para atualizar o link do WhatsApp com a escolha do cliente
    function atualizarLinkWhatsapp() {
        let mensagem = `Olá Doutor Fogão! Preciso de atendimento a domicílio para *${aparelhoAtual}*.`;
        if (servicoSelecionado) {
            mensagem += ` Serviço específico: *${servicoSelecionado}*.`;
        }
        modalWhatsappBtn.href = `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
    }

    // Escuta o clique nos botões "Ver tipos de conserto" dos cards
    document.querySelectorAll(".btn-service-action").forEach(botao => {
        botao.addEventListener("click", () => {
            const tipo = botao.getAttribute("data-appliance");
            const dados = servicosData[tipo];

            if (!dados) return;

            aparelhoAtual = dados.titulo;
            servicoSelecionado = "";

            // Preenche cabeçalho do Modal
            modalTitle.textContent = dados.titulo;
            modalBadge.textContent = dados.badge;
            modalSubtitle.textContent = dados.subtitulo;

            // Limpa e cria os botões interativos de cada tipo de conserto
            modalServicesList.innerHTML = "";
            dados.itens.forEach(item => {
                const col = document.createElement("div");
                col.className = "col-md-6";

                col.innerHTML = `
                    <div class="repair-option-item">
                        <i class="bi ${item.icone} text-red fs-5"></i>
                        <span class="fw-semibold small text-navy">${item.nome}</span>
                    </div>
                `;

                // Permite o cliente clicar no serviço específico para destacá-lo
                const optionCard = col.querySelector(".repair-option-item");
                optionCard.addEventListener("click", () => {
                    document.querySelectorAll(".repair-option-item").forEach(el => el.classList.remove("selected"));
                    optionCard.classList.add("selected");
                    servicoSelecionado = item.nome;
                    atualizarLinkWhatsapp();
                });

                modalServicesList.appendChild(col);
            });

            atualizarLinkWhatsapp();
            serviceModal.show();
        });
    });

    // Fecha o menu mobile automaticamente ao clicar em um link
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    const navbarCollapse = document.getElementById("navbarNav");
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (navbarCollapse.classList.contains("show")) {
                new bootstrap.Collapse(navbarCollapse).hide();
            }
        });
    });
});