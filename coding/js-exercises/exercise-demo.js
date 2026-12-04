(() => {
  const form = document.querySelector(".exercise-form");
  const result = document.querySelector(".exercise-result");
  const menuButton = document.querySelector(".nav-toggle");
  const menu = document.getElementById("menu");

  menuButton.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", String(menu.classList.toggle("open")));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      menu.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.focus();
    }
  });

  const formatResult = {
    1: ({ integer }) => {
      const n = integer.valueAsNumber;
      return `${n} + 7 = ${add7(n)}`;
    },
    2: ({ first, second }) => {
      const a = first.valueAsNumber;
      const b = second.valueAsNumber;
      return `${a} × ${b} = ${multiply(a, b)}`;
    },
    3: ({ text }) => `capitalize("${text.value}") = "${capitalize(text.value)}"`,
    4: ({ text }) => `lastLetter("${text.value}") = "${lastLetter(text.value)}"`,
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    result.textContent = formatResult[form.dataset.exercise](form.elements);
  });

  const quote = document.getElementById("quote-rotator");
  const quotes = [
    "Words are, in my not-so-humble opinion, our most inexhaustible source of magic. — J.K. Rowling",
    "A writer should be joyous, an optimist … a believer in the perfectibility of man. — John Cheever",
  ];
  let quoteIndex = 0;
  function showQuote() {
    quote.textContent = quotes[quoteIndex];
    quoteIndex = (quoteIndex + 1) % quotes.length;
  }
  showQuote();
  setInterval(showQuote, 10000);
})();
