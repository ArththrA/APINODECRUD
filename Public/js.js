const inputNome = document.getElementById('nome');
const inputCPF = document.getElementById('cpf');
const inputTelefone = document.getElementById('telefone');
const inputEmail = document.getElementById('email');
const inputMatricula = document.getElementById('matricula');
const btnSalvar = document.getElementById('btnSalvar');
const listaAlunos = document.getElementById('listaAlunos');

let alunos = JSON.parse(localStorage.getItem('alunos')) || [];
let editIndex = -1;

function renderizarAlunos() {
  listaAlunos.innerHTML = '';

  if (alunos.length === 0) {
    listaAlunos.innerHTML = '<li>Nenhum aluno cadastrado.</li>';
    return;
  }

  alunos.forEach((aluno, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${aluno.nome}</strong> | CPF: ${aluno.cpf} | Telefone: ${aluno.telefone} | Email: ${aluno.email} | Matrícula: ${aluno.matricula}
      <button data-index="${index}" class="editar">Editar</button>
      <button data-index="${index}" class="deletar">Deletar</button>
    `;
    listaAlunos.appendChild(li);
  });
}

function salvarLocalStorage() {
  localStorage.setItem('alunos', JSON.stringify(alunos));
}

function limparCampos() {
  inputNome.value = '';
  inputCPF.value = '';
  inputTelefone.value = '';
  inputEmail.value = '';
  inputMatricula.value = '';
  editIndex = -1;
  btnSalvar.textContent = 'Salvar';
}

btnSalvar.addEventListener('click', () => {
  const novoAluno = {
    nome: inputNome.value.trim(),
    cpf: inputCPF.value.trim(),
    telefone: inputTelefone.value.trim(),
    email: inputEmail.value.trim(),
    matricula: inputMatricula.value.trim(),
  };

  // Validação simples
  if (!novoAluno.nome || !novoAluno.cpf || !novoAluno.telefone || !novoAluno.email || !novoAluno.matricula) {
    alert('Por favor, preencha todos os campos.');
    return;
  }

  if (editIndex === -1) {
    alunos.push(novoAluno);
  } else {
    alunos[editIndex] = novoAluno;
  }

  salvarLocalStorage();
  renderizarAlunos();
  limparCampos();
});

listaAlunos.addEventListener('click', (e) => {
  if (e.target.classList.contains('editar')) {
    editIndex = Number(e.target.dataset.index);
    const aluno = alunos[editIndex];

    inputNome.value = aluno.nome;
    inputCPF.value = aluno.cpf;
    inputTelefone.value = aluno.telefone;
    inputEmail.value = aluno.email;
    inputMatricula.value = aluno.matricula;

    btnSalvar.textContent = 'Atualizar';
  }

  if (e.target.classList.contains('deletar')) {
    const index = Number(e.target.dataset.index);
    if (confirm(`Deseja realmente deletar o aluno ${alunos[index].nome}?`)) {
      alunos.splice(index, 1);
      salvarLocalStorage();
      renderizarAlunos();
      limparCampos();
    }
  }
});

window.onload = renderizarAlunos;
