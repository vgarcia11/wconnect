// Catálogo da loja: produtos, soluções sob medida, cases, prêmios e ilustrações. É o arquivo a editar quando um texto mudar.
import { canais } from './canais.js';

// A ordem dos produtos é a mesma do menu da Luzia no WhatsApp.
const ERP = ['SAP', 'TOTVS', 'Oracle', 'Linx', 'Alpha7', 'Outro'];

// menu: frase curta da lista de abertura. inicio: a oferta de entrada. caso: código do case ligado ao produto.
export const produtos = [
  {
    id: 'wai',
    nome: 'WAI Atendimento',
    menu: 'Atendimento e prospecção com IA em vários canais.',
    descricao: 'Uma IA que atende seus clientes e busca novos contatos, por telefone, WhatsApp, redes sociais, site e e-mail.',
    faz: [
      'Atende no mesmo número, por voz e por WhatsApp',
      'Consulta seus sistemas durante a conversa',
      'Qualifica contatos e agenda reuniões com quem decide',
      'Passa para uma pessoa com o histórico completo',
    ],
    paraQuem: 'Empresas que atendem ou vendem por mais de um canal.',
    integra: 'Também integramos estes canais e ferramentas à sua operação.',
    inicio: 'Demonstração do WAI Atendimento',
    inicioTexto: 'Veja o agente atendendo na prática.',
    perguntas: {
      'O que você precisa': ['Atendimento', 'Prospecção'],
      'Canais e ferramentas': canais,
      'Contatos por mês': ['Até 1 mil', '1 a 10 mil', 'Mais de 10 mil'],
    },
  },
  {
    id: 'apolo',
    nome: 'APOLO S&OP',
    menu: 'Planejamento de Vendas, Compras e Operações para varejo e farmácias.',
    naMensagem: 'APOLO S&OP (Planejamento de Vendas, Compras e Operações)',
    descricao: 'Planejamento de Vendas, Compras e Operações com IA: mostra o que comprar, quanto e quando.',
    faz: ['Prevê a demanda por item e por loja', 'Avisa quando um produto vai faltar', 'Avisa quando há estoque em excesso'],
    paraQuem: 'Redes de varejo e farmácias.',
    inicio: 'Piloto APOLO S&OP',
    inicioTexto: 'Teste com produtos reais da sua rede e critério de aceite combinado.',
    prova: 'A Drogamax foi premiada em Varejo com IA, no 23º Fórum de Compras & Sourcing.',
    caso: 'drogamax',
    perguntas: { Lojas: ['1 a 5', '6 a 20', 'Mais de 20'], ERP },
  },
  {
    id: 'credify',
    nome: 'Wconnect Credify',
    menu: 'Gestão da concessão de crédito, do risco à cobrança.',
    descricao: 'Toda a concessão de crédito em uma só esteira, da proposta à cobrança.',
    faz: ['Aplica suas regras e alçadas de aprovação', 'Consulta os birôs de crédito', 'Gera o contrato com assinatura eletrônica'],
    paraQuem: 'Fintechs, bancos, agências e empresas que concedem crédito.',
    inicio: 'Piloto Credify',
    inicioTexto: 'Volume controlado, ao lado do seu processo atual.',
    prova: 'A Desenvolve MT usa a solução em suas operações.',
    perguntas: {
      'Quem concede': ['Fintech', 'Banco ou agência', 'Outro'],
      'Propostas por mês': ['Até 500', '500 a 5 mil', 'Mais de 5 mil'],
    },
  },
  {
    id: 'wtrust',
    nome: 'wTrust',
    menu: 'Verificação de origem e rastreabilidade de produtos.',
    descricao: 'Prova a origem de cada produto com uma leitura no celular.',
    faz: ['Dá uma identidade digital a cada item', 'Registra o histórico em blockchain', 'Alerta quando algo foge do normal'],
    paraQuem: 'Marcas e indústrias que precisam proteger seus produtos contra falsificação.',
    prova: 'A Villa Santa Maria autentica suas garrafas de vinho.',
    caso: 'villa-santa-maria',
    perguntas: {
      Identificação: ['QR Code', 'NFC', 'RFID', 'IoT', 'Quero orientação'],
      'Controle por': ['Unidade', 'Caixa', 'Lote'],
    },
  },
];

