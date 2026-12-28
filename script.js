"use strict";

// Sistema de Chamados — Suporte de TI (projeto de estudo, dados fictícios)
// Persistência: localStorage do navegador.

const CHAVE_CHAMADOS = "chamados-suporte-ti:chamados";
const CHAVE_EQUIPAMENTOS = "chamados-suporte-ti:equipamentos";

const ROTULO_CATEGORIA = {
  hardware: "Hardware",
  software: "Software",
  rede: "Rede",
  impressora: "Impressora",
  acesso: "Acesso / senha"
};
const ROTULO_PRIORIDADE = { baixa: "Baixa", media: "Média", alta: "Alta" };
const ROTULO_STATUS = {
  aberto: "Aberto",
  atendimento: "Em atendimento",
  resolvido: "Resolvido"
};

function exemplosChamados() {
  return [
    { id: "ex-1", titulo: "Computador não liga", solicitante: "Ana (exemplo)", categoria: "hardware", prioridade: "alta", descricao: "Ao apertar o botão, nenhuma luz acende. Testada outra tomada, sem sucesso.", status: "aberto", criadoEm: "2026-12-20" },
    { id: "ex-2", titulo: "Impressora travando papel", solicitante: "Bruno (exemplo)", categoria: "impressora", prioridade: "media", descricao: "Papel trava a cada poucas páginas na bandeja principal.", status: "atendimento", criadoEm: "2026-12-21" },
    { id: "ex-3", titulo: "Sem acesso à rede Wi-Fi", solicitante: "Carla (exemplo)", categoria: "rede", prioridade: "alta", descricao: "Notebook não enxerga a rede da empresa desde a manhã.", status: "aberto", criadoEm: "2026-12-22" },
    { id: "ex-4", titulo: "Esqueci a senha do sistema", solicitante: "Diego (exemplo)", categoria: "acesso", prioridade: "baixa", descricao: "Solicita redefinição de senha do sistema interno.", status: "resolvido", criadoEm: "2026-12-19" },
    { id: "ex-5", titulo: "Planilha fecha sozinha", solicitante: "Elisa (exemplo)", categoria: "software", prioridade: "media", descricao: "Arquivo grande fecha ao salvar; outros arquivos funcionam.", status: "atendimento", criadoEm: "2026-12-23" }
  ];
}

function exemplosEquipamentos() {
  return [
    { id: "eq-1", tipo: "Computador", modelo: "Dell OptiPlex 3080", patrimonio: "PAT-0001", setor: "Administrativo", status: "Em uso" },
    { id: "eq-2", tipo: "Notebook", modelo: "Lenovo IdeaPad 3", patrimonio: "PAT-0002", setor: "Comercial", status: "Em uso" },
    { id: "eq-3", tipo: "Impressora", modelo: "HP LaserJet Pro", patrimonio: "PAT-0003", setor: "Financeiro", status: "Manutenção" },
    { id: "eq-4", tipo: "Monitor", modelo: "Samsung 24 polegadas", patrimonio: "PAT-0004", setor: "Estoque de TI", status: "Estoque" }
  ];
}

function carregar(chave, exemplos) {
  try {
    const bruto = localStorage.getItem(chave);
    if (bruto === null) {
      const inicial = exemplos();
      localStorage.setItem(chave, JSON.stringify(inicial));
      return inicial;
    }
    const dados = JSON.parse(bruto);
    return Array.isArray(dados) ? dados : [];
  } catch (e) {
    return exemplos();
  }
}

function salvar(chave, dados) {
  localStorage.setItem(chave, JSON.stringify(dados));
}

let chamados = carregar(CHAVE_CHAMADOS, exemplosChamados);
let equipamentos = carregar(CHAVE_EQUIPAMENTOS, exemplosEquipamentos);

function novoId() {
  return "id-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
}

function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = String(texto == null ? "" : texto);
  return div.innerHTML;
}

