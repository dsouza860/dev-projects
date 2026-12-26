const nomeProjeto = document.querySelector(".nome-projeto");
const listaProjetos = document.querySelector(".lista-projetos");
let filtroAtual = "Todos";
function addProjetos() {
  if (nomeProjeto.value.trim() === "") {
    alert("Informe o nome do projeto!");
  } else {
    criaProjeto(nomeProjeto.value, false);
    nomeProjeto.value = "";
    filtrarProjetos(filtroAtual);
    atualizarContadores();
    salvarProjetos();
  }
}
const botoes = document.querySelectorAll(".filtro button");

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    filtroAtual = botao.textContent;
    filtrarProjetos(filtroAtual);
  });
});
function bloquearControles(bloquear, botaoAtual) {
  const controles = document.querySelectorAll(".filtro button, .btn, .nome-projeto, .checkbox-projeto, .btn-excluir");
  controles.forEach((c) => {
    c.disabled = bloquear;
  });

  const botoesEditar = document.querySelectorAll(".btn-editar");
  botoesEditar.forEach((e) =>{
     if(e !== botaoAtual){
      e.disabled = bloquear;
     }
  })
}
function criaProjeto(nome, concluido) {
  const li = document.createElement("li");
  li.classList.add("li-projetos");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("checkbox-projeto");
  checkbox.checked = concluido;

  const span = document.createElement("span");
  span.classList.add("texto-projeto");
  span.textContent = nome;
  span.classList.toggle("projeto-concluido", checkbox.checked);

  const btnEditar = document.createElement("button");
  btnEditar.classList.add("btn-editar");
  btnEditar.textContent = "Editar";

  const btnExcluir = document.createElement("button");
  btnExcluir.classList.add("btn-excluir");
  btnExcluir.textContent = "Excluir";

  listaProjetos.appendChild(li);
  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(btnEditar);
  li.appendChild(btnExcluir);

  //evento change
  checkbox.addEventListener("change", () => {
    span.classList.toggle("projeto-concluido", checkbox.checked);
    filtrarProjetos(filtroAtual);
    atualizarContadores();
    salvarProjetos();
  });
  let editando = false;
  let inputEditar;
  //evento editar
  btnEditar.addEventListener("click", () => {
    if (!editando) {
      bloquearControles(true, btnEditar);
      inputEditar = document.createElement("input");
      inputEditar.type = "text";
      inputEditar.classList.add("input-editar");
      inputEditar.value = span.textContent;
      span.hidden = true;
      btnEditar.textContent = "Salvar";
      editando = true;
      li.insertBefore(inputEditar, span);
    } else {
      if (inputEditar.value.trim() === "") {
        alert("Informe um valor valido!");
      } else {
        bloquearControles(false, btnEditar);
        span.textContent = inputEditar.value;
        span.hidden = false;
        inputEditar.remove();
        btnEditar.textContent = "Editar";
        editando = false;

        salvarProjetos();
      }
    }
  });
  //evento remover
  btnExcluir.addEventListener("click", () => {
    li.remove();
    atualizarContadores();
    salvarProjetos();
  });
}

function filtrarProjetos(filtro) {
  const proj = document.querySelectorAll(".li-projetos");
  proj.forEach((p) => {
    const checkbox = p.querySelector(".checkbox-projeto").checked;
    if (filtro === "Todos") {
      p.style.display = "flex";
    } else if (filtro === "Pendentes" && checkbox === false) {
      p.style.display = "flex";
    } else if (filtro === "Concluídos" && checkbox !== false) {
      p.style.display = "flex";
    } else {
      p.style.display = "none";
    }
  });
}
function atualizarContadores() {
  const proj = document.querySelectorAll(".li-projetos");
  const spTotal = document.querySelector(".sp-total");
  const spPendentes = document.querySelector(".sp-pendentes");
  const spConcluidos = document.querySelector(".sp-concluidos");
  const porcentagem = document.querySelector(".porcentagem");
  const progresso = document.querySelector(".progresso");
  const qtdProjetos = document.querySelector(".quantidade-projetos");
  let qtdPendentes = 0;
  let qtdConcluidos = 0;
  let totalPorcentagem = 0;
  spTotal.textContent = proj.length;
  proj.forEach((p) => {
    const checkbox = p.querySelector(".checkbox-projeto").checked;
    if (checkbox === false) {
      qtdPendentes++;
    } else {
      qtdConcluidos++;
    }
  });
  spPendentes.textContent = qtdPendentes;
  spConcluidos.textContent = qtdConcluidos;
  if (proj.length > 0) {
    totalPorcentagem = (qtdConcluidos / proj.length) * 100;
  }
  porcentagem.textContent = `${Math.round(totalPorcentagem)}%`;
  progresso.style.width = `${totalPorcentagem}%`;
  qtdProjetos.textContent = `${qtdConcluidos} de ${proj.length} projetos concluídos`;
}
function salvarProjetos() {
  const proj = document.querySelectorAll(".li-projetos");

  const projetos = [];
  proj.forEach((p) => {
    const nome = p.querySelector(".texto-projeto").textContent;
    const checkbox = p.querySelector(".checkbox-projeto").checked;
    const projects = { nome: nome, concluido: checkbox };
    projetos.push(projects);
  });
  const projetosJson = JSON.stringify(projetos);
  localStorage.setItem("projetos", projetosJson);
}
function carregaProjetos() {
  const dados = localStorage.getItem("projetos");
  if (dados !== null) {
    const projetosRecuperados = JSON.parse(dados);
    projetosRecuperados.forEach((p) => {
      criaProjeto(p.nome, p.concluido);
    });
  }
  atualizarContadores();
  filtrarProjetos(filtroAtual);
}
carregaProjetos();
