// Catálogo da loja: serviços, ofertas, cases, prêmios e ilustrações. É o arquivo a editar quando um texto mudar.
export const PRONTAS = 'Soluções prontas';
export const ESPECIAIS = 'Projetos Especiais e Personalizados';
const A = PRONTAS,
  B = ESPECIAIS;
const ERP = ['SAP', 'TOTVS', 'Oracle', 'Linx', 'Alpha7', 'Outro'];

// Cada serviço: código, aba, nome, descrição, destaques, case citado e perguntas com opções.
export const servicos = [
  [
    'at',
    A,
    'WAI Atendimento',
    'Todos os seus canais em um só lugar: telefone, WhatsApp, Instagram, site e e-mail.',
    ['Mesmo número para voz e WhatsApp', 'Consulta seus sistemas durante a conversa', 'Passa para uma pessoa com o histórico completo'],
    '',
    { Canais: ['WhatsApp', 'Telefone', 'Instagram', 'Site', 'E-mail'], 'Contatos por mês': ['Até 1 mil', '1 a 10 mil', 'Mais de 10 mil'] },
  ],
  [
    'pr',
    A,
    'WAI Prospecção',
    'Encontra, qualifica e agenda reuniões com quem decide.',
    ['Pontuação de contatos', 'Mensagens por perfil', 'Agenda no Google ou Outlook'],
    '',
    { Canais: ['WhatsApp', 'Telefone', 'LinkedIn', 'E-mail'], Agenda: ['Google', 'Outlook', 'Outra'] },
  ],
  [
    'so',
    A,
    'APOLO',
    'Planejamento de Compras, Vendas e Operação com IA: o que comprar, quanto e quando.',
    ['Previsão por item e por loja', 'Alerta de falta e de excesso', 'Piloto com seus dados reais'],
    'Drogamax: projeto premiado na categoria Varejo com IA, no 23º Fórum de Compras & Sourcing.',
    { Lojas: ['1 a 5', '6 a 20', 'Mais de 20'], ERP: ERP },
  ],
  [
    'cr',
    A,
    'Wconnect Credify',
    'Da proposta à cobrança, em uma só esteira de crédito.',
    ['Regras e alçadas configuráveis', 'Consulta a birôs', 'Contrato e assinatura eletrônica'],
    'Desenvolve MT usa a solução em suas operações.',
    { 'Quem concede': ['Fintech', 'Banco ou agência', 'Outro'], 'Propostas por mês': ['Até 500', '500 a 5 mil', 'Mais de 5 mil'] },
  ],
  [
    'wt',
    A,
    'wTrust',
    'Prova a origem de cada produto com uma leitura no celular.',
    ['Identidade digital por item', 'Registro em blockchain', 'Alertas de anomalia'],
    '',
    { Identificação: ['QR Code', 'NFC', 'RFID', 'IoT', 'Quero orientação'], 'Controle por': ['Unidade', 'Caixa', 'Lote'] },
  ],
  [
    'wb',
    B,
    'Plataforma web',
    'Sistema feito para o seu processo, e não o contrário.',
    ['Protótipo validado antes do código', 'Entregas a cada duas semanas', 'Código-fonte é seu'],
    '',
    { Tipo: ['Portal de clientes', 'Sistema interno', 'Marketplace', 'Outro'], Usuários: ['Até 50', '50 a 500', 'Mais de 500'] },
  ],
  [
    'ap',
    B,
    'Aplicativo',
    'App para clientes ou equipe de campo, com painel de gestão.',
    ['Android e iOS', 'Painel administrativo', 'Integração com seus sistemas'],
    '',
    { Plataformas: ['Android', 'iOS', 'Painel web'], 'Para quem': ['Clientes', 'Equipe interna'] },
  ],
  [
    'ag',
    B,
    'Agentes e assistentes de IA',
    'Assistentes que conhecem sua empresa e executam tarefas.',
    ['Respostas a partir dos seus documentos', 'Ações nos seus sistemas', 'Regras de acesso'],
    '',
    { Área: ['Vendas', 'Suporte', 'Operação', 'RH', 'Jurídico'] },
  ],
  [
    'au',
    B,
    'Automação de processos',
    'Tira tarefas repetitivas da mão da equipe.',
    ['Mapa dos gargalos', 'Robôs, APIs e webhooks', 'Painel com alertas'],
    '',
    { Área: ['Financeiro', 'Compras', 'Vendas', 'Atendimento', 'Outra'] },
  ],
  [
    'ig',
    B,
    'Integração de sistemas',
    'ERP, CRM e sistemas legados trocando dados.',
    ['APIs seguras', 'Fim da digitação dupla', 'Registro de cada troca'],
    '',
    { ERP: ERP },
  ],
  [
    'nu',
    B,
    'Modernização e nuvem',
    'Sistema antigo mais rápido, estável e previsível.',
    ['Revisão de custos de nuvem', 'Testes de carga', 'Entrega automatizada'],
    '',
    { 'Principal problema': ['Lentidão', 'Custo', 'Quedas', 'Tecnologia antiga'] },
  ],
].map(([id, aba, nome, descricao, destaques, prova, perguntas]) => ({ id, aba, nome, descricao, destaques, prova, perguntas }));

