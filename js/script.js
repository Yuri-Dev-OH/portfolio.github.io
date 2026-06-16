// ============================================================
//  script.js  –  Front-end Estático do Portfólio (GitHub Pages)
// ============================================================

// ── 1. BANCO DE DADOS LOCAL (Substitui a API e o server.js) ──
const db = {
    perfil: {
        nome:      "Yuri Gonçalves de Souza",
        subtitulo: "Desenvolvedor de Software Multiplataforma",
        foto:      "img/yuri.png",
        bio:       "Sou Yuri Gonçalves de Souza, estudante de Desenvolvimento de Software Multiplataforma na Fatec São José dos Campos. Entusiasta de tecnologia e hardware, busco aplicar meus conhecimentos em análise de dados e desenvolvimento web para criar soluções eficientes. Atualmente estou focado em conquistar minha primeira oportunidade profissional na área da computação.",
        objetivo:  "Atuar como Desenvolvedor Full Stack, com interesse em aplicações web, modelagem e administração de bancos de dados.",
        areasInteresse: ["Desenvolvimento Web", "Banco de Dados"],
        email:     "yurigoncalvesds@gmail.com",
        whatsapp:  "(12) 9 7408-8598",
        local:     "São José dos Campos – SP",
        github:    "https://github.com/Yuri-Dev-OH",
        linkedin:  "https://www.linkedin.com/in/yurigonçalvesds"
    },
    formacoes: [
        { id: 1, tipo: "Superior", curso: "Desenvolvimento de Software Multiplataforma (DSM)", instituicao: "Fatec São José dos Campos", periodo: "08/2025 – 07/2028 (cursando)" },
        { id: 2, tipo: "Técnico", curso: "Técnico em Desenvolvimento de Sistemas", instituicao: "Etec São José dos Campos", periodo: "02/2024 – 06/2025 (concluído)" }
    ],

    // ── PROJETOS ──────────────────────────────────────────────
    // Cada projeto segue o roteiro: identificador (semestre/ano),
    // empresa parceira, problema, solução, link do repositório,
    // tecnologias (com indicação de uso), contribuições pessoais,
    // hard skills (com nível) e soft skills (com exemplo real).
    projetos: [
        {
            id: 1,
            identificador: "1º Semestre – 2025-2",
            titulo: "Gráficos Demográficos de SJC",
            empresaParceira: "Fatec SJC – Profª responsável pelos requisitos da disciplina",
            problema: "A Prefeitura e os munícipes de São José dos Campos têm dificuldade em consultar e interpretar os dados demográficos do Censo do IBGE, que ficam dispersos em planilhas e relatórios extensos. Por estarem em formatos pouco acessíveis e sem visualização gráfica, esses dados acabam pouco utilizados para entender a realidade dos bairros da cidade, mesmo sendo informações públicas e relevantes para o planejamento urbano e social.",
            solucao: "Desenvolvemos uma plataforma <strong>web</strong> que reúne os dados do Censo Demográfico do IBGE (2010 e 2022) e da base SidraPy, permitindo filtrar informações por bairro, período e indicador. O site apresenta tabelas e gráficos interativos, além de um mapa dinâmico do município dividido por zonas, facilitando a visualização e a comparação dos dados demográficos pelos usuários.",
            imagem: "img/codewave.png",
            link: "https://github.com/guilhermefpo/CodeWave",
            tecnologias: [
                { nome: "Python", onde: "Linguagem principal para tratamento e análise dos dados demográficos." },
                { nome: "Flask", onde: "Back-end da aplicação web e disponibilização das rotas de dados." },
                { nome: "Pandas", onde: "Manipulação e tratamento das bases do Censo IBGE e SidraPy." },
                { nome: "Google Colab", onde: "Prototipação e geração das primeiras tabelas/visualizações dos dados." },
                { nome: "HTML/CSS/JavaScript", onde: "Construção das páginas, estilização visual e interatividade das tabelas e do mapa." },
                { nome: "Git/GitHub", onde: "Versionamento do código e documentação do projeto/backlog das sprints." }
            ],
            contribuicoesPessoais: `
                <p>Atuei como <strong>Desenvolvedor</strong> ao longo das três sprints do projeto.</p>
                <p><strong>1ª Sprint:</strong> Construí algumas das tabelas visuais a partir dos dados do Censo Demográfico do IBGE (2010 e 2022) e da base SidraPy, utilizando Google Colab, Flask e Pandas. Também gravei o vídeo de demonstração das tabelas para a apresentação do MVP (Produto Mínimo Viável).</p>
                <p><strong>2ª Sprint:</strong> Fui responsável pela integração das tabelas interativas e do mapa dinâmico do município (dividido por zonas) ao site visual; gravei o vídeo de demonstração do MVP da Sprint 2, com foco na tabela interativa e no mapa dinâmico da cidade; cuidei da estilização do site, adequando as cores definidas pela equipe, os alinhamentos e a usabilidade; e atualizei a documentação do GitHub, organizando os objetivos descritos no backlog das sprints.</p>
                <p><strong>3ª Sprint:</strong> Criei a página "Sobre", contendo o objetivo do projeto e informações sobre os membros da equipe, e a página "Review", para os usuários enviarem feedback com notas de 1 a 5 e comentários. Também atualizei a documentação do GitHub e gravei o vídeo do MVP final, demonstrando o site finalizado.</p>
            `,
            hardSkills: [
                { nome: "Python", nivel: "Faço/uso com autonomia" },
                { nome: "Flask", nivel: "Faço/uso com ajuda" },
                { nome: "Pandas", nivel: "Faço/uso com autonomia" },
                { nome: "HTML/CSS", nivel: "Faço/uso com autonomia" },
                { nome: "Git/GitHub", nivel: "Faço/uso com autonomia" }
            ],
            softSkills: [
                {
                    nome: "Organização",
                    exemplo: "Na 2ª Sprint, ao assumir a documentação do GitHub, reorganizei o backlog das sprints, separando claramente o que já havia sido entregue do que ainda estava pendente, o que facilitou o acompanhamento do progresso pela equipe nas reuniões seguintes."
                },
                {
                    nome: "Comunicação",
                    exemplo: "Durante a definição da estilização do site na 2ª Sprint, conduzi uma conversa com a equipe para alinhar quais cores e fontes seriam usadas, explicando como as escolhas impactariam a legibilidade dos gráficos, o que evitou retrabalho posterior na interface."
                },
                {
                    nome: "Resolução de Problemas",
                    exemplo: "Ao integrar o mapa dinâmico por zonas com as tabelas interativas na 2ª Sprint, percebi que os dados não estavam sincronizados ao trocar de bairro; investiguei a estrutura dos dados e ajustei a forma como eram filtrados, resolvendo a inconsistência antes da gravação do MVP."
                }
            ]
        },
        {
            id: 2,
            identificador: "2º Semestre – 2026-1",
            titulo: "Cadastro de Normas Técnicas Aeronáuticas",
            empresaParceira: "AKAER Engenharia (área de Engenharia de Sistemas Aeronáuticos)",
            problema: "A AKAER trabalhava com um processo de análise de requisitos normativos aeronáuticos manual e descentralizado: as normas e seus requisitos vinculados ficavam dispersos em diferentes documentos e meios, sem uma organização hierárquica entre eles. Isso aumentava o tempo necessário para localizar e correlacionar requisitos, além de elevar o risco de inconsistências na interpretação técnica pelos profissionais responsáveis pela Engenharia de Sistemas Aeronáuticos.",
            solucao: "Desenvolvemos uma plataforma <strong>web</strong> para centralizar, organizar e correlacionar requisitos normativos aeronáuticos. O sistema permite o cadastro de normas e de suas notas/requisitos vinculados, com autenticação de usuários, visualização contextualizada (texto normativo, interpretação técnica, abordagens aceitáveis e pontos de atenção) e navegação por filtros, transformando o processo manual em uma fonte de dados rastreável e organizada.",
            imagem: "img/akaer.png",
            link: "https://github.com/Giommn/CodeWave-2DSM-API",
            tecnologias: [
                { nome: "React", onde: "Construção das telas de cadastro de normas, cadastro/exibição de notas, login e área de histórico." },
                { nome: "TypeScript", onde: "Tipagem do front-end e do back-end, reduzindo erros em tempo de desenvolvimento." },
                { nome: "Node.js", onde: "API REST do sistema, incluindo o middleware de autenticação (login) e as rotas de normas e notificações." },
                { nome: "Prisma", onde: "ORM utilizado para acesso e manipulação do banco de dados MySQL." },
                { nome: "MySQL", onde: "Banco de dados relacional onde são armazenadas as normas, notas, usuários e o histórico de acessos." }
            ],
            contribuicoesPessoais: `
                <p>Atuei como <strong>Desenvolvedor</strong> ao longo das três sprints do projeto.</p>
                <p><strong>1ª Sprint:</strong> Desenvolvi a tela de cadastro de notas e o middleware de autenticação (login), responsável por validar o acesso dos usuários às rotas protegidas da aplicação.</p>
                <p><strong>2ª Sprint:</strong> Implementei o modal de cadastro de normas e a tela de exibição das normas cadastradas, permitindo a visualização organizada dos registros inseridos no sistema.</p>
                <p><strong>3ª Sprint:</strong> Desenvolvi a funcionalidade de notificação de normas cadastradas, criei a área de histórico de normas acessadas pelo usuário e gravei o vídeo de demonstração do MVP (Mínimo Produto Viável).</p>
            `,
            hardSkills: [
                { nome: "React", nivel: "Faço/uso com autonomia" },
                { nome: "TypeScript", nivel: "Faço/uso com ajuda" },
                { nome: "Node.js", nivel: "Faço/uso com ajuda" },
                { nome: "Prisma", nivel: "Faço/uso com ajuda" },
                { nome: "MySQL", nivel: "Faço/uso com autonomia" }
            ],
            softSkills: [
                {
                    nome: "Resolução de Problemas",
                    exemplo: "Na 1ª Sprint, ao implementar o middleware de autenticação, identifiquei que rotas sensíveis do sistema poderiam ser acessadas sem login válido; ajustei a lógica de verificação de token para bloquear esses acessos antes que chegassem às rotas de normas e notas."
                },
                {
                    nome: "Organização",
                    exemplo: "Na 2ª Sprint, ao desenvolver o modal de cadastro de normas junto com a tela de exibição, organizei os campos do formulário em etapas lógicas, facilitando a revisão dos dados pelo usuário antes de salvar o registro."
                },
                {
                    nome: "Aprendizado Contínuo",
                    exemplo: "Na 3ª Sprint, para implementar a funcionalidade de notificação de normas cadastradas, precisei estudar como estruturar esse tipo de aviso dentro da aplicação React/Node já existente, aplicando o que aprendi diretamente na área de histórico de acessos."
                }
            ]
        }
    ],

    cursos: [
        { id: 1, titulo: "Escola de Inovadores", entidade: "Inova CPS / Centro Paula Souza", horas: 40, ano: 2025, pdf: "arquivos/CERTIFICADO_-_2025-2.pdf" },
        { id: 2, titulo: "Introdução ao Scrum", entidade: "FGV Online", horas: 6, ano: 2025, pdf: "arquivos/14502219_certificado_Fgv.pdf" },
        { id: 3, titulo: "Fundamentos da Informática (Hardware & Software)", entidade: "Fundação Bradesco", horas: 7, ano: 2025, pdf: "" }
    ],

    // ── Participação em Eventos e Atividades Extracurriculares ──
    eventos: [
        // Exemplo de estrutura — atualize conforme novas participações:
        // { id: 1, titulo: "Semana de Tecnologia FATEC 2026", tipo: "Workshop", descricao: "Participação em workshops sobre Inteligência Artificial e Cloud Computing.", ano: 2026 }
    ],

    hardSkills: [
        { id: 1, nome: "HTML5", icone: "devicon-html5-plain", descricao: "Estruturas web semânticas e acessíveis." },
        { id: 2, nome: "CSS3", icone: "devicon-css3-plain", descricao: "Design responsivo e animações modernas." },
        { id: 3, nome: "JavaScript", icone: "devicon-javascript-plain", descricao: "Interatividade e lógica no navegador." },
        { id: 4, nome: "Python", icone: "devicon-python-plain", descricao: "Análise de dados e back-end com Flask." },
        { id: 5, nome: "MySQL", icone: "devicon-mysql-plain", descricao: "Modelagem e gerenciamento de bancos de dados." },
        { id: 6, nome: "Git/GitHub", icone: "devicon-github-original", descricao: "Versionamento de código e colaboração." }
    ],
    softSkills: [
        { id: 1, emoji: "🤝", nome: "Trabalho em Equipe", descricao: "Experiência com metodologias ágeis (Scrum)." },
        { id: 2, emoji: "💬", nome: "Comunicação", descricao: "Clara e objetiva em ambientes técnicos." },
        { id: 3, emoji: "📋", nome: "Organização", descricao: "Gestão de tarefas e prioridades." },
        { id: 4, emoji: "🔍", nome: "Resolução de Problemas", descricao: "Análise lógica e pensamento crítico." },
        { id: 5, emoji: "📚", nome: "Aprendizado Contínuo", descricao: "Curiosidade e adaptação a novas tecnologias." }
    ]
};

