const winterQuotes = [
  { text: "A warm mug in cold hands is winter's quietest way of saying everything will be alright.", author: "Frost & Brew Journal" },
  { text: "Outside the snow falls softly; inside the espresso whispers stories of cedar, spice, and warmth.", author: "Morning Roast Notes" },
  { text: "Good coffee warms the palms. Great company warms the entire season.", author: "Table 04 Memories" }
];
let currentQuoteIndex = 0;

function nextQuote() {
  currentQuoteIndex = (currentQuoteIndex + 1) % winterQuotes.length;
  const q = winterQuotes[currentQuoteIndex];
  document.getElementById('quoteText').textContent = `"${q.text}"`;
  document.getElementById('quoteAuthor').textContent = `— ${q.author}`;
}
setInterval(nextQuote, 9000);