// Cada oferta aponta para o código de um serviço.
export const ofertas = [
  [
    'so',
    'Piloto APOLO',
    'Planejamento de Compras, Vendas e Operação testado com produtos reais da sua rede e critério de aceite combinado.',
  ],
  ['wb', 'MVP em 30 dias', 'A primeira versão do seu software, já resolvendo o problema principal.'],
  ['au', 'Diagnóstico de automação', 'Um mapa do que automatizar primeiro.'],
  ['cr', 'Piloto Credify', 'Volume controlado ao lado do processo atual.'],
  ['at', 'Demonstração do WAI Atendimento', 'Veja o agente atendendo na prática.'],
].map(([servico, nome, descricao]) => ({ servico, nome, descricao }));

// O id do case precisa existir também no fluxo WCONNECT_LOJA_cases do n8n, que guarda o caminho do PDF.
export const cases = [
  {
    id: 'drogamax',
    nome: 'Drogamax',
    setor: 'Farmácia',
    resumo: 'Planejamento de Compras, Vendas e Operação com IA',
    premio: 'Premiado em Varejo com IA, 23º Fórum de Compras & Sourcing, 2026',
  },
  { id: 'cyrela', nome: 'Cyrela', setor: 'Construção', resumo: 'Leitura de boletos de IPTU integrada ao SAP' },
  { id: 'villa-santa-maria', nome: 'Villa Santa Maria', setor: 'Vinhos', resumo: 'Garrafas autenticadas contra falsificação' },
  { id: 'telefonica', nome: 'Telefônica Vivo', setor: 'Telecomunicações', resumo: 'Busca de novos clientes com grandes volumes de dados' },
  { id: 'unilever', nome: 'Unilever Food Solutions', setor: 'Alimentação', resumo: 'Inteligência de mercado para restaurantes' },
  { id: 'ceratti', nome: 'Ceratti', setor: 'Alimentos', resumo: 'Visitas comerciais mais certeiras' },
  { id: 'cargill', nome: 'Cargill', setor: 'Alimentos', resumo: 'Escolha de clientes prioritários para chocolates' },
  { id: 'thomson-reuters', nome: 'Thomson Reuters', setor: 'Informação', resumo: 'Geração de oportunidades de venda' },
  { id: 'telebras', nome: 'Telebras', setor: 'Governo', resumo: 'Prioridade de expansão da banda larga' },
  { id: 'unesco', nome: 'UNESCO', setor: 'Setor público', resumo: 'Mapa dos equipamentos esportivos de São Paulo' },
  { id: 'amakha', nome: 'Amakha Paris', setor: 'Cosméticos', resumo: 'Captação digital de revendedores' },
];

export const premios = [
  ['2026', 'Varejo com IA', 'Projeto Drogamax'],
  ['2024', 'Bosch Tecnologia para a Vida', ''],
  ['2023', 'Santander X 100', ''],
  ['2022', 'PanVellabs', ''],
  ['2022', 'SEBRAE LabVendas', ''],
  ['2021', 'Match Connect', ''],
  ['2020', 'Santander X Tomorrow Challenge', ''],
].map(([ano, nome, projeto]) => ({ ano, nome, projeto }));

