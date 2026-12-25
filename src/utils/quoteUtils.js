import quotes from "../data/quotes";

export function getRandomQuote(currentQuoteId = null) {
  if (quotes.length === 0) return null;

  const availableQuotes = quotes.filter(
    (quote) => quote.id !== currentQuoteId
  );

  const randomIndex = Math.floor(
    Math.random() * availableQuotes.length
  );

  return availableQuotes[randomIndex] || quotes[0];
}

export function getQuoteById(id) {
  return quotes.find((quote) => quote.id === id);
}
