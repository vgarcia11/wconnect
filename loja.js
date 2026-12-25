import { PRONTAS, ESPECIAIS, servicos, ofertas, cases, premios, ilustracao, corDaIlustracao } from './catalogo.js';

// Retorno ao canal que abriu a loja. O link do bot traz ?canal=nome; sem ele, ou com um nome fora da lista, vale o padrão.
// Só entram aqui endereços da Wconnect, para que ninguém desvie um pedido trocando o link.
const RETORNOS = {
  whatsapp: { nome: 'WhatsApp', url: texto => `https://wa.me/551150286511?text=${encodeURIComponent(texto)}` }
};
const CASES_URL = 'https://webhook.wconnect.tech/webhook/loja-wconnect-case';
const PRIVACIDADE = 'https://wconnect.com.br/politica-de-privacidade';
const CHAVE = 'loja-wconnect-projeto';

const pedido = new URLSearchParams(location.search).get('canal');
const canal = Object.hasOwn(RETORNOS, pedido ?? '') ? pedido : 'whatsapp';
const retorno = RETORNOS[canal];

const $ = id => document.getElementById(id);
const escapa = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const semAcento = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const servico = id => servicos.find(s => s.id === id);
const fechar = '<button class="x" data-fechar aria-label="Fechar">×</button>';

let aba = PRONTAS;
let itens = []; // {id, oferta, opcoes:{pergunta:[respostas]}}
let objetivo = '';
let edicao = null;
const contato = { email: '', cnpj: '' };

// O projeto fica guardado no navegador, para a pessoa não perder o que montou.
function guardar() {
  try { localStorage.setItem(CHAVE, JSON.stringify({ itens, objetivo })); } catch { /* navegação privada */ }
}
function recuperar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE));
    if (!Array.isArray(salvo?.itens)) return;
    // Descarta o que não existe mais no catálogo.
    itens = salvo.itens.flatMap(i => {
      const s = servico(i?.id);
      if (!s) return [];
      const opcoes = {};
      for (const [pergunta, lista] of Object.entries(s.perguntas)) {
        const validas = lista.filter(o => i.opcoes?.[pergunta]?.includes?.(o));
        if (validas.length) opcoes[pergunta] = validas;
      }
      return [{ id: s.id, oferta: ofertas.some(o => o.nome === i.oferta) ? i.oferta : '', opcoes }];
    });
    objetivo = typeof salvo.objetivo === 'string' ? salvo.objetivo.slice(0, 600) : '';
  } catch { /* conteúdo antigo ou inválido: começa vazio */ }
}

const nomeDoItem = i => i.oferta || servico(i.id).nome;
const resumo = i => Object.entries(i.opcoes).filter(([, r]) => r.length).map(([p, r]) => `${p}: ${r.join(', ')}`).join(' · ');

function mensagem() {
  const linhas = itens.map(i => {
    const planejamento = i.id === 'so' ? ' (Planejamento de Compras, Vendas e Operação)' : '';
    return `• ${nomeDoItem(i)}${planejamento}${resumo(i) ? `\n   ${resumo(i)}` : ''}`;
  });
  const alvo = objetivo.trim() ? `\n\nObjetivo: ${objetivo.trim()}` : '';
  return `Olá! Montei meu projeto na loja da Wconnect.\n\n${linhas.join('\n')}${alvo}\n\nQuero receber uma proposta.`;
}

function mostrarFixos() {
  $('of').innerHTML = ofertas.map((o, i) => {
    const barras = [50, 74, 62, 96, 84, 112, 134].map((h, j) => `<rect x="${j * 60}" y="${150 - h}" width="44" height="${h}" rx="8" fill="${j > 4 ? '#fff' : '#1f84bd'}"/>`).join('');
    return `<button data-oferta="${i}"><span><h3>${escapa(o.nome)}</h3><p>${escapa(o.descricao)}</p></span>${i ? '' : `<svg viewBox="0 0 420 150" aria-hidden="true">${barras}</svg>`}<span>Quero começar por aqui</span></button>`;
  }).join('');
  $('cg').innerHTML = cases.map(c => `<article${c.premio ? ' class="big"' : ''}><small>${escapa(c.setor)}</small><h3>${escapa(c.nome)}</h3><p>${escapa(c.resumo)}</p>${c.premio ? `<p class="tag">${escapa(c.premio)}</p>` : ''}<button data-case="${c.id}" aria-label="Receber o PDF do case ${escapa(c.nome)}">Receber PDF</button></article>`).join('');
  $('pg').innerHTML = premios.map(p => `<li><b>${p.ano}</b><span>${escapa(p.nome)}${p.projeto ? `<small>${escapa(p.projeto)}</small>` : ''}</span></li>`).join('');
}