function atualizarResumo() {
  document.getElementById("count-abertos").textContent =
    chamados.filter(function (c) { return c.status === "aberto"; }).length;
  document.getElementById("count-atendimento").textContent =
    chamados.filter(function (c) { return c.status === "atendimento"; }).length;
  document.getElementById("count-resolvidos").textContent =
    chamados.filter(function (c) { return c.status === "resolvido"; }).length;
  document.getElementById("count-equipamentos").textContent = equipamentos.length;
}

function chamadosFiltrados() {
  const busca = document.getElementById("filtro-busca").value.trim().toLowerCase();
  const status = document.getElementById("filtro-status").value;
  const prioridade = document.getElementById("filtro-prioridade").value;
  return chamados.filter(function (c) {
    if (status && c.status !== status) return false;
    if (prioridade && c.prioridade !== prioridade) return false;
    if (busca) {
      const texto = (c.titulo + " " + c.solicitante + " " + c.descricao).toLowerCase();
      if (texto.indexOf(busca) === -1) return false;
    }
    return true;
  });
}

function renderChamados() {
  const lista = document.getElementById("lista-chamados");
  const visiveis = chamadosFiltrados();
  document.getElementById("chamados-vazio").hidden = visiveis.length > 0;
  lista.innerHTML = visiveis.map(function (c) {
    const proximo = c.status === "aberto"
      ? '<button type="button" class="acao" data-acao="avancar" data-id="' + c.id + '">Iniciar atendimento</button>'
      : c.status === "atendimento"
        ? '<button type="button" class="acao" data-acao="avancar" data-id="' + c.id + '">Marcar como resolvido</button>'
        : '<button type="button" class="acao secundario" data-acao="reabrir" data-id="' + c.id + '">Reabrir chamado</button>';
    return "<li class=\"item\">" +
      "<h3>" + escapar(c.titulo) + "</h3>" +
      "<p class=\"meta\">Solicitante: " + escapar(c.solicitante) +
      " · Categoria: " + escapar(ROTULO_CATEGORIA[c.categoria] || c.categoria) +
      " · Aberto em: " + escapar(c.criadoEm) + "</p>" +
      (c.descricao ? "<p>" + escapar(c.descricao) + "</p>" : "") +
      "<p><span class=\"selo " + c.prioridade + "\">Prioridade " + escapar(ROTULO_PRIORIDADE[c.prioridade]) + "</span> " +
      "<span class=\"selo " + (c.status === "resolvido" ? "resolvido" : "") + "\">" + escapar(ROTULO_STATUS[c.status]) + "</span></p>" +
      "<div class=\"acoes\">" + proximo +
      '<button type="button" class="perigo" data-acao="excluir" data-id="' + c.id + '">Excluir</button>' +
      "</div></li>";
  }).join("");
}

function renderEquipamentos() {
  const lista = document.getElementById("lista-equipamentos");
  document.getElementById("equipamentos-vazio").hidden = equipamentos.length > 0;
  lista.innerHTML = equipamentos.map(function (e) {
    return "<li class=\"item\">" +
      "<h3>" + escapar(e.tipo) + " — " + escapar(e.modelo) + "</h3>" +
      "<p class=\"meta\">Patrimônio: " + escapar(e.patrimonio) +
      " · Setor: " + escapar(e.setor) +
      " · Status: " + escapar(e.status) + "</p>" +
      "<div class=\"acoes\">" +
      '<button type="button" class="perigo" data-acao="excluir-equipamento" data-id="' + e.id + '">Excluir</button>' +
      "</div></li>";
  }).join("");
}

function renderTudo() {
  atualizarResumo();
  renderChamados();
  renderEquipamentos();
}

