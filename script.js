// Array para armazenar os nomes
let nomes = [];

// Coleta de dados com while (true)
while (true) {
  let entrada = prompt("Digite um nome (ou digite 'sair' para encerrar):");

  if (entrada === null) {
    // Caso o usuário feche o prompt
    break;
  }

  if (entrada.toLowerCase() === "sair") {
    // Se digitar "sair", encerra o loop
    break;
  }

  nomes.push(entrada); // adiciona o nome ao array
}

// Processamento com for -> mostrando índices
console.log("📋 Lista de nomes com índices:");
for (let i = 0; i < nomes.length; i++) {
  console.log(`${i + 1}: ${nomes[i]}`);
}

// Exibição com for...of -> mensagens personalizadas
console.log("🙌 Mensagens personalizadas:");
for (let nome of nomes) {
  console.log(`Bem-vindo(a), ${nome}!`);
}
