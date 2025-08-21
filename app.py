from flask import Flask, jsonify, render_template
import random
import datetime

app = Flask(__name__)

# Small collection of quotes (you can extend or load from file/db)
QUOTES = [
    {"quote": "Be yourself; everyone else is already taken.", "author": "Oscar Wilde"},
    {"quote": "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.", "author": "Albert Einstein"},
    {"quote": "So many books, so little time.", "author": "Frank Zappa"},
    {"quote": "A room without books is like a body without a soul.", "author": "Marcus Tullius Cicero"},
    {"quote": "In three words I can sum up everything I've learned about life: it goes on.", "author": "Robert Frost"},
    {"quote": "It does not do to dwell on dreams and forget to live.", "author": "J.K. Rowling"},
    {"quote": "You miss 100% of the shots you don't take.", "author": "Wayne Gretzky"},
    {"quote": "The only way to do great work is to love what you do.", "author": "Steve Jobs"},
    {"quote": "The journey of a thousand miles begins with one step.", "author": "Lao Tzu"},
    {"quote": "Life is what happens when you're busy making other plans.", "author": "John Lennon"}
]

def random_quote():
    q = random.choice(QUOTES)
    # include a server timestamp for convenience
    return {
        "quote": q["quote"],
        "author": q.get("author", ""),
        "timestamp": datetime.datetime.utcnow().isoformat() + "Z"
    }

@app.route("/")
def index():
    # Render initial page with a quote (so page is usable without JS)
    initial = random_quote()
    return render_template("index.html", title="Random Quote Generator", initial_quote=initial)

@app.route("/api/quote", methods=["GET"])
def api_quote():
    return jsonify(random_quote())

if __name__ == "__main__":
    app.run(debug=True)
