// script.js
// Pequenos trechos JS para elementos que pedem comportamento mínimo.
// Não é necessário para a atividade, mas ajuda na usabilidade.

// Define o ano no rodapé automaticamente
document.addEventListener('DOMContentLoaded', function(){
  var y = new Date().getFullYear();
  document.getElementById('year')?.append(y);
  document.getElementById('year-2')?.append(y);
  document.getElementById('year-3')?.append(y);
  document.getElementById('year-4')?.append(y);
});