function mostrarServicos() {
  const busca = semAcento($('q').value.trim());
  const especiais = aba === ESPECIAIS && !busca;
  $('fil').innerHTML = [PRONTAS, ESPECIAIS].map(a => `<button class="chip" data-aba="${a}" aria-pressed="${a === aba}">${a}</button>`).join('');
  $('servicos').classList.toggle('esp', especiais);
  $('st').textContent = busca ? 'Resultado da busca' : especiais ? ESPECIAIS : 'Soluções prontas para operar';
  $('sl').textContent = especiais
    ? 'Software sob medida, desenhado para a sua empresa e feito com você, da primeira conversa ao suporte.'
    : 'Plataformas da Wconnect que se ajustam às regras do seu negócio. O valor vem na proposta, depois de entendermos o seu caso.';
  const lista = servicos.filter(s => busca ? semAcento(JSON.stringify(s)).includes(busca) : s.aba === aba);
  const cartoes = lista.map(s => {
    const cor = corDaIlustracao(s.id);
    return `<button class="card" data-servico="${s.id}" style="--c:${cor};--t:${cor === '#143e6b' ? '#fff' : '#06263f'}">${ilustracao(s.id)}<div><h3>${escapa(s.nome)}</h3><p>${escapa(s.descricao)}</p><span>${itens.some(i => i.id === s.id) ? 'No seu projeto' : 'Ver e adicionar'}</span></div></button>`;
  });
  if (aba === PRONTAS && !busca) cartoes.push(`<button class="card go" data-aba="${ESPECIAIS}"><div><h3>Precisa de algo só seu?</h3><p>Conheça os Projetos Especiais e Personalizados: software sob medida para a sua empresa.</p><span>Ver projetos especiais</span></div></button>`);
  $('grid').innerHTML = cartoes.join('');
  $('vz').hidden = lista.length > 0;
  $('n').textContent = itens.length;
}

function abrir(dialogo, html) {
  const d = $(dialogo);
  d.innerHTML = html;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}

function abrirServico(id, oferta = '') {
  const s = servico(id);
  const atual = itens.find(i => i.id === id);
  edicao = { id, oferta: oferta || atual?.oferta || '', opcoes: structuredClone(atual?.opcoes ?? {}) };
  const perguntas = Object.entries(s.perguntas).map(([p, lista]) => `<fieldset><legend>${escapa(p)}</legend><div class="cs">${lista.map(o => `<button class="chip" data-pergunta="${escapa(p)}" data-opcao="${escapa(o)}" aria-pressed="${!!edicao.opcoes[p]?.includes(o)}">${escapa(o)}</button>`).join('')}</div></fieldset>`).join('');
  abrir('det', `<div class="in"><div class="top">${ilustracao(id)}<div><h2>${escapa(s.nome)}</h2><p>${escapa(s.descricao)}</p><ul>${s.destaques.map(x => `<li>${escapa(x)}</li>`).join('')}</ul>${s.prova ? `<p class="case">${escapa(s.prova)}</p>` : ''}</div></div><div class="opts">${fechar}<h3 style="font-size:21px;margin-bottom:18px">${escapa(edicao.oferta || 'O que você precisa?')}</h3>${perguntas}<p class="sm" style="margin-bottom:14px">Marque quantas quiser. Se não souber, deixe em branco.</p><button class="btn" data-adicionar>${atual ? 'Atualizar no projeto' : 'Adicionar ao meu projeto'}</button></div></div>`);
}

function abrirProjeto() {
  const topo = `<div>${fechar}<h2 style="font-size:26px">Meu projeto</h2></div>`;
  if (!itens.length) {
    abrir('cart', `<div class="in">${topo}<p>Seu projeto está vazio. Escolha um serviço para começar.</p><button class="btn" data-fechar>Ver serviços</button></div>`);
    return;
  }
  const lista = itens.map(i => `<div class="it">${ilustracao(i.id)}<div><b>${escapa(nomeDoItem(i))}</b><p>${escapa(resumo(i) || 'Detalhes a definir na conversa')}</p><button data-servico="${i.id}">Editar</button> &nbsp; <button data-remover="${i.id}">Remover</button></div></div>`).join('');
  abrir('cart', `<div class="in">${topo}${lista}<label>Qual resultado você espera?<textarea id="obj" rows="3" maxlength="600" placeholder="Ex.: reduzir a falta de produtos nas lojas"></textarea></label><p class="sm">Valor e prazo vêm na proposta, depois da conversa com o especialista.</p><a class="btn wa" id="enviar" target="_blank" rel="noopener">Solicitar proposta no ${retorno.nome}</a></div>`);
  $('obj').value = objetivo;
  $('enviar').href = retorno.url(mensagem());
}

function mostrarEnviado() {
  abrir('cart', `<div class="in"><div>${fechar}<h2 style="font-size:26px">Falta só enviar</h2></div><p>Abrimos o ${retorno.nome} com esta mensagem pronta. Toque em enviar por lá.</p><p class="msg" id="msg"></p><p>Na conversa, você informa nome, e-mail e CNPJ e marca a reunião com o especialista.</p><a class="btn wa" href="${escapa(retorno.url(mensagem()))}" target="_blank" rel="noopener">Abrir o ${retorno.nome} de novo</a><button class="btn" data-voltar>Voltar ao projeto</button><button data-limpar>Já enviei, começar outro projeto</button></div>`);
  $('msg').textContent = mensagem();
}

