const produtos = [
  {
    id: 1,
    nome: 'Maracujá',
    categoria: 'tortas',
    preco: 95,
    descricao: '',
    imagem: 'img/WhatsApp Image 2025-11-28 at 14.32.40.jpeg'
  },
  {
    id: 2,
    nome: 'Pistache Dubai',
    categoria: 'tortas',
    preco: 88,
    descricao: '',
    imagem: 'img/WhatsApp Image 2025-11-28 at 14.32.15.jpeg'
  },
  {
    id: 6,
    nome: 'Red Velvet',
    categoria: 'tortas',
    preco: 92,
    descricao: '',
    imagem: 'img/WhatsApp Image 2025-11-28 at 14.32.42.jpeg'
  },
  {
    id: 7,
    nome: 'Ninho com nutella',
    categoria: 'tortas',
    preco: 98,
    descricao: '',
    imagem: 'img/WhatsApp Image 2025-11-27 at 01.09.26.jpeg'
  },
  {
    id: 8,
    nome: 'Triplo Chocolate',
    categoria: 'tortas',
    preco: 105,
    descricao: '',
    imagem: 'img/WhatsApp Image 2025-11-29 at 11.03.40.jpeg'
  },
  {
    id: 9,
    nome: 'Ferrero Rocher',
    categoria: 'tortas',
    preco: 110,
    descricao: '',
    imagem: 'img/WhatsApp Image 2025-11-28 at 14.32.14.jpeg'
  },
  {
    id: 13,
    nome: 'banoffe',
    categoria: 'tortas',
    preco: 520,
    descricao: '',
    imagem: 'img/WhatsApp Image 2025-12-08 at 18.58.43.jpeg'
  },
  {
    id: 14,
    nome: 'Choco oreo',
    categoria: 'tortas',
    preco: 112,
    descricao: '',
    imagem: 'img/WhatsApp Image 2025-11-28 at 14.00.12.jpeg'
  },
  {
    id: 15,
    nome: 'Pink',
    categoria: 'tortas',
    preco: 112,
    descricao: '',
    imagem: 'img/WhatsApp Image 2025-11-28 at 14.00.13.jpeg'
  },
];

const chips = document.querySelectorAll('.chip');
const cardsContainer = document.getElementById('cards');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.modal .close');

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    render(chip.dataset.cat);
  });
});

if (closeBtn) closeBtn.addEventListener('click', closeModal);
if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

render('tortas');

function render(categoria) {
  if (!cardsContainer) return;
  cardsContainer.innerHTML = '';
  const filtrados = produtos.filter((p) => p.categoria === categoria);

  filtrados.forEach((produto) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="img-shell">
        <span class="pill">${capitalize(produto.categoria)}</span>
        <img src="${produto.imagem}" alt="${produto.nome}" loading="lazy">
      </div>
      <h3>${produto.nome}</h3>
      <p>${produto.descricao}</p>
    `;
    card.addEventListener('click', () => abrirModal(produto));
    cardsContainer.appendChild(card);
  });
}

function abrirModal(produto) {
  if (!modal || !modalBody) return;
  modalBody.innerHTML = `
    <div class="img-shell" style="height:240px; margin-bottom: 1rem;">
      <img src="${produto.imagem}" alt="${produto.nome}" loading="lazy">
    </div>
    <h3>${produto.nome}</h3>
    <p>${produto.descricao}</p>
    <a class="cta" style="width:100%; text-align:center; margin-top: 0.8rem;" href="https://wa.me/message/CJKMG2EV26JKJ1?text=${encodeURIComponent(`Olá! Quero encomendar: ${produto.nome}`)}" target="_blank">Pedir pelo WhatsApp</a>
  `;
  modal.style.display = 'flex';
}

function closeModal() {
  if (modal) modal.style.display = 'none';
}

function capitalize(str = '') {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatPrice(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