// ── 2. INICIALIZAÇÃO ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    exibirSaudacao();
    carregarTudo();
});

// ── 3. LÓGICA E RENDERIZAÇÃO ─────────────────────────────────
function exibirSaudacao() {
    const hora  = new Date().getHours();
    const badge = document.getElementById('greeting-badge');
    const texto = document.getElementById('greeting-text');
    const gif   = document.getElementById('greeting-gif');

    let saudacao, gifSrc;

    if (hora >= 5 && hora < 12) {
        saudacao = 'Bom dia! ☀️';
        gifSrc   = 'img/gifs/morning.gif';
    } else if (hora >= 12 && hora < 18) {
        saudacao = 'Boa tarde! 🌤️';
        gifSrc   = 'img/gifs/morning.gif';
    } else {
        saudacao = 'Boa noite! 🌙';
        gifSrc   = 'img/gifs/good-night.gif';
    }

    if (badge) badge.textContent = saudacao;
    if (texto) texto.textContent = saudacao;
    if (gif)   gif.src = gifSrc;
}

function carregarTudo() {
    carregarPerfil();
    carregarFormacoes();
    carregarHardSkills();
    carregarSoftSkills();
    carregarProjetos();
    carregarCursos();
    carregarEventos();
}

function carregarPerfil() {
    const p = db.perfil;
    setText('perfil-nome',      p.nome);
    setText('perfil-subtitulo', p.subtitulo);
    setText('perfil-bio',       p.bio);
    setText('perfil-objetivo',  p.objetivo);
    setText('perfil-email',     p.email);
    setText('perfil-whatsapp',  p.whatsapp);
    setText('perfil-local',     p.local);
    setText('footer-nome',      p.nome);

    // Áreas de interesse (badges)
    const areasEl = document.getElementById('perfil-areas');
    if (areasEl && Array.isArray(p.areasInteresse)) {
        areasEl.innerHTML = p.areasInteresse
            .map(a => `<span class="badge bg-primary me-1">${a}</span>`)
            .join('');
    }

    setAttr('perfil-foto',      'src', p.foto);
    setAttr('perfil-foto',      'alt', p.nome);
    setAttr('link-github',      'href', p.github);
    setAttr('link-linkedin',    'href', p.linkedin);
    setAttr('footer-github',    'href', p.github);
    setAttr('footer-linkedin',  'href', p.linkedin);
}