// Cases: a loja envia só o código do case. O link do PDF vai por e-mail e nunca passa por aqui.
const limparCnpj = v => v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 14);
function mascaraCnpj(v) {
  const c = limparCnpj(v);
  return [c.slice(0, 2), c.slice(2, 5), c.slice(5, 8)].filter(Boolean).join('.') + (c.length > 8 ? `/${c.slice(8, 12)}` : '') + (c.length > 12 ? `-${c.slice(12)}` : '');
}

function abrirCase(id) {
  const c = cases.find(x => x.id === id);
  abrir('caso', `<form class="in" novalidate data-id="${c.id}"><div>${fechar}<h2>Case ${escapa(c.nome)}</h2></div><p>Enviamos o link do PDF para o seu e-mail profissional. Ele vale por 3 dias.</p><label>E-mail profissional<input class="campo" id="email" name="email" type="email" autocomplete="email" inputmode="email" maxlength="200" required aria-describedby="erro" placeholder="nome@empresa.com.br"></label><label>CNPJ da empresa<input class="campo" id="cnpj" name="cnpj" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24" required aria-describedby="erro" placeholder="00.000.000/0000-00"></label><div class="isca" aria-hidden="true"><label>Não preencha<input name="site" tabindex="-1" autocomplete="off"></label></div><p class="erro" id="erro" role="alert"></p><button class="btn" type="submit">Receber PDF por e-mail</button><p class="sm">Usamos seus dados para enviar o case e falar com você sobre ele. Veja a <a href="${PRIVACIDADE}" target="_blank" rel="noopener">política de privacidade</a>.</p></form>`);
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
  if (cnpj.length !== 14) return falha('O CNPJ tem 14 caracteres. Confira o número da empresa.', 'cnpj');
  falha('');
  Object.assign(contato, { email, cnpj: mascaraCnpj(cnpj) });

  const botao = form.querySelector('[type=submit]');
  botao.disabled = true;
  botao.textContent = 'Enviando…';
  let resposta = null;
  try {
    const r = await fetch(CASES_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ case: form.dataset.id, email, cnpj, canal: pedido ? canal : 'direto', site: form.elements.site.value }), signal: AbortSignal.timeout(45000) });
    resposta = await r.json();
  } catch { /* sem conexão, demora ou resposta inválida */ }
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
  mostrarServicos();
}

document.addEventListener('click', e => {
  if (e.target.tagName === 'DIALOG') return e.target.close();
  const link = e.target.closest('a');
  if (link?.dataset.nav) {
    aba = link.dataset.nav === '1' ? ESPECIAIS : PRONTAS;
    $('q').value = '';
    return mostrarServicos();
  }
  if (link?.id === 'enviar') return void setTimeout(mostrarEnviado); // depois que o navegador abrir o link
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if ('fechar' in d) b.closest('dialog').close();
  else if (d.aba) {
    aba = d.aba;
    $('q').value = '';
    mostrarServicos();
    if (b.classList.contains('go')) $('servicos').scrollIntoView();
  } else if (d.oferta) abrirServico(ofertas[d.oferta].servico, ofertas[d.oferta].nome);
  else if (d.case) abrirCase(d.case);
  else if (d.servico) {
    $('cart').close();
    abrirServico(d.servico);
  } else if (d.opcao) {
    const marcadas = (edicao.opcoes[d.pergunta] ??= []);
    const i = marcadas.indexOf(d.opcao);
    if (i < 0) marcadas.push(d.opcao);
    else marcadas.splice(i, 1);
    b.setAttribute('aria-pressed', i < 0);
  } else if (d.remover) {
    itens = itens.filter(i => i.id !== d.remover);
    mudou();
    abrirProjeto();
  } else if ('adicionar' in d) {
    const i = itens.findIndex(x => x.id === edicao.id);
    if (i < 0) itens.push(edicao);
    else itens[i] = edicao;
    $('det').close();
    mudou();
    abrirProjeto();
  } else if (b.id === 'open' || 'voltar' in d) abrirProjeto();
  else if ('limpar' in d) {
    itens = [];
    objetivo = '';
    mudou();
    $('cart').close();
  }
});

document.addEventListener('input', e => {
  if (e.target.id === 'q') mostrarServicos();
  else if (e.target.id === 'obj') {
    objetivo = e.target.value;
    $('enviar').href = retorno.url(mensagem());
    guardar();
  } else if (e.target.id === 'cnpj' && e.target.selectionEnd === e.target.value.length) e.target.value = mascaraCnpj(e.target.value);
});

document.addEventListener('submit', e => {
  e.preventDefault();
  pedirCase(e.target);
});

recuperar();
mostrarFixos();
mostrarServicos();
