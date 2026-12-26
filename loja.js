import { canais, logo } from './canais.js';
import { produtos, solucoes, cases, premios, ilustracao } from './catalogo.js';

// Retorno ao canal que abriu a loja. O link do bot traz ?canal=nome; sem ele, ou com um nome fora da lista, vale o padrão.
// Só entram aqui endereços da Wconnect, para que ninguém desvie um pedido trocando o link.
const RETORNOS = {
  whatsapp: { nome: 'WhatsApp', url: texto => `https://wa.me/551150286511?text=${encodeURIComponent(texto)}` },
};
const CASES_URL = 'https://webhook.wconnect.tech/webhook/loja-wconnect-case';
const DADOS_URL = 'https://webhook.wconnect.tech/webhook/loja-wconnect-dados';
const PEDIDO_URL = 'https://webhook.wconnect.tech/webhook/loja-wconnect-pedido';
const PRIVACIDADE = 'https://wconnect.com.br/politica-de-privacidade';
const CHAVE = 'loja-wconnect-pedido';
const CHAVE_CONVERSA = 'loja-wconnect-conversa';

const canalDoLink = new URLSearchParams(location.search).get('canal');
const canal = Object.hasOwn(RETORNOS, canalDoLink ?? '') ? canalDoLink : 'whatsapp';
const retorno = RETORNOS[canal];

const $ = id => document.getElementById(id);
const escapa = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const itemDoCatalogo = id => [...produtos, ...solucoes].find(p => p.id === id);
const fechar = '<button class="x" data-fechar aria-label="Fechar">×</button>';
const seta =
  '<svg class="seta" viewBox="0 0 24 12" aria-hidden="true"><path d="M1 6h21m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const COMO = 'Como quer começar';
const DADOS = [
  ['nome', 'Nome completo'],
  ['email', 'E-mail'],
  ['cnpj', 'CNPJ'],
];
const EMAIL_PESSOAL = /@(gmail|hotmail|outlook|live|yahoo|icloud|msn|uol|bol|terra|ig|proton|protonmail)\./i;

let itens = []; // {id, opcoes:{pergunta:[respostas]}}
let objetivo = '';
let conversa = null; // {codigo, retorno}: só para quem veio pelo link do bot
const contato = { nome: '', email: '', cnpj: '' }; // vale para a proposta e para os cases

// Quem tem uma oferta de entrada ganha a pergunta "Como quer começar".
const perguntasDe = p => (p.inicio ? { ...p.perguntas, [COMO]: [p.inicio, 'Já quero a proposta'] } : p.perguntas);

// O pedido fica guardado no navegador, para a pessoa não perder o que marcou.
// Os dados de contato somem quando a aba é fechada.
function guardar() {
  try {
    sessionStorage.setItem(CHAVE, JSON.stringify(contato));
    localStorage.setItem(CHAVE, JSON.stringify({ itens, objetivo }));
  } catch {
    /* navegação privada */
  }
}
function recuperar() {
  try {
    const salvo = JSON.parse(sessionStorage.getItem(CHAVE)) ?? {};
    for (const campo in contato) if (typeof salvo[campo] === 'string') contato[campo] = salvo[campo].slice(0, 200);
  } catch {
    /* navegação privada */
  }
  try {
    const salva = JSON.parse(sessionStorage.getItem(CHAVE_CONVERSA));
    if (/^[0-9a-f]{32}$/.test(salva?.codigo)) conversa = { codigo: salva.codigo, retorno: retornoValido(salva.retorno) };
  } catch {
    /* navegação privada */
  }
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE));
    if (!Array.isArray(salvo?.itens)) return;
    // Descarta o que não existe mais no catálogo.
    itens = salvo.itens.flatMap(i => {
      const p = itemDoCatalogo(i?.id);
      if (!p) return [];
      const opcoes = {};
      for (const [pergunta, lista] of Object.entries(perguntasDe(p))) {
        const validas = lista.filter(o => i.opcoes?.[pergunta]?.includes?.(o));
        if (validas.length) opcoes[pergunta] = validas;
      }
      return [{ id: p.id, opcoes }];
    });
    objetivo = typeof salvo.objetivo === 'string' ? salvo.objetivo.slice(0, 600) : '';
  } catch {
    /* conteúdo antigo ou inválido: começa vazio */
  }
}

const resumo = i =>
  Object.entries(i.opcoes)
    .filter(([, r]) => r.length)
    .map(([p, r]) => `${p}: ${r.join(', ')}`)
    .join(' · ');