function carregarFormacoes() {
    hide('loading-formacao');
    const container = document.getElementById('container-formacao');
    db.formacoes.forEach(f => {
        const icone  = f.tipo === 'Superior' ? '🎓' : '📘';
        const classe = f.tipo === 'Superior' ? 'badge-superior' : 'badge-tecnico';
        container.innerHTML += `
            <div class="col-md-6 col-lg-5">
                <div class="card-formacao">
                    <span class="formacao-icone">${icone}</span>
                    <span class="formacao-badge ${classe}">${f.tipo}</span>
                    <h4 class="formacao-curso">${f.curso}</h4>
                    <p class="formacao-inst">🏫 ${f.instituicao}</p>
                    <p class="formacao-periodo">📅 ${f.periodo}</p>
                </div>
            </div>`;
    });
}

function carregarHardSkills() {
    hide('loading-hard');
    const container = document.getElementById('container-hardskills');
    db.hardSkills.forEach(s => {
        container.innerHTML += `
            <div class="col-6 col-md-4 col-lg-2">
                <div class="card-tech" onclick="toggleCard(this)">
                    <div class="card-content">
                        <i class="${s.icone} colored"></i>
                        <h6 class="skill-nome mt-2">${s.nome}</h6>
                    </div>
                    <div class="card-description">
                        <h6 class="skill-nome">${s.nome}</h6>
                        <p class="skill-desc">${s.descricao}</p>
                    </div>
                </div>
            </div>`;
    });
}

