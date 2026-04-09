// app.js — Quotum Quote Generator

(() => {
  /* ─── State ─────────────────────────────────────────────────── */
  let currentCategory = "all";
  let currentIndex = 0;
  let quoteHistory = [];
  let quoteCounter = 1;

  /* ─── DOM refs ──────────────────────────────────────────────── */
  const quoteText    = document.getElementById("quote-text");
  const quoteAuthor  = document.getElementById("quote-author");
  const quoteCategory= document.getElementById("quote-category");
  const quoteCard    = document.getElementById("quote-card");
  const newQuoteBtn  = document.getElementById("new-quote-btn");
  const copyBtn      = document.getElementById("copy-btn");
  const tweetBtn     = document.getElementById("tweet-btn");
  const filterChips  = document.getElementById("filter-chips");
  const toast        = document.getElementById("toast");
  const quoteCount   = document.getElementById("quote-count");

  /* ─── Helpers ───────────────────────────────────────────────── */
  function getFilteredQuotes() {
    if (currentCategory === "all") return QUOTES;
    return QUOTES.filter(q => q.category === currentCategory);
  }

  function getRandomQuote() {
    const pool = getFilteredQuotes();
    if (pool.length === 0) return null;

    // Avoid immediate repeat
    let idx;
    do {
      idx = Math.floor(Math.random() * pool.length);
    } while (pool.length > 1 && pool[idx].text === quoteText.textContent);

    return pool[idx];
  }

  function padCounter(n) {
    return n < 10 ? `0${n}` : `${n}`;
  }

  /* ─── Render ────────────────────────────────────────────────── */
  function renderQuote(quote) {
    // Fade out
    quoteCard.classList.add("animating");

    setTimeout(() => {
      quoteText.textContent     = quote.text;
      quoteAuthor.textContent   = quote.author;
      quoteCategory.textContent = quote.category;
      quoteCount.textContent    = padCounter(quoteCounter++);

      // Fade in
      quoteCard.classList.remove("animating");
    }, 200);
  }

  function loadNewQuote() {
    const q = getRandomQuote();
    if (q) {
      quoteHistory.push(q);
      renderQuote(q);
    }
  }

  /* ─── Toast ─────────────────────────────────────────────────── */
  let toastTimeout;
  function showToast(msg = "Copied!") {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove("show"), 2000);
  }

  /* ─── Event: New Quote ──────────────────────────────────────── */
  newQuoteBtn.addEventListener("click", loadNewQuote);

  /* ─── Event: Copy ───────────────────────────────────────────── */
  copyBtn.addEventListener("click", async () => {
    const text = `"${quoteText.textContent}" — ${quoteAuthor.textContent}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied to clipboard!");
    } catch {
      // Fallback for older browsers
      const el = document.createElement("textarea");
      el.value = text;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      showToast("Copied!");
    }
  });

  /* ─── Event: Tweet ──────────────────────────────────────────── */
  tweetBtn.addEventListener("click", () => {
    const text  = `"${quoteText.textContent}" — ${quoteAuthor.textContent}`;
    const url   = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });

  /* ─── Event: Filter chips ───────────────────────────────────── */
  filterChips.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;

    document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    currentCategory = chip.dataset.category;
    loadNewQuote();
  });

  /* ─── Keyboard shortcut: Space ──────────────────────────────── */
  document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && e.target === document.body) {
      e.preventDefault();
      loadNewQuote();
    }
  });

  /* ─── Init ──────────────────────────────────────────────────── */
  loadNewQuote();
})();