function mensagem() {
  const linhas = itens.map(i => {
    const p = itemDoCatalogo(i.id);
    return `• ${p.naMensagem || p.nome}${resumo(i) ? `\n   ${resumo(i)}` : ''}`;
  });
  const alvo = objetivo.trim() ? `\n\nObjetivo: ${objetivo.trim()}` : '';
  // Só o que foi preenchido entra na mensagem. O que faltar, o bot pergunta na conversa.
  const dados = DADOS.filter(([campo]) => contato[campo]).map(([campo, rotulo]) => `${rotulo}: ${contato[campo]}`);
  // O bot reconhece a primeira frase: não mude sem ajustar os prompts dele.
  return `Olá! Vim pela loja da Wconnect e quero uma proposta.\n\n${linhas.join('\n')}${alvo}${dados.length ? `\n\nMeus dados\n${dados.join('\n')}` : ''}`;
}

const botaoQuero = p => {
  const tem = itens.some(i => i.id === p.id);
  return `<button class="btn${tem ? ' tem' : ''}" data-quero="${p.id}" aria-label="${tem ? 'Ver no pedido' : 'Quero'}: ${escapa(p.nome)}">${tem ? 'No seu pedido' : 'Quero este'}</button>`;
};

function mostrarPagina() {
  $('menu').innerHTML =
    produtos
      .map(
        (p, i) => `<li><a href="#${p.id}"><b>${i + 1}</b><span><strong>${escapa(p.nome)}</strong>${escapa(p.menu)}</span>${seta}</a></li>`,
      )
      .join('') +
    `<li><a href="#solucoes"><b>${produtos.length + 1}</b><span><strong>Desenvolvimento sob medida</strong>Plataformas e aplicativos para empresas.</span>${seta}</a></li>`;

  $('lista-produtos').innerHTML = produtos
    .map(
      (p, i) => `<article class="produto" id="${p.id}">
        <div class="apresenta"><h3><b>${i + 1}</b> ${escapa(p.nome)}</h3><p>${escapa(p.descricao)}</p>${ilustracao(p.id)}</div>
        <dl>
          <div><dt>O que faz</dt><dd><ul>${p.faz.map(f => `<li>${escapa(f)}</li>`).join('')}</ul></dd></div>
          <div><dt>Para quem é</dt><dd>${escapa(p.paraQuem)}</dd></div>
          ${p.integra ? `<div><dt>O que integramos</dt><dd>${escapa(p.integra)}<ul class="canais">${canais.map(c => `<li>${logo(c)}${escapa(c)}</li>`).join('')}</ul></dd></div>` : ''}
          <div><dt>Como começar</dt><dd>${p.inicio ? `<strong>${escapa(p.inicio)}.</strong> ${escapa(p.inicioTexto)}` : 'Uma conversa com o especialista, para entender o seu produto.'}</dd></div>
          ${p.prova ? `<div><dt>Quem usa</dt><dd>${escapa(p.prova)}${p.caso ? ` <button class="elo" data-case="${p.caso}">Receber o case em PDF</button>` : ''}</dd></div>` : ''}
          <div class="acao" data-botao="${p.id}"></div>
        </dl>
      </article>`,
    )
    .join('');

  $('lista-solucoes').innerHTML = solucoes
    .map(
      s =>
        `<li>${ilustracao(s.id)}<div><h3>${escapa(s.nome)}</h3><p>${escapa(s.descricao)}</p>${s.inicio ? `<p class="inicio"><strong>Comece por: ${escapa(s.inicio)}.</strong> ${escapa(s.inicioTexto)}</p>` : ''}<div data-botao="${s.id}"></div></div></li>`,
    )
    .join('');

  $('lista-cases').innerHTML = cases
    .map(
      c =>
        `<li><div><h3>${escapa(c.nome)}</h3><p>${escapa(c.resumo)}</p></div><button class="elo" data-case="${c.id}" aria-label="Receber o PDF do case ${escapa(c.nome)}">Receber PDF</button></li>`,
    )
    .join('');
  $('lista-premios').innerHTML = premios
    .map(p => `<li><b>${p.ano}</b> ${escapa(p.nome)}${p.projeto ? ` (${escapa(p.projeto)})` : ''}</li>`)
    .join('');
}

function mostrarBotoes() {
  for (const lugar of document.querySelectorAll('[data-botao]')) lugar.innerHTML = botaoQuero(itemDoCatalogo(lugar.dataset.botao));
  $('n').textContent = itens.length;
}

