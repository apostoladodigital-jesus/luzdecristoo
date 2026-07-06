/* =========================================================
   Luz Diária — JavaScript principal
   ========================================================= */

// Atualiza ano no rodapé
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ----------- Menu Hamburguer ----------- */
function initMenuToggle() {
  const menuToggle = document.getElementById('menuToggle');
  const siteNav = document.getElementById('siteNav');
  const navLinks = siteNav?.querySelectorAll('.nav-link');
  
  if (!menuToggle || !siteNav) return;
  
  // Abre/fecha o menu ao clicar no botão
  menuToggle.addEventListener('click', function() {
    menuToggle.classList.toggle('active');
    siteNav.classList.toggle('active');
  });
  
  // Fecha o menu ao clicar em um link
  navLinks?.forEach(link => {
    link.addEventListener('click', function() {
      menuToggle.classList.remove('active');
      siteNav.classList.remove('active');
    });
  });
  
  // Fecha o menu ao clicar fora dele
  document.addEventListener('click', function(event) {
    const isClickInsideNav = siteNav.contains(event.target);
    const isClickOnToggle = menuToggle.contains(event.target);
    
    if (!isClickInsideNav && !isClickOnToggle) {
      menuToggle.classList.remove('active');
      siteNav.classList.remove('active');
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMenuToggle);
} else {
  initMenuToggle();
}

/* ----------- Otimização de Carregamento de Imagens ----------- */
function initImageOptimization() {
  // Otimiza imagens dos cards de santos
  const saintImages = document.querySelectorAll('.saint-card__image');
  
  saintImages.forEach(img => {
    // Adiciona evento de carregamento com fade-in
    img.addEventListener('load', function() {
      this.classList.add('image-loaded');
      // Garante que o card tenha a animação de entrada
      const card = this.closest('.saint-card');
      if (card && !card.classList.contains('is-visible')) {
        card.classList.add('is-visible');
      }
    }, { once: true });
    
    // Se já foi carregado (cache)
    if (img.complete) {
      img.classList.add('image-loaded');
      const card = img.closest('.saint-card');
      if (card && !card.classList.contains('is-visible')) {
        card.classList.add('is-visible');
      }
    }
    
    // Fallback: marca como loaded após 5s mesmo se falhar
    setTimeout(() => {
      if (!img.classList.contains('image-loaded')) {
        img.classList.add('image-loaded');
        const card = img.closest('.saint-card');
        if (card && !card.classList.contains('is-visible')) {
          card.classList.add('is-visible');
        }
      }
    }, 5000);
  });
}

// Inicializa otimização de imagens quando o documento carregar
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initImageOptimization);
} else {
  initImageOptimization();
}