export const solucoes = [
  {
    id: 'plataforma',
    nome: 'Plataforma web',
    descricao: 'Sistema feito para o seu processo: portal de clientes, sistema interno ou marketplace.',
    inicio: 'MVP em 30 dias',
    inicioTexto: 'A primeira versão, já resolvendo o problema principal.',
    perguntas: { Tipo: ['Portal de clientes', 'Sistema interno', 'Marketplace', 'Outro'], Usuários: ['Até 50', '50 a 500', 'Mais de 500'] },
  },
  {
    id: 'aplicativo',
    nome: 'Aplicativo',
    descricao: 'App para clientes ou equipe de campo, em Android e iOS, com painel de gestão.',
    perguntas: { Plataformas: ['Android', 'iOS', 'Painel web'], 'Para quem': ['Clientes', 'Equipe interna'] },
  },
  {
    id: 'agentes',
    nome: 'Agentes e assistentes de IA',
    descricao: 'Assistentes que respondem a partir dos seus documentos e executam tarefas nos seus sistemas.',
    perguntas: { Área: ['Vendas', 'Suporte', 'Operação', 'RH', 'Jurídico'] },
  },
  {
    id: 'automacao',
    nome: 'Automação de processos',
    descricao: 'Tira tarefas repetitivas da mão da equipe.',
    inicio: 'Diagnóstico de automação',
    inicioTexto: 'Um mapa do que automatizar primeiro.',
    perguntas: { Área: ['Financeiro', 'Compras', 'Vendas', 'Atendimento', 'Outra'] },
  },
  {
    id: 'integracao',
    nome: 'Integração de sistemas',
    descricao: 'ERP, CRM e sistemas antigos trocando dados, sem digitar duas vezes.',
    perguntas: { ERP },
  },
  {
    id: 'nuvem',
    nome: 'Modernização e nuvem',
    descricao: 'Sistema antigo mais rápido, estável e com custo previsível.',
    perguntas: { 'Principal problema': ['Lentidão', 'Custo', 'Quedas', 'Tecnologia antiga'] },
  },
];

// O id do case precisa existir também no fluxo WCONNECT_LOJA_cases do n8n, que guarda o caminho do PDF.
export const cases = [
  {
    id: 'drogamax',
    nome: 'Drogamax',
    setor: 'Farmácia',
    resumo: 'Planejamento de Vendas, Compras e Operações com IA',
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
const R = (x, y, w, h, f, r = 3, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`,
  L = (d, c = '#0A2036', w = 5, e = '') =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`,
  C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,
  T = (x, y, t, f = '#0A2036', s = 13) =>
    `<text x="${x}" y="${y}" fill="${f}" font-size="${s}" font-weight="600" font-family="Montserrat,sans-serif">${t}</text>`,
  W = '#fff',
  N = '#0A2036',
  S = '#0B9BE2',
  Te = '#3E86C4',
  P = '#CFE2F0',
  Y = '#CFE2F0',
  G = '#5FB894';
const win = (x, y, w, h) =>
  R(x + 5, y + 7, w, h, '#06182B', 12, 'opacity=".2"') + R(x, y, w, h, W, 12) + C(x + 14, y + 13, 3.5, S) + C(x + 26, y + 13, 3.5, P);
const art = {
  wai: [
    S,
    R(36, 34, 164, 44, W, 14) +
      T(52, 62, 'Cadê meu pedido?') +
      R(120, 92, 164, 44, N, 14) +
      T(136, 120, 'Chega amanhã, 14h', W) +
      R(36, 150, 96, 34, W, 14) +
      T(52, 172, 'Obrigado!'),
  ],
  apolo: [
    Te,
    win(40, 28, 240, 144) +
      [34, 52, 44, 66, 58, 84].map((h, i) => R(62 + i * 34, 152 - h, 22, h, i > 3 ? Y : S, 5)).join('') +
      L('M70 104c50 0 60-34 100-32s50-18 80-24', N, 4),
  ],
  credify: [
    '#3E86C4',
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
  wtrust: [
    Y,
    R(60, 30, 86, 144, N, 10) +
      R(84, 14, 38, 24, N, 5) +
      R(70, 78, 66, 66, W, 6) +
      [
        [76, 84],
        [112, 84],
        [76, 120],
      ]
        .map(p => R(...p, 18, 18, N, 3) + R(p[0] + 5, p[1] + 5, 8, 8, W, 1))
        .join('') +
      R(102, 110, 8, 8, N, 1) +
      R(116, 122, 12, 8, N, 1) +
      R(104, 128, 8, 10, N, 1) +
      R(186, 34, 82, 150, '#06182B', 14) +
      R(192, 42, 70, 134, W, 9) +
      C(227, 96, 25, G) +
      L('m216 97 8 8 15-17') +
      T(202, 148, 'Original'),
  ],
  plataforma: [
    N,
    win(34, 26, 252, 150) +
      R(34, 52, 58, 124, P, 0) +
      R(108, 64, 76, 44, S, 8) +
      R(196, 64, 76, 44, Y, 8) +
      R(108, 122, 164, 9, P, 4) +
      R(108, 140, 120, 9, P, 4),
  ],
  aplicativo: [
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
  agentes: [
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
  automacao: [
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
  integracao: [
    N,
    R(28, 62, 84, 76, S, 14) +
      T(48, 107, 'ERP', N, 20) +
      R(208, 62, 84, 76, Y, 14) +
      T(226, 107, 'CRM', N, 20) +
      L('M118 88h80m-9-8 9 8-9 8M202 114h-80m9-8-9 8 9 8', W, 4),
  ],
  nuvem: [
    S,
    `<path d="M96 122a34 34 0 0 1 4-67 48 48 0 0 1 90-10 40 40 0 0 1 38 77z" fill="#fff"/>` +
      L('M160 112V74m-14 13 14-14 14 14', Te, 6) +
      [0, 1, 2].map(i => R(92 + i * 48, 142, 40, 58, N, 7) + L(`M${102 + i * 48} 158h20M${102 + i * 48} 174h20`, i ? G : Y, 4)).join(''),
  ],
};

export const ilustracao = k => `<svg viewBox="0 0 320 200" aria-hidden="true">${R(0, 0, 320, 200, art[k][0], 0)}${art[k][1]}</svg>`;