function abrir(dialogo, html) {
  const d = $(dialogo);
  d.innerHTML = html;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}

// O pedido é uma tela só: o que a pessoa escolheu, as perguntas de cada item e o envio.
function abrirPedido(aberto = itens.at(-1)?.id) {
  const topo = `<div>${fechar}<h2>Seu pedido</h2></div>`;
  if (!itens.length) {
    abrir(
      'pedido',
      `<div class="in">${topo}<p>Seu pedido está vazio. Escolha um produto ou uma solução para começar.</p><button class="btn" data-fechar>Ver produtos</button></div>`,
    );
    return;
  }
  const lista = itens
    .map(i => {
      const p = itemDoCatalogo(i.id);
      const perguntas = Object.entries(perguntasDe(p))
        .map(
          ([q, opcoes]) =>
            `<fieldset><legend>${escapa(q)}</legend><div class="cs">${opcoes.map(o => `<button class="chip" data-item="${p.id}" data-pergunta="${escapa(q)}" data-opcao="${escapa(o)}" aria-pressed="${!!i.opcoes[q]?.includes(o)}">${logo(o)}${escapa(o)}</button>`).join('')}</div></fieldset>`,
        )
        .join('');
      return `<details name="itens" ${p.id === aberto ? 'open' : ''}><summary>${escapa(p.nome)}</summary>${perguntas}<button class="elo" data-remover="${p.id}">Remover ${escapa(p.nome)}</button></details>`;
    })
    .join('');
  abrir(
    'pedido',
    `<div class="in">${topo}<p>Marque o que souber. O resto você combina com o especialista.</p><div>${lista}</div><label>O que você quer melhorar? (opcional)<textarea id="obj" rows="2" maxlength="600" placeholder="Ex.: reduzir a falta de produtos nas lojas"></textarea></label><div class="fim"><button class="btn" data-seguir>Continuar</button><button class="btn claro" data-fechar>Escolher mais</button></div></div>`,
  );
  $('obj').value = objetivo;
}

// O link enviado pelo bot traz um código temporário (?c=). Com ele, a loja busca o que a pessoa já informou na conversa
// e entrega o pedido direto ao bot. Sem código, com código vencido ou sem conexão, a loja funciona como para qualquer visitante.
let veioDaConversa = false;
async function consultar(url, dados, espera) {
  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
      signal: AbortSignal.timeout(espera),
    });
    return await r.json();
  } catch {
    return null; // sem conexão, demora ou resposta inválida
  }
}

// Só endereços de conversa do WhatsApp e de bots do Telegram.
const retornoValido = r => (/^https:\/\/(wa\.me\/\d{10,15}|t\.me\/\w{2,29}bot)$/i.test(r?.url) ? { canal: r.canal, url: r.url } : null);

function guardarConversa() {
  try {
    if (conversa) sessionStorage.setItem(CHAVE_CONVERSA, JSON.stringify(conversa));
    else sessionStorage.removeItem(CHAVE_CONVERSA);
  } catch {
    /* navegação privada */
  }
}

// Para onde a pessoa volta: a conversa de origem ou, para o visitante direto, o canal padrão.
function destino() {
  const r = conversa?.retorno;
  if (r?.canal === 'whatsapp') return { nome: 'WhatsApp', url: texto => `${r.url}?text=${encodeURIComponent(texto)}` };
  if (r?.canal === 'telegram') return { nome: 'Telegram', url: () => r.url, copiar: true };
  return retorno;
}

async function buscarDadosDaConversa() {
  const url = new URL(location.href);
  const codigo = url.searchParams.get('c');
  if (!codigo) return;
  // Tira o código do endereço, para não ir junto se a pessoa compartilhar a página.
  url.searchParams.delete('c');
  history.replaceState(null, '', url);
  if (!/^[0-9a-f]{32}$/.test(codigo)) return;
  const dados = await consultar(DADOS_URL, { codigo }, 15000);
  for (const [campo] of DADOS) {
    const valor = typeof dados?.[campo] === 'string' ? dados[campo].slice(0, 200) : '';
    if (!valor || contato[campo]) continue; // o que a pessoa digitou vale mais
    contato[campo] = campo === 'cnpj' ? mascaraCnpj(valor) : valor;
    veioDaConversa = true;
  }
  if (dados?.conversa === true) {
    conversa = { codigo, retorno: retornoValido(dados.retorno) };
    guardarConversa();
  }
  if (!veioDaConversa && !conversa) return;
  guardar();
  if ($('pedido').open && $('p-nome')) abrirDados();
}