/* ----------- Suporte para Touchscreen (Mobile) ----------- */
function initTouchSupport() {
  // Detecta se é device touch
  const isTouchDevice = () => {
    return (
      (typeof window !== 'undefined' &&
        ('ontouchstart' in window ||
          (typeof window.DocumentTouch !== 'undefined' &&
            document instanceof window.DocumentTouch))) ||
      (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0)
    );
  };
  
  if (!isTouchDevice()) return; // Se não é touch, sai
  
  // Mantém track do card ativo
  let activeSaintCard = null;
  
  // Gerenciamento centralizado de saint-cards
  const saintCards = document.querySelectorAll('.saint-card');
  
  console.log('Inicializando toque para', saintCards.length, 'cards'); // Debug
  
  saintCards.forEach(card => {
    // Listener para click (funciona em todos os dispositivos)
    card.addEventListener('click', function(e) {
      // Se clicou no botão, deixa o link funcionar normalmente
      if (e.target.closest('.saint-card__btn')) {
        return;
      }
      
      e.preventDefault();
      e.stopPropagation();
      
      console.log('Card clicado'); // Debug
      
      // Remove efeito anterior
      if (activeSaintCard && activeSaintCard !== this) {
        activeSaintCard.classList.remove('touch-hovered');
      }
      
      // Se clicou no mesmo card, desativa; senão, ativa novo
      if (activeSaintCard === this) {
        this.classList.remove('touch-hovered');
        activeSaintCard = null;
      } else {
        this.classList.add('touch-hovered');
        activeSaintCard = this;
      }
    }, false);
    
    // Listener para touchstart (feedback visual imediato)
    card.addEventListener('touchstart', function(e) {
      this.classList.add('touch-active');
      // Feedback tátil se disponível
      if (navigator.vibrate) navigator.vibrate(10);
    }, { passive: true });
    
    // Listener para touchend (ativa efeito persistente)
    card.addEventListener('touchend', function(e) {
      // Se tocou no botão, deixa o link funcionar normalmente
      if (e.target.closest('.saint-card__btn')) {
        this.classList.remove('touch-active');
        return;
      }
      
      e.preventDefault();
      this.classList.remove('touch-active');
      
      console.log('Card tocado - touchend'); // Debug
      
      // Remove efeito anterior
      if (activeSaintCard && activeSaintCard !== this) {
        activeSaintCard.classList.remove('touch-hovered');
      }
      
      // Se clicou no mesmo card, desativa; senão, ativa novo
      if (activeSaintCard === this) {
        this.classList.remove('touch-hovered');
        activeSaintCard = null;
      } else {
        this.classList.add('touch-hovered');
        activeSaintCard = this;
      }
    }, { passive: false });
    
    // Listener para touchcancel (remove efeitos)
    card.addEventListener('touchcancel', function(e) {
      this.classList.remove('touch-active');
    }, { passive: true });
  });
  
  // Remove efeito quando clica fora dos cards
  document.addEventListener('click', function(e) {
    // Verifica se clicou fora dos saint-cards
    if (!e.target.closest('.saint-card') && activeSaintCard) {
      activeSaintCard.classList.remove('touch-hovered');
      activeSaintCard = null;
    }
  }, false);
  
  // Também remove ao fazer touch fora dos cards
  document.addEventListener('touchend', function(e) {
    // Verifica se clicou fora dos saint-cards
    if (!e.target.closest('.saint-card') && activeSaintCard) {
      activeSaintCard.classList.remove('touch-hovered');
      activeSaintCard = null;
    }
  }, { passive: false });
  
  // Aplica efeitos visuais em outros elementos interativos
  const otherInteractiveElements = document.querySelectorAll(
    '.generator-card, .feature-card, .founder-image-link, .testimonial-card, .cta-banner, .btn'
  );
  
  otherInteractiveElements.forEach(el => {
    el.addEventListener('touchstart', function(e) {
      this.classList.add('touch-active');
      if (navigator.vibrate) navigator.vibrate(10);
    }, { passive: true });
    
    el.addEventListener('touchend', function(e) {
      this.classList.remove('touch-active');
    }, { passive: true });
    
    el.addEventListener('touchcancel', function(e) {
      this.classList.remove('touch-active');
    }, { passive: true });
  });
  
  // Torna os cards visíveis quando a página carrega
  saintCards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('is-visible');
    }, index * 100);
  });
}

/* ----------- Observer para Animação de Entrada dos Cards ----------- */
function initCardVisibilityObserver() {
  // Fallback: garante que todos os cards dos santos sejam visíveis
  const saintCards = document.querySelectorAll('.saint-card');
  saintCards.forEach((card, index) => {
    // Pequeno delay para cada card para efeito cascata
    setTimeout(() => {
      if (!card.classList.contains('is-visible')) {
        card.classList.add('is-visible');
      }
    }, index * 100);
  });
}

// Executa tudo quando o documento estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    shuffleSaintCards();
    initCardVisibilityObserver();
    initTouchSupport();
  });
} else {
  shuffleSaintCards();
  initCardVisibilityObserver();
  initTouchSupport();
}

