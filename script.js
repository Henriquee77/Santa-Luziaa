/* ============================================================
   QUERMESSE JULINA SANTA LUZIA — JAVASCRIPT UNIFICADO
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* ----------------------------------------------------------
     ANO ATUAL NO RODAPÉ
  ---------------------------------------------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ----------------------------------------------------------
     HEADER: sombra ao rolar
  ---------------------------------------------------------- */
  const header = document.getElementById("header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 40);
    });
  }

  /* ----------------------------------------------------------
     MENU RESPONSIVO
  ---------------------------------------------------------- */
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuToggle.classList.toggle("active", open);
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ----------------------------------------------------------
     CONTADOR REGRESSIVO
  ---------------------------------------------------------- */
  const targetDate = new Date("2026-07-11T18:00:00").getTime();
  const elDays    = document.getElementById("days");
  const elHours   = document.getElementById("hours");
  const elMinutes = document.getElementById("minutes");
  const elSeconds = document.getElementById("seconds");
  const elDate    = document.getElementById("countdownDate");

  if (elDays && elHours && elMinutes && elSeconds && elDate) {
    elDate.textContent =
      "📅 " +
      new Date(targetDate).toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
      }) +
      " às 18h";

    const pad = (n) => String(n).padStart(2, "0");

    function updateCountdown() {
      const diff = targetDate - Date.now();
      if (diff <= 0) {
        elDays.textContent =
          elHours.textContent =
          elMinutes.textContent =
          elSeconds.textContent = "00";
        elDate.textContent = "🎉 A festa começou! Venha celebrar com a gente!";
        clearInterval(timer);
        return;
      }
      elDays.textContent    = pad(Math.floor(diff / 86400000));
      elHours.textContent   = pad(Math.floor((diff % 86400000) / 3600000));
      elMinutes.textContent = pad(Math.floor((diff % 3600000) / 60000));
      elSeconds.textContent = pad(Math.floor((diff % 60000) / 1000));
    }
    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
  }

  /* ----------------------------------------------------------
     PAINEL DE ACESSIBILIDADE (Sistema único)
     Tema, contraste e espaçamento aplicados via CLASSE na <html>,
     batendo exatamente com as regras do style.css:
       html.tema-escuro / html.alto-contraste / html.espaco-amplo
  ---------------------------------------------------------- */
  const PREFS_KEY = "a11y-prefs";

  function carregarPrefs() {
    try {
      return JSON.parse(localStorage.getItem(PREFS_KEY)) || {};
    } catch {
      return {};
    }
  }

  function salvarPrefs(p) {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(p)); } catch { /* silent */ }
  }

  function aplicarTema(tema) {
    document.documentElement.classList.toggle("tema-escuro", tema === "escuro");
  }

  function aplicarContraste(ativo) {
    document.documentElement.classList.toggle("alto-contraste", ativo);
  }

  function aplicarFonte(escala) {
    document.documentElement.style.fontSize = (escala * 100) + "%";
  }

  function aplicarEspaco(ativo) {
    document.documentElement.classList.toggle("espaco-amplo", ativo);
  }

  const prefs = carregarPrefs();

  // Aplica preferências salvas imediatamente
  if (prefs.tema)      aplicarTema(prefs.tema);
  if (prefs.contraste) aplicarContraste(true);
  if (prefs.fonte)     aplicarFonte(prefs.fonte);
  if (prefs.espaco)    aplicarEspaco(true);

  const painelHTML = `
<div class="painel-a11y" role="region" aria-label="Opções de acessibilidade">
  <button class="a11y-toggle-btn" id="a11yToggleBtn" aria-expanded="false" aria-controls="a11yPainel" title="Acessibilidade">
    <span aria-hidden="true">♿</span>
  </button>
  <div class="a11y-painel" id="a11yPainel" role="dialog" aria-modal="true" aria-label="Painel de acessibilidade">
    <p class="a11y-titulo"><span aria-hidden="true">⚙</span> Acessibilidade</p>

    <div class="a11y-secao">
      <span class="a11y-label" id="label-tema">Tema da interface</span>
      <div class="a11y-modo" role="group" aria-labelledby="label-tema">
        <button class="a11y-modo-btn" id="btnClaro" aria-pressed="false">☀ Claro</button>
        <button class="a11y-modo-btn" id="btnEscuro" aria-pressed="false">☽ Escuro</button>
      </div>
    </div>

    <div class="a11y-secao">
      <span class="a11y-label">Contraste</span>
      <div class="a11y-switch-row">
        <span class="a11y-switch-label">Alto contraste</span>
        <label class="a11y-switch" aria-label="Ativar alto contraste">
          <input type="checkbox" id="chkContraste">
          <span class="a11y-switch-track" aria-hidden="true"></span>
        </label>
      </div>
    </div>

    <div class="a11y-secao">
      <span class="a11y-label">Tamanho do texto</span>
      <div class="a11y-fonte-ctrl">
        <button class="a11y-fonte-btn" id="btnFonteMenos" aria-label="Diminuir fonte">A−</button>
        <span class="a11y-fonte-valor" id="fonteValor" aria-live="polite">100%</span>
        <button class="a11y-fonte-btn" id="btnFonteMais" aria-label="Aumentar fonte">A+</button>
      </div>
    </div>

    <div class="a11y-secao">
      <div class="a11y-switch-row">
        <span class="a11y-switch-label">Espaçamento amplo</span>
        <label class="a11y-switch" aria-label="Ativar espaçamento amplo">
          <input type="checkbox" id="chkEspaco">
          <span class="a11y-switch-track" aria-hidden="true"></span>
        </label>
      </div>
    </div>

    <div class="a11y-secao">
      <button class="a11y-reset" id="btnResetar">↺ Redefinir padrão</button>
    </div>
  </div>
</div>`;

  const wrapper = document.createElement("div");
  wrapper.innerHTML = painelHTML;
  document.body.appendChild(wrapper.firstElementChild);

  const a11yToggleBtn = document.getElementById("a11yToggleBtn");
  const a11yPainel    = document.getElementById("a11yPainel");
  const btnClaro      = document.getElementById("btnClaro");
  const btnEscuro     = document.getElementById("btnEscuro");
  const chkContraste  = document.getElementById("chkContraste");
  const btnFonteMenos = document.getElementById("btnFonteMenos");
  const btnFonteMais  = document.getElementById("btnFonteMais");
  const fonteValor    = document.getElementById("fonteValor");
  const chkEspaco     = document.getElementById("chkEspaco");
  const btnResetar    = document.getElementById("btnResetar");

  let fonteAtual = prefs.fonte || 1.0;
  const FONTE_MIN   = 0.85;
  const FONTE_MAX   = 1.4;
  const FONTE_PASSO = 0.1;

  function sincronizarUI() {
    const tema = prefs.tema || "claro";
    btnClaro.setAttribute("aria-pressed", tema === "claro");
    btnClaro.classList.toggle("ativo", tema === "claro");
    btnEscuro.setAttribute("aria-pressed", tema === "escuro");
    btnEscuro.classList.toggle("ativo", tema === "escuro");
    chkContraste.checked = !!prefs.contraste;
    chkEspaco.checked    = !!prefs.espaco;
    fonteAtual = prefs.fonte || 1.0;
    fonteValor.textContent = Math.round(fonteAtual * 100) + "%";
  }
  sincronizarUI();

  a11yToggleBtn.addEventListener("click", () => {
    const aberto = a11yPainel.classList.toggle("aberto");
    a11yToggleBtn.setAttribute("aria-expanded", String(aberto));
    if (aberto) setTimeout(() => btnClaro.focus(), 50);
  });

  document.addEventListener("click", (e) => {
    if (
      a11yPainel.classList.contains("aberto") &&
      !a11yPainel.contains(e.target) &&
      !a11yToggleBtn.contains(e.target)
    ) {
      a11yPainel.classList.remove("aberto");
      a11yToggleBtn.setAttribute("aria-expanded", "false");
    }
  });

  function definirTema(tema) {
    prefs.tema = tema;
    salvarPrefs(prefs);
    aplicarTema(tema);
    btnClaro.setAttribute("aria-pressed", tema === "claro");
    btnClaro.classList.toggle("ativo", tema === "claro");
    btnEscuro.setAttribute("aria-pressed", tema === "escuro");
    btnEscuro.classList.toggle("ativo", tema === "escuro");
  }

  btnClaro.addEventListener("click",  () => definirTema("claro"));
  btnEscuro.addEventListener("click", () => definirTema("escuro"));

  chkContraste.addEventListener("change", () => {
    prefs.contraste = chkContraste.checked;
    salvarPrefs(prefs);
    aplicarContraste(chkContraste.checked);
  });

  function atualizarFonte(novo) {
    fonteAtual = Math.round(Math.min(FONTE_MAX, Math.max(FONTE_MIN, novo)) * 10) / 10;
    prefs.fonte = fonteAtual;
    salvarPrefs(prefs);
    aplicarFonte(fonteAtual);
    fonteValor.textContent = Math.round(fonteAtual * 100) + "%";
  }

  btnFonteMenos.addEventListener("click", () => atualizarFonte(fonteAtual - FONTE_PASSO));
  btnFonteMais.addEventListener("click",  () => atualizarFonte(fonteAtual + FONTE_PASSO));

  chkEspaco.addEventListener("change", () => {
    prefs.espaco = chkEspaco.checked;
    salvarPrefs(prefs);
    aplicarEspaco(chkEspaco.checked);
  });

  btnResetar.addEventListener("click", () => {
    prefs.tema      = "claro";
    prefs.contraste = false;
    prefs.fonte     = 1.0;
    prefs.espaco    = false;
    salvarPrefs(prefs);
    aplicarTema("claro");
    aplicarContraste(false);
    aplicarFonte(1.0);
    aplicarEspaco(false);
    sincronizarUI();
  });

  // Detecta preferência do sistema (só se o usuário nunca configurou)
  if (!localStorage.getItem(PREFS_KEY)) {
    const prefEscuro = window.matchMedia("(prefers-color-scheme: dark)");
    if (prefEscuro.matches) definirTema("escuro");
    prefEscuro.addEventListener("change", (e) => {
      if (!localStorage.getItem(PREFS_KEY)) definirTema(e.matches ? "escuro" : "claro");
    });
  }

  /* ----------------------------------------------------------
     CARROSSEL DA GALERIA
     Corrigido para usar os nomes REAIS do HTML/CSS:
       .carousel-track, .carousel-slide, #galPrev, #galNext,
       #galDots, #galCounter
  ---------------------------------------------------------- */
  const galTrack   = document.getElementById("galTrack");
  const galSlides  = galTrack ? galTrack.querySelectorAll(".carousel-slide") : [];
  const galDotsBox = document.getElementById("galDots");
  const galCounter = document.getElementById("galCounter");
  const galPrevBtn = document.getElementById("galPrev");
  const galNextBtn = document.getElementById("galNext");

  if (galTrack && galSlides.length && galDotsBox && galCounter) {
    const totalSlides = galSlides.length;
    let atual = 0;

    // Cria os dots dinamicamente
    galSlides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.classList.add("carousel-dot");
      dot.setAttribute("aria-label", `Ir para foto ${i + 1}`);
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", () => irPara(i));
      galDotsBox.appendChild(dot);
    });

    const galDots = galDotsBox.querySelectorAll(".carousel-dot");

    function irPara(indice) {
      atual = ((indice % totalSlides) + totalSlides) % totalSlides;
      galTrack.style.transform = `translateX(-${atual * 100}%)`;

      galDots.forEach((d, i) => d.classList.toggle("active", i === atual));
      galCounter.textContent = `${atual + 1} / ${totalSlides}`;
    }

    function avancar() { irPara(atual + 1); }
    function voltar()  { irPara(atual - 1); }

    galNextBtn?.addEventListener("click", avancar);
    galPrevBtn?.addEventListener("click", voltar);

    // Inicializa o contador
    irPara(0);

    // Swipe em telas touch
    let touchStartX = 0;
    galTrack.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    galTrack.addEventListener("touchend", (e) => {
      const delta = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(delta) > 40) delta > 0 ? avancar() : voltar();
    }, { passive: true });
  }

  /* ----------------------------------------------------------
     CARDÁPIO — dados dos produtos
  ---------------------------------------------------------- */
   const produtos = [
    { id: "pamonha",       nome: "Pamonha",        imagem: "https://tudodelicious.com/wp-content/uploads/2025/06/Pamonha-1024x1024.png",        preco: 8,  desc: "Tradicional pamonha de milho verde, doce ou salgada." },
    { id: "canjica",       nome: "Canjica",         imagem: "https://blog.docemalu.com.br/wp-content/uploads/2025/05/Canjica-1.jpg",         preco: 7,  desc: "Cremosa canjica com leite de coco e canela." },
    { id: "pe-de-moleque", nome: "Pé de Moleque",   imagem: "https://blog.casteloalimentos.com.br/wp-content/uploads/2023/05/PE-DE-MOLEQUE-ESPECIAL-54-1024x683.jpg",   preco: 5,  desc: "Doce crocante de amendoim com rapadura." },
    { id: "bolo-milho",    nome: "Bolo de Milho",   imagem: "https://blog.colombo.com.br/wp-content/uploads/2015/06/bolo-de-milho.jpg",      preco: 6,  desc: "Fatia de bolo de milho fofinho e dourado." },
    { id: "quentao",       nome: "Quentão",          imagem: "http://mexidodeideias.com.br/wp-content/uploads//2015/06/quentao_vinho.png",         preco: 9,  desc: "Bebida quente de gengibre e especiarias." },
    { id: "cachorro-quente", nome: "Cachorro-Quente", imagem: "https://s2-receitas.glbimg.com/01v-eQY-6beWQ21VtiXxBpnkZxE=/0x0:1024x683/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_1f540e0b94d8437dbbc39d567a1dee68/internal_photos/bs/2023/F/l/LhRH4rROi1SPEAJYo9NA/cachorro-quente-completo-veja-incrementos-que-voce-so-encontra-no-brasil.jpg", preco: 10, desc: "Caprichado, com molho e batata palha." },
    { id: "paçoca",        nome: "Paçoca",           imagem: "https://www.delicioso.com.br/wp-content/uploads/migration/pacoca-festa-junina-112020-1400x800.jpg",          preco: 4,  desc: "Paçoca de amendoim caseira e sequinha." },
    { id: "milho-cozido",  nome: "Milho Cozido",    imagem: "https://static.itdg.com.br/images/auto-auto/657c90ab662cb0a895cdd6a37fa9e94c/milho-cozido-margarina-300x200.jpg",    preco: 6,  desc: "Espiga de milho cozida na manteiga." },
    { id: "maca-do-amor",  nome: "Maçã do Amor",    imagem: "https://www.delicioso.com.br/wp-content/uploads/migration/maca-do-amor-0622-1400x800.jpg",    preco: 7,  desc: "Maçã coberta com calda vermelha brilhante." },
  ];

  const tempQty = {};
  produtos.forEach((p) => (tempQty[p.id] = 1));

  const cardapioGrid = document.getElementById("cardapioGrid");
  const formatBRL = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  if (cardapioGrid) {
    produtos.forEach((p) => {
      const card = document.createElement("article");
      card.className = "produto";
      card.innerHTML = `
        <div class="produto-imagem">
          <img src="${p.imagem}" alt="${p.nome}" class="produto-img" loading="lazy" onerror="this.src='cardapio.png'">
        </div>
        <div class="produto-body">
          <h3>${p.nome}</h3>
          <p>${p.desc}</p>
          <div class="produto-preco">${formatBRL(p.preco)}</div>
          <div class="qty-control">
            <button class="qty-btn" data-action="minus" data-id="${p.id}" aria-label="Diminuir quantidade">−</button>
            <span class="qty-value" id="qty-${p.id}">1</span>
            <button class="qty-btn" data-action="plus"  data-id="${p.id}" aria-label="Aumentar quantidade">+</button>
          </div>
          <button class="add-btn" data-id="${p.id}">Adicionar ao Carrinho</button>
        </div>`;
      cardapioGrid.appendChild(card);
    });

    cardapioGrid.addEventListener("click", (e) => {
      const qtyBtn = e.target.closest(".qty-btn");
      if (qtyBtn) {
        const id = qtyBtn.dataset.id;
        if (qtyBtn.dataset.action === "plus") tempQty[id]++;
        else if (tempQty[id] > 1) tempQty[id]--;
        document.getElementById(`qty-${id}`).textContent = tempQty[id];
        return;
      }
      const addBtn = e.target.closest(".add-btn");
      if (addBtn) {
        const id = addBtn.dataset.id;
        addToCart(id, tempQty[id]);
        tempQty[id] = 1;
        document.getElementById(`qty-${id}`).textContent = 1;
      }
    });
  }

  /* ----------------------------------------------------------
     CARRINHO DE COMPRAS
  ---------------------------------------------------------- */
  let cart = {};

  const cartToggle   = document.getElementById("cartToggle");
  const cartClose    = document.getElementById("cartClose");
  const cartPanel    = document.getElementById("cartPanel");
  const cartOverlay  = document.getElementById("cartOverlay");
  const cartItems    = document.getElementById("cartItems");
  const cartTotal    = document.getElementById("cartTotal");
  const cartBadge    = document.getElementById("cartBadge");
  const clearCartBtn = document.getElementById("clearCart");
  const checkoutBtn  = document.getElementById("checkout");

  function openCart()  { cartPanel?.classList.add("open");    cartOverlay?.classList.add("open");    }
  function closeCart() { cartPanel?.classList.remove("open"); cartOverlay?.classList.remove("open"); }

  cartToggle?.addEventListener("click", openCart);
  cartClose?.addEventListener("click",  closeCart);
  cartOverlay?.addEventListener("click", closeCart);

  function addToCart(id, qty) {
    cart[id] = (cart[id] || 0) + qty;
    renderCart();
    const prod = produtos.find((p) => p.id === id);
    showToast(`${qty}x ${prod.nome} adicionado! 🎉`);
  }

  function renderCart() {
    if (!cartItems || !cartBadge || !cartTotal) return;
    const ids = Object.keys(cart).filter((id) => cart[id] > 0);

    if (ids.length === 0) {
      cartItems.innerHTML = '<p class="cart-empty">Seu carrinho está vazio. Adicione delícias do cardápio! 🌽</p>';
      cartBadge.textContent = 0;
      cartTotal.textContent = formatBRL(0);
    } else {
      cartItems.innerHTML = "";
      ids.forEach((id) => {
        const p   = produtos.find((x) => x.id === id);
        const qty = cart[id];
        const row = document.createElement("div");
        row.className = "cart-row";
        row.innerHTML = `
          <img src="${p.imagem}" alt="${p.nome}" class="cart-img" loading="lazy" onerror="this.src='cardapio.png'">
          <div class="info">
            <h4>${p.nome}</h4>
            <small>${formatBRL(p.preco)} • Subtotal: ${formatBRL(p.preco * qty)}</small>
          </div>
          <div class="row-qty">
            <button data-action="minus" data-id="${id}" aria-label="Diminuir">−</button>
            <span>${qty}</span>
            <button data-action="plus"  data-id="${id}" aria-label="Aumentar">+</button>
          </div>`;
        cartItems.appendChild(row);
      });

      let total = 0;
      let count = 0;
      ids.forEach((id) => {
        const p = produtos.find((x) => x.id === id);
        total += p.preco * cart[id];
        count += cart[id];
      });
      cartTotal.textContent = formatBRL(total);
      cartBadge.textContent = count;
    }
  }

  cartItems?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const id = btn.dataset.id;
    if (btn.dataset.action === "plus") {
      cart[id] = (cart[id] || 0) + 1;
    } else if (btn.dataset.action === "minus") {
      cart[id] = Math.max(0, (cart[id] || 0) - 1);
      if (cart[id] === 0) delete cart[id];
    }
    renderCart();
  });

  clearCartBtn?.addEventListener("click", () => {
    cart = {};
    renderCart();
  });

  checkoutBtn?.addEventListener("click", () => {
    const ids = Object.keys(cart).filter((id) => cart[id] > 0);
    if (ids.length === 0) {
      showToast("Seu carrinho está vazio!");
      return;
    }
    showToast("Pedido enviado! Em breve entraremos em contato. 🎉");
    cart = {};
    renderCart();
    closeCart();
  });

  renderCart();

  /* ----------------------------------------------------------
     TOAST
  ---------------------------------------------------------- */
  let toastEl = document.querySelector(".toast");
  if (!toastEl) {
    toastEl = document.createElement("div");
    toastEl.className = "toast";
    document.body.appendChild(toastEl);
  }
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
  }

  /* ----------------------------------------------------------
     ANIMAÇÕES DE SCROLL (.reveal)
  ---------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach((el) => observer.observe(el));
  }

});