const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// In-memory storage
let cards = [];

/* =========================
   GET all cards
========================= */
app.get('/cards', (req, res) => {
    res.json(cards);
});

/* =========================
   GET single card by ID
========================= */
app.get('/cards/:id', (req, res) => {
    const card = cards.find(c => c.id === parseInt(req.params.id));

    if (!card) {
        return res.status(404).json({ message: "Card not found" });
    }

    res.json(card);
});

/* =========================
   CREATE new card
========================= */
app.post('/cards', (req, res) => {
    const { suit, value } = req.body;

    if (!suit || !value) {
        return res.status(400).json({ message: "Suit and value are required" });
    }

    const newCard = {
        id: cards.length + 1,
        suit,
        value
    };

    cards.push(newCard);

    res.status(201).json(newCard);
});

/* =========================
   UPDATE card
========================= */
app.put('/cards/:id', (req, res) => {
    const card = cards.find(c => c.id === parseInt(req.params.id));

    if (!card) {
        return res.status(404).json({ message: "Card not found" });
    }

    const { suit, value } = req.body;

    if (suit) card.suit = suit;
    if (value) card.value = value;

    res.json(card);
});

/* =========================
   DELETE card
========================= */
app.delete('/cards/:id', (req, res) => {
    const index = cards.findIndex(c => c.id === parseInt(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: "Card not found" });
    }

    cards.splice(index, 1);

    res.json({ message: "Card deleted successfully" });
});

/* =========================
   START SERVER
========================= */
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});