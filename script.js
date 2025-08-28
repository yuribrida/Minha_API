let cadastros = [];

// Carregar JSON com fetch
fetch("cadastros.json")
  .then(response => response.json())
  .then(data => {
    cadastros = data;
  })
  .catch(error => {
    console.error("Erro ao carregar JSON:", error);
  });

// Função de busca pelo CPF
function buscarCPF() {
  const cpfDigitado = document.getElementById("cpfInput").value.trim();
  const resultadoDiv = document.getElementById("resultado");

  if (!cpfDigitado) {
    resultadoDiv.innerHTML = "<p style='color:red;'>⚠️ Por favor, digite um CPF.</p>";
    return;
  }

  const encontrado = cadastros.find(cadastro => cadastro.cpf === cpfDigitado);

  if (encontrado) {
    resultadoDiv.innerHTML = `
      <p><strong>Nome:</strong> ${encontrado.nome}</p>
      <p><strong>CPF:</strong> ${encontrado.cpf}</p>
      <p><strong>Email:</strong> ${encontrado.email}</p>
      <p><strong>Idade:</strong> ${encontrado.idade} anos</p>
    `;
  } else {
    resultadoDiv.innerHTML = "<p style='color:red;'>❌ CPF não encontrado.</p>";
  }
}