function carregarSoftSkills() {
    hide('loading-soft');
    const container = document.getElementById('container-softskills');
    db.softSkills.forEach(s => {
        container.innerHTML += `
            <div class="col-sm-6 col-lg-4">
                <div class="card-soft">
                    <span class="soft-emoji">${s.emoji}</span>
                    <div>
                        <h6 class="soft-nome">${s.nome}</h6>
                        <p class="soft-desc">${s.descricao}</p>
                    </div>
                </div>
            </div>`;
    });
}

// ── PROJETOS ──────────────────────────────────────────────────
function carregarProjetos() {
    hide('loading-projetos');
    const container = document.getElementById('container-projetos');

    db.projetos.forEach(p => {
        const tagsResumo = p.tecnologias.map(t => `<span class="badge bg-primary me-1">${t.nome}</span>`).join('');

        container.innerHTML += `
            <div class="col-md-6 col-lg-5">
                <div class="projeto-card">
                    <div class="projeto-img-wrap">
                        <img src="${p.imagem || 'img/placeholder.png'}" alt="${p.titulo}" class="projeto-img">
                    </div>
                    <div class="p-4">
                        <span class="proj-id-badge">${p.identificador}</span>
                        <h4 class="proj-titulo">${p.titulo}</h4>
                        <p class="proj-desc">${p.problema.substring(0, 140)}...</p>
                        <div class="mb-3">${tagsResumo}</div>
                        <div class="d-flex flex-wrap gap-2">
                            <a href="${p.link}" target="_blank" class="btn btn-proj">
                                <i class="devicon-github-original"></i> Ver Projeto
                            </a>
                            <button type="button" class="btn btn-desc" onclick="abrirModalProjeto(${p.id})">
                                📋 Descrição
                            </button>
                        </div>
                    </div>
                </div>
            </div>`;
    });

    // Cria os modais (um para cada projeto) e injeta no body
    criarModaisProjetos();
}

