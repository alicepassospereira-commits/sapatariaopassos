let consertos = JSON.parse(localStorage.getItem("consertos")) || [];
let prontos = JSON.parse(localStorage.getItem("prontos")) || [];

function salvarOrcamento() {
  let nome = document.getElementById("nome").value;
  let telefone = document.getElementById("telefone").value;
  let valor = parseFloat(document.getElementById("valor").value);
  let pagamento = document.getElementById("pagamento").value;
  let entrada = parseFloat(document.getElementById("entrada").value) || 0;
  let data = document.getElementById("data").value;
  let descricao = document.getElementById("descricao").value;

  if (!nome || !telefone || !valor || !descricao || !data) {
    alert("Preencha todos os campos obrigatórios!");
    return;
  }

  let restante = pagamento === "entrada" ? valor - entrada : 0;
  let orcamento = { nome, telefone, valor, pagamento, entrada, restante, data, descricao };

  consertos.push(orcamento);
  localStorage.setItem("consertos", JSON.stringify(consertos));

  alert("Orçamento salvo!");
  limparCampos();
  carregarListas();
}

function limparCampos() {
  document.getElementById("nome").value = "";
  document.getElementById("telefone").value = "";
  document.getElementById("valor").value = "";
  document.getElementById("pagamento").value = "pago";
  document.getElementById("entrada").value = "";
  document.getElementById("data").value = "";
  document.getElementById("descricao").value = "";
}

function carregarListas() {
  let divConsertos = document.getElementById("lista-consertos");
  let divProntos = document.getElementById("lista-prontos");
  let divAgenda = document.getElementById("lista-agenda");
  divConsertos.innerHTML = "";
  divProntos.innerHTML = "";
  divAgenda.innerHTML = "";

  // Consertos em andamento
  consertos.forEach((c, i) => {
    divConsertos.innerHTML += `
      <div class="card">
        <b>${c.nome}</b><br>
        Tel: ${c.telefone}<br>
        Serviço: ${c.descricao}<br>
        Valor: R$${c.valor.toFixed(2)}<br>
        ${c.pagamento === "entrada" ? "Entrada: R$" + c.entrada.toFixed(2) + " | Falta: R$" + c.restante.toFixed(2) : "Pago"}<br>
        Entrega: ${c.data}<br>
        <button class="action" onclick="enviarPrevisao(${i})">Enviar Previsão no WhatsApp</button>
        <button class="action" onclick="marcarPronto(${i})">Marcar como Pronto</button>
      </div>
    `;
  });

  // Consertos prontos
  prontos.forEach((c) => {
    divProntos.innerHTML += `
      <div class="card">
        <b>${c.nome}</b><br>
        Tel: ${c.telefone}<br>
        Serviço: ${c.descricao}<br>
        Valor: R$${c.valor.toFixed(2)}<br>
        <button class="action" onclick="avisarCliente('${c.telefone}', '${c.nome}')">Avisar no WhatsApp</button>
      </div>
    `;
  });

  // Agenda do dia
  let hoje = new Date().toISOString().split("T")[0];
  let entregasHoje = consertos.filter(c => c.data === hoje);
  if (entregasHoje.length === 0) {
    divAgenda.innerHTML = "<p>Nenhuma entrega para hoje.</p>";
  } else {
    entregasHoje.forEach(c => {
      divAgenda.innerHTML += `
        <div class="card">
          <b>${c.nome}</b><br>
          Tel: ${c.telefone}<br>
          Serviço: ${c.descricao}<br>
          Valor: R$${c.valor.toFixed(2)}<br>
          Entrega hoje (${c.data})
        </div>
      `;
    });
  }
}

function marcarPronto(index) {
  let c = consertos[index];
  prontos.push(c);
  consertos.splice(index, 1);
  salvarDados();
  carregarListas();
}

function enviarPrevisao(index) {
  let c = consertos[index];
  let msg = `Olá ${c.nome}, seu conserto na Sapataria Passos foi registrado.\nValor: R$${c.valor.toFixed(2)}\nEntrega prevista: ${c.data}`;
  window.open(`https://wa.me/55${c.telefone}?text=${encodeURIComponent(msg)}`);
}

function avisarCliente(telefone, nome) {
  let msg = `Olá ${nome}, seu conserto na Sapataria Passos está pronto para retirada!`;
  window.open(`https://wa.me/55${telefone}?text=${encodeURIComponent(msg)}`);
}

function salvarDados() {
  localStorage.setItem("consertos", JSON.stringify(consertos));
  localStorage.setItem("prontos", JSON.stringify(prontos));
}

function showTab(tab) {
  document.querySelectorAll(".tab").forEach(div => div.style.display = "none");
  document.getElementById(tab).style.display = "block";
  document.querySelectorAll("nav button").forEach(b => b.classList.remove("active"));
  document.querySelector(`nav button[onclick="showTab('${tab}')"]`).classList.add("active");
}

carregarListas();
