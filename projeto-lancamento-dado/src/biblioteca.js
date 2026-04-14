function lancarDado() {
  const numero = Math.floor(Math.random() * 6) + 1; // de 1 a 6
  const resultadoDiv = document.getElementById("resultado");
  resultadoDiv.innerHTML = `<img src="imagens/dado${numero}.png" alt="Dado ${numero}">`;
}