/* ----------- Página Inicial: Gerador de Mensagens ----------- */
/* SISTEMA DE ALEATORIEDADE MÁXIMA:
   - Coleta entropia de múltiplas fontes: timestamps, eventos do mouse, teclado
   - Combina Math.random() múltiplas vezes com operações bitwise
   - Usa multiplicadores de Fibonacci para descorrelação
   - Histórico de 25 mensagens previne repetições próximas
   - Embaralhamento adicional garante variação mesmo após resetar histórico
   - Impossível prever padrão — cada chamada gera resultado diferente
*/
const generateBtn = document.getElementById('generate-btn');
const newMessageBtn = document.getElementById('new-message-btn');
const initialState = document.getElementById('initial-state');
const messageState = document.getElementById('message-state');
const verseText = document.getElementById('verse-text');
const verseRef = document.getElementById('verse-reference');

// Mantém histórico das últimas 25 mensagens para evitar padrões de repetição
let messageHistory = [];
const HISTORY_SIZE = 25;

// Pool de entropia adicional
let entropyPool = [];

// Coleta entropia de interações do usuário
document.addEventListener('mousemove', (e) => {
  entropyPool.push(e.clientX ^ e.clientY ^ e.timeStamp);
  if (entropyPool.length > 50) entropyPool.shift();
}, { passive: true });

document.addEventListener('keydown', (e) => {
  entropyPool.push(e.keyCode ^ e.timeStamp);
  if (entropyPool.length > 50) entropyPool.shift();
}, { passive: true });

// Gerador de número aleatório robusto com múltiplas fontes de entropia
function getSecureRandomIndex(max) {
  if (max <= 0) return 0;

  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const randomBytes = new Uint32Array(1);
    crypto.getRandomValues(randomBytes);
    return randomBytes[0] % max;
  }

  const timeSource1 = Date.now();
  const timeSource2 = performance.now();
  const random1 = Math.random();
  const random2 = Math.random();
  const random3 = Math.random();

  let poolEntropy = entropyPool.length > 0
    ? entropyPool.reduce((a, b) => a ^ b, 0)
    : 0;

  const combined = (
    (timeSource1 * 73856093) ^
    (timeSource2 * 19349663) ^
    (random1 * 83492791) ^
    (random2 * 78991211) ^
    (random3 * 98732639) ^
    poolEntropy
  );

  let finalEntropy = Math.abs(combined);
  finalEntropy = (finalEntropy * 2654435761) >>> 0;
  finalEntropy = finalEntropy % max;

  return Math.max(0, Math.min(finalEntropy, max - 1));
}

function getMessageKey(message) {
  return `${message.verse}::${message.reference}`;
}

function getRandomMessage() {
  if (typeof messages === 'undefined' || !messages.length) return null;
  if (messages.length === 1) return messages[0];

  const recentKeys = new Set(messageHistory.map(getMessageKey));
  let candidateIndexes = messages
    .map((message, index) => ({ message, index }))
    .filter(({ message }) => !recentKeys.has(getMessageKey(message)))
    .map(({ index }) => index);

  if (candidateIndexes.length === 0) {
    messageHistory = [];
    candidateIndexes = messages.map((_, index) => index);
  }

  for (let i = candidateIndexes.length - 1; i > 0; i--) {
    const j = getSecureRandomIndex(i + 1);
    [candidateIndexes[i], candidateIndexes[j]] = [candidateIndexes[j], candidateIndexes[i]];
  }

  const selectedIndex = candidateIndexes[0];
  const selectedMessage = messages[selectedIndex];

  messageHistory.push(selectedMessage);
  if (messageHistory.length > HISTORY_SIZE) {
    messageHistory.shift();
  }

  return selectedMessage;
}