// Confere os dados no servidor e entrega o pedido na conversa de origem, sem a pessoa precisar enviar mensagem.
// O visitante direto, e quem tem o código vencido, segue para o canal com a mensagem pronta.
async function entregarPedido(botao) {
  if (!dadosConferem()) return;
  const rotulo = botao.textContent;
  botao.disabled = true;
  botao.textContent = 'Conferindo seus dados…';
  const volta = conversa?.retorno;
  const resposta = await consultar(PEDIDO_URL, { codigo: conversa?.codigo ?? '', texto: mensagem() }, conversa ? 40000 : 20000);
  const campo = { EMAIL_INVALIDO: 'email', CNPJ_NAO_CONFIRMADO: 'cnpj' }[resposta?.codigo];
  if (campo) {
    botao.disabled = false;
    botao.textContent = rotulo;
    return mostrarErro(campo, resposta.mensagem);
  }
  if (resposta?.ok !== true) {
    const { url, copiar } = destino();
    mostrarEnviado();
    if (!copiar) location.href = url(mensagem());
    return;
  }
  // O código vale para um pedido só.
  conversa = null;
  guardarConversa();
  itens = [];
  objetivo = '';
  mudou();
  const canalDeVolta = { whatsapp: 'WhatsApp', telegram: 'Telegram' }[volta?.canal];
  abrir(
    'pedido',
    `<div class="in"><div>${fechar}<h2>Pedido enviado</h2></div><p role="status">${resposta.modo === 'nota' ? 'Nosso atendente já recebeu o seu pedido e continua com você na conversa.' : 'A Luzia já recebeu o seu pedido e continua com você na conversa, para marcar a reunião com o especialista.'}</p><div class="fim">${canalDeVolta ? `<a class="btn${volta.canal === 'whatsapp' ? ' wa' : ''}" id="voltar-conversa" href="${escapa(volta.url)}">Voltar ao ${canalDeVolta}</a>` : '<p>Volte à conversa em que você recebeu o link.</p>'}<button class="btn claro" data-fechar>Continuar na loja</button></div></div>`,
  );
  // Alguns navegadores não abrem o aplicativo sozinhos: o botão de voltar fica na tela.
  if (canalDeVolta) location.href = volta.url;
}

// Segundo passo: os dados da reunião. O nome é opcional, porque o bot pergunta se faltar.
function abrirDados() {
  const { nome } = destino();
  abrir(
    'pedido',
    `<div class="in"><div>${fechar}<h2>Para quem é a proposta?</h2></div><p>${veioDaConversa || (conversa && Object.values(contato).some(Boolean)) ? 'Já preenchemos o que temos da nossa conversa. Confira e complete o que faltar.' : 'Com estes dados, a conversa já começa pela data da reunião.'}</p><label>Nome completo (opcional)<input class="campo" id="p-nome" data-contato="nome" autocomplete="name" maxlength="120"></label><label>E-mail da empresa<input class="campo" id="p-email" data-contato="email" type="email" autocomplete="email" inputmode="email" maxlength="200" aria-describedby="erro-dados" placeholder="nome@empresa.com.br"></label><label>CNPJ da empresa<input class="campo" id="p-cnpj" data-contato="cnpj" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24" aria-describedby="erro-dados" placeholder="00.000.000/0000-00"></label><p class="erro" id="erro-dados" role="alert"></p><div class="fim"><button class="btn wa" id="entregar">Pedir proposta${conversa ? '' : ` no ${nome}`}</button><button class="btn claro" data-voltar>Voltar ao pedido</button><p class="sm">Seus dados vão ${conversa ? 'para a nossa conversa' : `na mensagem do ${nome}`}, só para a proposta e a reunião. Veja a <a href="${PRIVACIDADE}" target="_blank" rel="noopener">política de privacidade</a>.</p></div></div>`,
  );
  for (const [campo] of DADOS) $(`p-${campo}`).value = contato[campo];
}

function mostrarErro(campo, texto) {
  for (const [nome] of DADOS) $(`p-${nome}`).setAttribute('aria-invalid', nome === campo);
  $('erro-dados').textContent = texto ?? '';
  if (campo) $(`p-${campo}`).focus();
}

// O e-mail da empresa é pedido duas vezes. Na terceira, o pessoal é aceito.
const PEDIDOS_DE_EMAIL = [
  'Use o e-mail da empresa. O convite da reunião vai para ele.',
  'O e-mail da empresa ajuda o especialista a se preparar. Se não tiver, toque de novo e seguimos com este.',
];
let pedidosDeEmail = 0;

