document.getElementById('search-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Impede o envio padrão do formulário

    const termo = document.getElementById('search-input').value.trim();

    if (termo === "") {
        alert("Por favor, digite um termo para buscar.");
        return;
    }

    // Codifica o termo para URL (ex: espaços viram %20)
    const termoCodificado = encodeURIComponent(termo);

    // Monta a URL de redirecionamento
    const url = `https://decisoes.tce.go.gov.br/?q=${termoCodificado}`;

    // Redireciona o usuário
    window.location.href = url;
});document.getElementById('search-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const q = document.getElementById('search-input').value.trim();
  const year = document.getElementById('filter-year').value.trim();
  const rapporteur = document.getElementById('filter-rapporteur').value.trim();
  const type = document.getElementById('filter-type').value;

  if (!q && !year && !rapporteur && !type) {
    alert('Por favor, preencha um termo de busca ou ao menos um filtro.');
    return;
  }

  // Monta a parte principal da consulta combinando termos e filtros como palavras-chave
  // Aqui fazemos a escolha razoável de enviar tudo no parâmetro q para garantir compatibilidade
  // com a busca pública do TCE-GO.
  let parts = [];
  if (q) parts.push(q);
  if (year) parts.push(year);
  if (rapporteur) parts.push(rapporteur);
  if (type) parts.push(type);

  const combined = encodeURIComponent(parts.join(' '));

  // URL base do portal de decisões do TCE-GO
  const base = 'https://decisoes.tce.go.gov.br/';

  // Monta a URL final usando o parâmetro q, que é aceito pela consulta pública
  const finalUrl = `${base}?q=${combined}`;

  // Redireciona para o portal oficial com os filtros aplicados na string de busca
  window.location.href = finalUrl;
});// Lista inicial de relatores (pode ser carregada do servidor)
const relatores = ['Relator A','Relator B','Relator C','Relator D','Relator E'];

// Autocomplete
const rapporteurInput = document.getElementById('filter-rapporteur');
const rapporteurList = document.getElementById('rapporteur-list');

rapporteurInput.addEventListener('input', () => {
  const v = rapporteurInput.value.toLowerCase();
  rapporteurList.innerHTML = '';
  if (!v) return;
  const matches = relatores.filter(r => r.toLowerCase().includes(v)).slice(0,10);
  matches.forEach(m => {
    const li = document.createElement('li');
    li.textContent = m;
    li.addEventListener('click', () => {
      rapporteurInput.value = m;
      rapporteurList.innerHTML = '';
    });
    rapporteurList.appendChild(li);
  });
});

// Últimas buscas (localStorage)
const STORAGE_KEY = 'buscador_tce_go_history';
function saveSearch(term) {
  if (!term) return;
  let arr = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  arr = arr.filter(x => x !== term);
  arr.unshift(term);
  if (arr.length > 10) arr.pop();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}
function showHistory() {
  const arr = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  // implemente exibição no UI conforme desejado
}

// Ao submeter o formulário, salve a busca e redirecione (reaproveite lógica existente)
document.getElementById('search-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const q = document.getElementById('search-input').value.trim();
  const year = document.getElementById('filter-year').value.trim();
  const rapporteur = document.getElementById('filter-rapporteur').value.trim();
  const type = document.getElementById('filter-type').value;
  if (!q && !year && !rapporteur && !type) { alert('Por favor, preencha um termo de busca ou ao menos um filtro.'); return; }
  let parts = [];
  if (q) parts.push(q);
  if (year) parts.push(year);
  if (rapporteur) parts.push(rapporteur);
  if (type) parts.push(type);
  const combined = encodeURIComponent(parts.join(' '));
  saveSearch(parts.join(' '));
  const finalUrl = `https://decisoes.tce.go.gov.br/?q=${combined}`;
  window.location.href = finalUrl;
});