function criarModaisProjetos() {
    let modaisHtml = '';

    db.projetos.forEach(p => {
        const tecnologiasHtml = p.tecnologias.map(t => `
            <li><strong>${t.nome}</strong> — ${t.onde}</li>
        `).join('');

        const hardSkillsHtml = p.hardSkills.map(h => `
            <li><strong>${h.nome}</strong>: ${h.nivel}</li>
        `).join('');

        const softSkillsHtml = p.softSkills.map(s => `
            <div class="soft-exemplo mb-3">
                <h6 class="mb-1">🧩 ${s.nome}</h6>
                <p class="mb-0">${s.exemplo}</p>
            </div>
        `).join('');

        modaisHtml += `
        <div class="modal fade" id="modalProjeto${p.id}" tabindex="-1" aria-labelledby="modalProjeto${p.id}Label" aria-hidden="true">
            <div class="modal-dialog modal-dialog-scrollable modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <div>
                            <span class="proj-id-badge mb-2 d-inline-block">${p.identificador}</span>
                            <h5 class="modal-title" id="modalProjeto${p.id}Label">${p.titulo}</h5>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fechar"></button>
                    </div>
                    <div class="modal-body">
                        <h6 class="modal-section-title">🏢 Empresa Parceira</h6>
                        <p>${p.empresaParceira}</p>

                        <h6 class="modal-section-title">❗ Problema</h6>
                        <p>${p.problema}</p>

                        <h6 class="modal-section-title">✅ Solução</h6>
                        <p>${p.solucao}</p>

                        <h6 class="modal-section-title">🔗 Repositório</h6>
                        <p><a href="${p.link}" target="_blank">${p.link}</a></p>

                        <h6 class="modal-section-title">🛠️ Tecnologias Utilizadas</h6>
                        <ul>${tecnologiasHtml}</ul>

                        <h6 class="modal-section-title">🙋 Contribuições Pessoais</h6>
                        ${p.contribuicoesPessoais}

                        <details class="detalhes-toggle">
                            <summary>Ver Hard Skills e Soft Skills aplicadas no projeto</summary>
                            <div class="mt-3">
                                <h6 class="modal-section-title">⚙️ Hard Skills</h6>
                                <ul>${hardSkillsHtml}</ul>

                                <h6 class="modal-section-title">🤝 Soft Skills</h6>
                                ${softSkillsHtml}
                            </div>
                        </details>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Fechar</button>
                        <a href="${p.link}" target="_blank" class="btn btn-proj">
                            <i class="devicon-github-original"></i> Ver Repositório
                        </a>
                    </div>
                </div>
            </div>
        </div>`;
    });

    const wrapper = document.createElement('div');
    wrapper.innerHTML = modaisHtml;
    document.body.appendChild(wrapper);
}