// Peças das ilustrações: retângulo, linha, círculo e texto.
const R = (x, y, w, h, f, r = 8, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`,
  L = (d, c = '#143e6b', w = 5, e = '') =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`,
  C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,
  T = (x, y, t, f = '#143e6b', s = 14) =>
    `<text x="${x}" y="${y}" fill="${f}" font-size="${s}" font-weight="700" font-family="Plus Jakarta Sans,sans-serif">${t}</text>`,
  W = '#fff',
  N = '#143e6b',
  S = '#45abe4',
  Te = '#0092c5',
  P = '#cfe6f6',
  Y = '#ffd95a',
  G = '#7fd8a0';
const win = (x, y, w, h) =>
  R(x + 5, y + 7, w, h, '#06203a', 12, 'opacity=".2"') + R(x, y, w, h, W, 12) + C(x + 14, y + 13, 3.5, S) + C(x + 26, y + 13, 3.5, P);
const art = {
  at: [
    S,
    R(36, 34, 164, 44, W, 14) +
      T(52, 62, 'Cadê meu pedido?') +
      R(120, 92, 164, 44, N, 14) +
      T(136, 120, 'Chega amanhã, 14h', W) +
      R(36, 150, 96, 34, W, 14) +
      T(52, 172, 'Obrigado!'),
  ],
  pr: [
    N,
    L('M160 100 70 52M160 100l98-52M160 100 62 158M160 100l102 52', S, 3) +
      [
        [70, 52],
        [258, 48],
        [62, 158],
        [262, 152],
      ]
        .map((p) => C(...p, 20, P) + C(p[0], p[1] - 5, 6, N) + L(`M${p[0] - 9} ${p[1] + 10}a9 8 0 0 1 18 0`, N, 4))
        .join('') +
      C(160, 100, 36, Y) +
      L('m144 101 11 11 21-24'),
  ],
  so: [
    Te,
    win(40, 28, 240, 144) +
      [34, 52, 44, 66, 58, 84].map((h, i) => R(62 + i * 34, 152 - h, 22, h, i > 3 ? Y : S, 5)).join('') +
      L('M70 104c50 0 60-34 100-32s50-18 80-24', N, 4),
  ],
  cr: [
    '#3d81db',
    ['Proposta', 'Análise', 'Contrato']
      .map(
        (t, i) =>
          R(26 + i * 92, 54 + i * 14, 84, 82, W, 12) +
          T(36 + i * 92, 82 + i * 14, t, N, 13) +
          R(36 + i * 92, 94 + i * 14, 58, 7, P, 3) +
          C(48 + i * 92, 118 + i * 14, 10, i < 2 ? G : Y),
      )
      .join('') + L('M44 32h220m-10-9 10 9-10 9', W, 4),
  ],
  wt: [
    Y,
    R(60, 30, 86, 144, N, 10) +
      R(84, 14, 38, 24, N, 5) +
      R(70, 78, 66, 66, W, 6) +
      [
        [76, 84],
        [112, 84],
        [76, 120],
      ]
        .map((p) => R(...p, 18, 18, N, 3) + R(p[0] + 5, p[1] + 5, 8, 8, W, 1))
        .join('') +
      R(102, 110, 8, 8, N, 1) +
      R(116, 122, 12, 8, N, 1) +
      R(104, 128, 8, 10, N, 1) +
      R(186, 34, 82, 150, '#06203a', 14) +
      R(192, 42, 70, 134, W, 9) +
      C(227, 96, 25, G) +
      L('m216 97 8 8 15-17') +
      T(202, 148, 'Original'),
  ],
  wb: [
    N,
    win(34, 26, 252, 150) +
      R(34, 52, 58, 124, P, 0) +
      R(108, 64, 76, 44, S, 8) +
      R(196, 64, 76, 44, Y, 8) +
      R(108, 122, 164, 9, P, 4) +
      R(108, 140, 120, 9, P, 4),
  ],
  ap: [
    S,
    R(66, 24, 86, 176, N, 16) +
      R(73, 33, 72, 167, W, 10) +
      R(81, 44, 56, 40, Y, 8) +
      R(81, 94, 56, 9, P, 4) +
      R(81, 110, 40, 9, P, 4) +
      R(168, 44, 86, 156, N, 16) +
      R(175, 53, 72, 147, W, 10) +
      C(211, 88, 20, Te) +
      L('m202 88 7 7 12-14', W, 4) +
      R(183, 122, 56, 9, P, 4) +
      R(183, 138, 40, 9, P, 4),
  ],
  ag: [
    Te,
    R(110, 48, 100, 88, W, 26) +
      C(140, 90, 9, N) +
      C(180, 90, 9, N) +
      L('M144 114q16 10 32 0') +
      L('M160 48V28', W) +
      C(160, 24, 8, Y) +
      R(28, 70, 56, 44, W, 8) +
      L('M38 84h36M38 98h24', S) +
      R(238, 70, 56, 44, W, 8) +
      L('M248 84h36M248 98h24', S) +
      L('M90 92h10M220 92h10', Y) +
      R(122, 150, 76, 50, N, 20),
  ],
  au: [
    Y,
    L('M70 100h70M180 86l50-34M180 114l50 34', N, 4) +
      R(28, 74, 52, 52, N, 14) +
      L('m46 88 16 12-16 12', W) +
      R(134, 74, 52, 52, Te, 26) +
      L('M148 100h24M160 88v24', W) +
      R(228, 28, 56, 46, W, 12) +
      L('m244 51 8 8 14-16', Te) +
      R(228, 126, 56, 46, W, 12) +
      L('m244 149 8 8 14-16', Te),
  ],
  ig: [
    N,
    R(28, 62, 84, 76, S, 14) +
      T(48, 107, 'ERP', N, 20) +
      R(208, 62, 84, 76, Y, 14) +
      T(226, 107, 'CRM', N, 20) +
      L('M118 88h80m-9-8 9 8-9 8M202 114h-80m9-8-9 8 9 8', W, 4),
  ],
  nu: [
    S,
    `<path d="M96 122a34 34 0 0 1 4-67 48 48 0 0 1 90-10 40 40 0 0 1 38 77z" fill="#fff"/>` +
      L('M160 112V74m-14 13 14-14 14 14', Te, 6) +
      [0, 1, 2].map((i) => R(92 + i * 48, 142, 40, 58, N, 7) + L(`M${102 + i * 48} 158h20M${102 + i * 48} 174h20`, i ? G : Y, 4)).join(''),
  ],
};

export const ilustracao = (k) => `<svg viewBox="0 0 320 200" aria-hidden="true">${R(0, 0, 320, 200, art[k][0], 0)}${art[k][1]}</svg>`;
export const corDaIlustracao = (k) => art[k][0];