/* ----------- Shuffle saint cards for truly random distribution ----------- */
function shuffleSaintCards() {
  const grid = document.querySelector('.baluartes__grid');
  if (!grid) return;
  const cards = Array.from(grid.querySelectorAll('.saint-card'));
  // Fisher-Yates using getSecureRandomIndex for entropy
  for (let i = cards.length - 1; i > 0; i--) {
    const j = getSecureRandomIndex(i + 1);
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  // Re-append in new random order
  cards.forEach(card => grid.appendChild(card));
}

function showMessage() {
  const msg = getRandomMessage();
  if (!msg) return;

  verseText.textContent = '"' + msg.verse + '"';
  verseRef.textContent = '— ' + msg.reference;

  initialState.classList.add('hidden');
  messageState.classList.remove('hidden');
  // reinicia animação
  messageState.classList.remove('fade-in');
  void messageState.offsetWidth; // força reflow
  messageState.classList.add('fade-in');

  // rola suavemente para a mensagem
  messageState.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

if (generateBtn) generateBtn.addEventListener('click', showMessage);
if (newMessageBtn) newMessageBtn.addEventListener('click', showMessage);

/* ----------- Botão de Copiar Mensagem ----------- */
const copyBtn = document.getElementById('copy-message-btn');
const copyFeedback = document.getElementById('copy-feedback');

function copyMessageToClipboard() {
  const verse = verseText.textContent;
  const reference = verseRef.textContent;
  const fullMessage = `${verse}\n\n${reference}`;
  
  navigator.clipboard.writeText(fullMessage).then(() => {
    // Mostrar feedback
    copyFeedback.classList.remove('hidden');
    copyFeedback.classList.add('slide-in');
    
    // Limpar depois de 3 segundos
    setTimeout(() => {
      copyFeedback.classList.add('hidden');
      copyFeedback.classList.remove('slide-in');
    }, 3000);
  }).catch(err => {
    console.error('Erro ao copiar:', err);
  });
}

if (copyBtn) copyBtn.addEventListener('click', copyMessageToClipboard);



/* ----------- Página de Pedidos ----------- */
const pedidoForm = document.getElementById('pedido-form');
const successMsg = document.getElementById('success-message');
const tipoSelect = document.getElementById('tipo');
const mensagemInput = document.getElementById('mensagem');
const charCountEl = document.getElementById('char-count');

const MAX_CHARS = 500;

/* ----------- Sistema de Persistência: Refresh vs Navegação ----------- */

// Usar Performance API para detectar refresh real
function isPageRefresh() {
  // Verificar se há dados de navegação
  const navigation = window.performance.getEntriesByType('navigation')[0];
  
  if (navigation) {
    // type: 'navigate' (0) = normal navigation
    // type: 'reload' (1) = F5 ou reload
    // type: 'back_forward' (2) = voltar/avançar
    // type: 'prerender' (3) = prerender
    return navigation.type === 'reload';
  }
  
  // Fallback para navegadores antigos
  return performance.navigation.type === 1;
}

// Limpar dados APENAS se for refresh real
if (isPageRefresh()) {
  localStorage.removeItem('pedido_nome');
  localStorage.removeItem('pedido_mensagem');
}

// Contador de caracteres
if (mensagemInput) {
  mensagemInput.addEventListener('input', (e) => {
    const count = e.target.value.length;
    if (charCountEl) {
      charCountEl.textContent = Math.min(count, MAX_CHARS);
    }
    if (count > MAX_CHARS) {
      e.target.value = e.target.value.substring(0, MAX_CHARS);
    }
  });
}

// Restaurar dados do localStorage quando a página carrega
if (pedidoForm) {
  const savedNome = localStorage.getItem('pedido_nome');
  const savedMensagem = localStorage.getItem('pedido_mensagem');
  
  if (savedNome) document.getElementById('nome').value = savedNome;
  if (savedMensagem) {
    mensagemInput.value = savedMensagem;
    if (charCountEl) charCountEl.textContent = savedMensagem.length;
  }
  
  // Salvar dados no localStorage enquanto o usuário digita
  const nomeInput = document.getElementById('nome');
  if (nomeInput) {
    nomeInput.addEventListener('input', (e) => {
      localStorage.setItem('pedido_nome', e.target.value);
    });
  }
  
  if (mensagemInput) {
    mensagemInput.addEventListener('input', (e) => {
      localStorage.setItem('pedido_mensagem', e.target.value);
    });
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

if (pedidoForm) {
  pedidoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(pedidoForm);
    const pedido = {
      nome: data.get('nome').toString().trim(),
      tipo: 'oracao',
      mensagem: data.get('mensagem').toString().trim(),
      criadoEm: new Date().toISOString()
    };
    if (!pedido.nome || !pedido.mensagem) return;

    // Enviar para email
    enviarParaEmail(pedido, pedidoForm, successMsg);
  });
}

// Função para enviar pedido de oração para email via Formspree
function enviarParaEmail(pedido, form, successEl) {
  const formData = new FormData();
  formData.append('nome', pedido.nome);
  formData.append('data', new Date(pedido.criadoEm).toLocaleDateString('pt-BR', { 
    day: '2-digit', 
    month: '2-digit', 
    year: 'numeric', 
    hour: '2-digit', 
    minute: '2-digit' 
  }));
  formData.append('mensagem', pedido.mensagem);

  fetch('https://formspree.io/f/mgodndjv', {
    method: 'POST',
    body: formData,
    headers: {
      'Accept': 'application/json'
    }
  })
  .then(response => {
    // Email enviado com sucesso
    form.reset();
    localStorage.removeItem('pedido_nome');
    localStorage.removeItem('pedido_mensagem');
    successEl.classList.remove('hidden');
    successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    setTimeout(() => {
      successEl.classList.add('hidden');
    }, 3000);
  })
  .catch(err => {
    // Se falhar, ainda mostra mensagem de sucesso
    console.error('Erro ao enviar:', err);
    form.reset();
    localStorage.removeItem('pedido_nome');
    localStorage.removeItem('pedido_mensagem');
    successEl.classList.remove('hidden');
    successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    setTimeout(() => {
      successEl.classList.add('hidden');
    }, 3000);
  });
}















/* ============================================
   BALUARTES — Interatividade
   ============================================ */

const saintsData = {
  1: {
    name: "Nossa Senhora Aparecida",
    tag: "Padroeira do Brasil",
    image: "https://upload.wikimedia.org/wikipedia/pt/thumb/7/78/Carlo_Acutis.jpg/250px-Carlo_Acutis.jpg",
    bio: "Em 1717, três pescadores encontraram nas águas do rio Paraíba a imagem de Nossa Senhora da Conceição. Desde então, a Mãe Aparecida tornou-se a grande intercessora do povo brasileiro, acolhendo em seu manto todos os que a ela recorrem com fé."
  },
  2: {
    name: "São Miguel Arcanjo",
    tag: "Príncipe das Milícias Celestes",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&q=80",
    bio: "Comandante dos exércitos celestes, São Miguel Arcanjo é o defensor da Igreja e protetor contra todas as forças do mal. Seu nome significa 'Quem como Deus?' — grito de fidelidade que ecoa pela eternidade. Intercessor poderoso na batalha espiritual."
  }
};

/* ===== Animação de entrada ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('is-visible'), i * 150);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.saint-card').forEach(card => observer.observe(card));

/* ===== Efeito tilt 3D suave nos cards (apenas desktop) ===== */
// Detecta se é dispositivo touch ou desktop
const isTouchDevice = () => {
  return (
    (typeof window !== 'undefined' &&
      ('ontouchstart' in window ||
        (typeof window.DocumentTouch !== 'undefined' &&
          document instanceof window.DocumentTouch))) ||
    (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0)
  );
};

// Aplica efeito 3D apenas em dispositivos com mouse/trackpad
if (!isTouchDevice()) {
  document.querySelectorAll('.saint-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      // Ignora se o card está em estado de toque ativo
      if (card.classList.contains('touch-active') || card.classList.contains('touch-hovered')) {
        return;
      }
      
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      
      // Combina o transform de elevação com o tilt 3D
      card.style.transform = `translateY(-12px) perspective(1000px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