function abrirModalProjeto(id) {
    const modalEl = document.getElementById(`modalProjeto${id}`);
    if (modalEl) {
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
    }
}

function carregarCursos() {
    hide('loading-cursos');
    const container = document.getElementById('container-cursos');
    db.cursos.forEach(c => {
        const pdfBtn = c.pdf
            ? `<a href="${c.pdf}" target="_blank" class="btn btn-pdf">📄 Certificado</a>`
            : `<span class="text-muted small">Sem certificado digital</span>`;

        container.innerHTML += `
            <div class="col-md-6 col-lg-4">
                <div class="curso-card">
                    <div class="curso-header">
                        <span class="curso-icone">🏆</span>
                        <div>
                            <h5 class="curso-titulo">${c.titulo}</h5>
                            <p class="curso-entidade">${c.entidade}</p>
                        </div>
                    </div>
                    <div class="curso-info">
                        ${c.horas ? `<span class="info-chip">⏱ ${c.horas}h</span>` : ''}
                        ${c.ano   ? `<span class="info-chip">📅 ${c.ano}</span>`   : ''}
                    </div>
                    <div class="mt-3">${pdfBtn}</div>
                </div>
            </div>`;
    });
}

// ── EVENTOS E ATIVIDADES EXTRACURRICULARES ──────────────────────
function carregarEventos() {
    const loading = document.getElementById('loading-eventos');
    const container = document.getElementById('container-eventos');
    if (!container) return;

    hide('loading-eventos');

    if (!db.eventos || db.eventos.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center text-muted">
                Ainda não participei de maratonas de programação, hackathons ou eventos
                extracurriculares. Esta seção será atualizada conforme novas participações
                (palestras, workshops, congressos, feiras tecnológicas, etc.) forem realizadas.
            </div>`;
        return;
    }

    db.eventos.forEach(e => {
        container.innerHTML += `
            <div class="col-md-6 col-lg-4">
                <div class="curso-card">
                    <div class="curso-header">
                        <span class="curso-icone">🚀</span>
                        <div>
                            <h5 class="curso-titulo">${e.titulo}</h5>
                            <p class="curso-entidade">${e.tipo}</p>
                        </div>
                    </div>
                    <p class="proj-desc mb-2">${e.descricao}</p>
                    <div class="curso-info">
                        ${e.ano ? `<span class="info-chip">📅 ${e.ano}</span>` : ''}
                    </div>
                </div>
            </div>`;
    });
}

function toggleCard(el) {
    document.querySelectorAll('.card-tech').forEach(c => {
        if (c !== el) c.classList.remove('active');
    });
    el.classList.toggle('active');
}

// ── 4. HELPERS DOM ───────────────────────────────────────────
function setText(id, valor) {
    const el = document.getElementById(id);
    if (el) el.textContent = valor || '';
}
function setAttr(id, attr, valor) {
    const el = document.getElementById(id);
    if (el) el.setAttribute(attr, valor || '#');
}
function hide(id) {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
}