function dadosConferem() {
  const erro =
    contato.nome && !/\S\s+\S/.test(contato.nome)
      ? ['nome', 'Inclua o sobrenome ou deixe o nome em branco.']
      : !contato.email || !$('p-email').checkValidity()
        ? ['email', 'Informe um e-mail válido.']
        : !cnpjValido(contato.cnpj)
          ? ['cnpj', 'Confira o CNPJ da empresa.']
          : EMAIL_PESSOAL.test(contato.email) && pedidosDeEmail < PEDIDOS_DE_EMAIL.length
            ? ['email', PEDIDOS_DE_EMAIL[pedidosDeEmail++]]
            : [];
  mostrarErro(...erro);
  return !erro.length;
}

// A pessoa envia a mensagem pronta.
function mostrarEnviado() {
  const { nome, url, copiar } = destino();
  const falta = new Intl.ListFormat('pt-BR').format(
    [
      ['nome', 'nome completo'],
      ['email', 'e-mail'],
      ['cnpj', 'CNPJ'],
    ]
      .filter(([campo]) => !contato[campo])
      .map(([, texto]) => texto),
  );
  abrir(
    'pedido',
    `<div class="in"><div>${fechar}<h2>Falta só enviar</h2></div><p>${copiar ? `Copie esta mensagem e envie na conversa do ${nome}.` : `Abrimos o ${nome} com esta mensagem pronta. Toque em enviar por lá.`}</p><p class="msg" id="msg"></p><p>${falta ? `Na conversa, você informa ${falta} e marca a reunião com o especialista.` : 'Na conversa, você só escolhe o melhor horário para a reunião com o especialista.'}</p><div class="fim">${copiar ? '<button class="btn" data-copiar>Copiar mensagem</button>' : ''}<a class="btn${copiar ? ' claro' : ' wa'}" href="${escapa(url(mensagem()))}" target="_blank" rel="noopener">Abrir o ${nome}${copiar ? '' : ' de novo'}</a><button class="btn claro" data-voltar>Voltar ao pedido</button><button class="elo" data-limpar>Já enviei, fazer outro pedido</button></div></div>`,
  );
  $('msg').textContent = mensagem();
}

// Cases: a loja envia só o código do case. O link do PDF vai por e-mail e nunca passa por aqui.
const limparCnpj = v =>
  v
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 14);
function mascaraCnpj(v) {
  const c = limparCnpj(v);
  return (
    [c.slice(0, 2), c.slice(2, 5), c.slice(5, 8)].filter(Boolean).join('.') +
    (c.length > 8 ? `/${c.slice(8, 12)}` : '') +
    (c.length > 12 ? `-${c.slice(12)}` : '')
  );
}

// Dígitos verificadores, no formato só de números e no novo, com letras.
function cnpjValido(v) {
  const c = limparCnpj(v);
  const digito = base => {
    let peso = base.length - 7;
    let soma = 0;
    for (const x of base) {
      soma += (x.charCodeAt(0) - 48) * peso--;
      if (peso < 2) peso = 9;
    }
    const resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
  };
  const d = digito(c.slice(0, 12));
  return /^[A-Z0-9]{12}\d{2}$/.test(c) && new Set(c).size > 1 && c.slice(12) === `${d}${digito(c.slice(0, 12) + d)}`;
}

function abrirCase(id) {
  const c = cases.find(x => x.id === id);
  abrir(
    'caso',
    `<form class="in" novalidate data-id="${c.id}"><div>${fechar}<h2>Case ${escapa(c.nome)}</h2></div><p>Enviamos o link do PDF para o seu e-mail profissional. Ele vale por 3 dias.</p><label>E-mail profissional<input class="campo" id="email" name="email" type="email" autocomplete="email" inputmode="email" maxlength="200" required aria-describedby="erro" placeholder="nome@empresa.com.br"></label><label>CNPJ da empresa<input class="campo" id="cnpj" name="cnpj" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24" required aria-describedby="erro" placeholder="00.000.000/0000-00"></label><div class="isca" aria-hidden="true"><label>Não preencha<input name="site" tabindex="-1" autocomplete="off"></label></div><p class="erro" id="erro" role="alert"></p><button class="btn" type="submit">Receber PDF por e-mail</button><p class="sm">Usamos seus dados para enviar o case e falar com você sobre ele. Veja a <a href="${PRIVACIDADE}" target="_blank" rel="noopener">política de privacidade</a>.</p></form>`,
  );
  $('email').value = contato.email;
  $('cnpj').value = contato.cnpj;
  $('email').focus();
}