document.getElementById("form-chamado").addEventListener("submit", function (evento) {
  evento.preventDefault();
  chamados.unshift({
    id: novoId(),
    titulo: document.getElementById("ch-titulo").value.trim(),
    solicitante: document.getElementById("ch-solicitante").value.trim(),
    categoria: document.getElementById("ch-categoria").value,
    prioridade: document.getElementById("ch-prioridade").value,
    descricao: document.getElementById("ch-descricao").value.trim(),
    status: "aberto",
    criadoEm: new Date().toISOString().slice(0, 10)
  });
  salvar(CHAVE_CHAMADOS, chamados);
  evento.target.reset();
  renderTudo();
});

document.getElementById("form-equipamento").addEventListener("submit", function (evento) {
  evento.preventDefault();
  equipamentos.unshift({
    id: novoId(),
    tipo: document.getElementById("eq-tipo").value,
    modelo: document.getElementById("eq-modelo").value.trim(),
    patrimonio: document.getElementById("eq-patrimonio").value.trim(),
    setor: document.getElementById("eq-setor").value.trim(),
    status: document.getElementById("eq-status").value
  });
  salvar(CHAVE_EQUIPAMENTOS, equipamentos);
  evento.target.reset();
  renderTudo();
});

["filtro-busca", "filtro-status", "filtro-prioridade"].forEach(function (id) {
  document.getElementById(id).addEventListener("input", renderChamados);
  document.getElementById(id).addEventListener("change", renderChamados);
});

document.getElementById("btn-exemplos").addEventListener("click", function () {
  if (!window.confirm("Restaurar os dados de exemplo? Isso substitui os chamados e equipamentos atuais.")) return;
  chamados = exemplosChamados();
  equipamentos = exemplosEquipamentos();
  salvar(CHAVE_CHAMADOS, chamados);
  salvar(CHAVE_EQUIPAMENTOS, equipamentos);
  renderTudo();
});

document.addEventListener("click", function (evento) {
  const botao = evento.target.closest("button[data-acao]");
  if (!botao) return;
  const id = botao.getAttribute("data-id");
  const acao = botao.getAttribute("data-acao");

  if (acao === "avancar" || acao === "reabrir") {
    const chamado = chamados.find(function (c) { return c.id === id; });
    if (!chamado) return;
    if (acao === "reabrir") chamado.status = "aberto";
    else if (chamado.status === "aberto") chamado.status = "atendimento";
    else if (chamado.status === "atendimento") chamado.status = "resolvido";
    salvar(CHAVE_CHAMADOS, chamados);
    renderTudo();
  } else if (acao === "excluir") {
    const chamado = chamados.find(function (c) { return c.id === id; });
    if (!chamado) return;
    if (!window.confirm("Excluir o chamado \"" + chamado.titulo + "\"?")) return;
    chamados = chamados.filter(function (c) { return c.id !== id; });
    salvar(CHAVE_CHAMADOS, chamados);
    renderTudo();
  } else if (acao === "excluir-equipamento") {
    const equipamento = equipamentos.find(function (e) { return e.id === id; });
    if (!equipamento) return;
    if (!window.confirm("Excluir o equipamento " + equipamento.patrimonio + " (" + equipamento.modelo + ")?")) return;
    equipamentos = equipamentos.filter(function (e) { return e.id !== id; });
    salvar(CHAVE_EQUIPAMENTOS, equipamentos);
    renderTudo();
  }
});

renderTudo();

// Tema claro/escuro: a pessoa escolhe e fica salvo no navegador
(function () {
  var btn = document.getElementById("btn-tema");
  if (!btn) return;
  function aplicar(claro) {
    document.body.classList.toggle("claro", claro);
    btn.textContent = claro ? "🌙 Tema escuro" : "☀️ Tema claro";
  }
  aplicar(localStorage.getItem("tema-chamados") === "claro");
  btn.addEventListener("click", function () {
    var claro = !document.body.classList.contains("claro");
    localStorage.setItem("tema-chamados", claro ? "claro" : "escuro");
    aplicar(claro);
  });
})();
