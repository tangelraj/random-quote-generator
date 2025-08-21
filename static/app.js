const quoteTextEl = document.getElementById('quote-text');
const quoteAuthorEl = document.getElementById('quote-author');
const spinner = document.getElementById('spinner');
const newQuoteBtn = document.getElementById('new-quote-btn');
const alertPlace = document.getElementById('alert-place');
const quoteTime = document.getElementById('quote-time');

function showAlert(message, type = 'danger', timeout = 3000) {
  alertPlace.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;
  if (timeout) setTimeout(() => { alertPlace.innerHTML = ''; }, timeout);
}

function setQuote({quote, author, timestamp}) {
  quoteTextEl.textContent = quote;
  quoteAuthorEl.textContent = author ? `— ${author}` : '';
  if (timestamp) {
    const t = new Date(timestamp);
    quoteTime.textContent = `Fetched: ${t.toLocaleString()}`;
  } else {
    quoteTime.textContent = '';
  }
}

async function fetchNewQuote() {
  spinner.style.display = 'inline-block';
  newQuoteBtn.disabled = true;
  try {
    const res = await fetch('/api/quote', { cache: 'no-store' });
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    setQuote(data);
  } catch (err) {
    console.error(err);
    showAlert('Could not fetch a new quote. Try again.', 'warning');
  } finally {
    spinner.style.display = 'none';
    newQuoteBtn.disabled = false;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // initialize the displayed quote (from server-rendered data)
  if (window.INITIAL_QUOTE) setQuote(window.INITIAL_QUOTE);

  newQuoteBtn.addEventListener('click', fetchNewQuote);
});