async function pedirCase(form) {
  const email = $('email').value.trim();
  const cnpj = limparCnpj($('cnpj').value);
  const falha = (texto, campo) => {
    $('erro').textContent = texto;
    for (const nome of ['email', 'cnpj']) $(nome).setAttribute('aria-invalid', nome === campo);
    if (campo) $(campo).focus();
  };
  if (!email || !$('email').checkValidity()) return falha('Confira o e-mail. O link do PDF vai para esse endereço.', 'email');
  if (!cnpjValido(cnpj)) return falha('Confira o CNPJ da empresa.', 'cnpj');
  falha('');
  Object.assign(contato, { email, cnpj: mascaraCnpj(cnpj) });
  guardar();

  const botao = form.querySelector('[type=submit]');
  botao.disabled = true;
  botao.textContent = 'Enviando…';
  const pedido = { case: form.dataset.id, email, cnpj, canal: canalDoLink ? canal : 'direto', site: form.elements.site.value };
  const resposta = await consultar(CASES_URL, pedido, 45000);
  if (!form.isConnected) return; // a pessoa abriu outro case enquanto este era enviado
  if (resposta?.ok === true) {
    form.innerHTML = `<div>${fechar}<h2>PDF a caminho</h2></div><p role="status">Enviamos o link para <b>${escapa(email)}</b>. Se não chegar em alguns minutos, olhe a caixa de spam.</p><p class="sm">O endereço está errado? Corrija e peça de novo.</p><button class="btn" type="button" data-fechar>Ver outros cases</button><button type="button" data-case="${form.dataset.id}">Corrigir o e-mail</button>`;
    return;
  }
  botao.disabled = false;
  botao.textContent = 'Receber PDF por e-mail';
  const campo = { EMAIL_INVALIDO: 'email', CNPJ_INVALIDO: 'cnpj', CNPJ_NAO_CONFIRMADO: 'cnpj' }[resposta?.codigo];
  falha(resposta?.mensagem || 'Não conseguimos enviar agora. Confira sua conexão e tente de novo.', campo);
}

function mudou() {
  guardar();
  mostrarBotoes();
}

document.addEventListener('click', e => {
  if (e.target.tagName === 'DIALOG') return e.target.close();
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if ('fechar' in d) b.closest('dialog').close();
  else if (d.case) abrirCase(d.case);
  else if (d.quero) {
    if (!itens.some(i => i.id === d.quero)) itens.push({ id: d.quero, opcoes: {} });
    mudou();
    abrirPedido(d.quero);
  } else if (d.opcao) {
    const { opcoes } = itens.find(i => i.id === d.item);
    const marcadas = (opcoes[d.pergunta] ??= []);
    const i = marcadas.indexOf(d.opcao);
    if (i < 0) marcadas.push(d.opcao);
    else marcadas.splice(i, 1);
    b.setAttribute('aria-pressed', i < 0);
    guardar();
  } else if (d.remover) {
    itens = itens.filter(i => i.id !== d.remover);
    mudou();
    abrirPedido();
  } else if (b.id === 'entregar') entregarPedido(b);
  else if ('copiar' in d) {
    navigator.clipboard?.writeText(mensagem()).then(
      () => (b.textContent = 'Mensagem copiada'),
      () => {},
    );
  } else if ('seguir' in d) abrirDados();
  else if (b.id === 'abrir-pedido' || 'voltar' in d) abrirPedido();
  else if ('limpar' in d) {
    itens = [];
    objetivo = '';
    mudou();
    $('pedido').close();
  }
});

document.addEventListener('input', e => {
  const campo = e.target;
  if ((campo.id === 'cnpj' || campo.id === 'p-cnpj') && campo.selectionEnd === campo.value.length) campo.value = mascaraCnpj(campo.value);
  if (campo.id === 'obj') objetivo = campo.value;
  else if (campo.dataset.contato) {
    contato[campo.dataset.contato] = campo.value.trim();
    campo.removeAttribute('aria-invalid');
    $('erro-dados').textContent = '';
  } else return;
  guardar();
});

document.addEventListener('submit', e => {
  e.preventDefault();
  pedirCase(e.target);
});

recuperar();
mostrarPagina();
mostrarBotoes();
// O link pode apontar direto para um produto, como /#apolo. A lista só existe agora, então a rolagem é feita aqui.
if (location.hash.length > 1) $(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: 'instant' });
buscarDadosDaConversa();
