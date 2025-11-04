'use client';

import { useState } from 'react';

interface Card {
  id: number;
  name: string;
  type: string;
  rarity: string;
  price: number;
  emoji: string;
}

interface CartItem extends Card {
  quantity: number;
}

const pokemonCards: Card[] = [
  { id: 1, name: 'Dracaufeu', type: 'Feu', rarity: 'Rare Holo', price: 89.99, emoji: '🔥' },
  { id: 2, name: 'Pikachu', type: 'Électrique', rarity: 'Rare', price: 45.99, emoji: '⚡' },
  { id: 3, name: 'Mewtwo', type: 'Psy', rarity: 'Ultra Rare', price: 125.99, emoji: '🧠' },
  { id: 4, name: 'Tortank', type: 'Eau', rarity: 'Rare Holo', price: 79.99, emoji: '💧' },
  { id: 5, name: 'Florizarre', type: 'Plante', rarity: 'Rare Holo', price: 69.99, emoji: '🌿' },
  { id: 6, name: 'Lugia', type: 'Vol', rarity: 'Ultra Rare', price: 149.99, emoji: '🌊' },
  { id: 7, name: 'Raikou', type: 'Électrique', rarity: 'Rare', price: 55.99, emoji: '⚡' },
  { id: 8, name: 'Entei', type: 'Feu', rarity: 'Rare', price: 59.99, emoji: '🔥' },
  { id: 9, name: 'Suicune', type: 'Eau', rarity: 'Rare', price: 54.99, emoji: '💧' },
  { id: 10, name: 'Rayquaza', type: 'Dragon', rarity: 'Ultra Rare', price: 199.99, emoji: '🐉' },
  { id: 11, name: 'Alakazam', type: 'Psy', rarity: 'Rare', price: 39.99, emoji: '🔮' },
  { id: 12, name: 'Machamp', type: 'Combat', rarity: 'Peu commune', price: 29.99, emoji: '💪' },
];

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('Tous');
  const [filterRarity, setFilterRarity] = useState('Tous');

  const addToCart = (card: Card) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === card.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === card.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...card, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(prev =>
      prev.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + delta;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      }).filter(item => item.quantity > 0)
    );
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const filteredCards = pokemonCards.filter(card => {
    const matchesSearch = card.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'Tous' || card.type === filterType;
    const matchesRarity = filterRarity === 'Tous' || card.rarity === filterRarity;
    return matchesSearch && matchesType && matchesRarity;
  });

  return (
    <>
      <div className="container">
        <header>
          <div className="header-content">
            <div className="logo">
              Poké<span>Cards</span>
            </div>
            <nav>
              <a href="#accueil">Accueil</a>
              <a href="#cartes">Cartes</a>
              <a href="#vendre">Vendre</a>
              <a href="#contact">Contact</a>
            </nav>
            <div className="cart-icon" onClick={() => setIsCartOpen(true)}>
              🛒
              {getTotalItems() > 0 && <span className="cart-count">{getTotalItems()}</span>}
            </div>
          </div>
        </header>

        <section className="hero">
          <h1>Votre Marketplace de Cartes Pokémon</h1>
          <p>Découvrez, achetez et vendez les cartes les plus rares</p>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Rechercher une carte Pokémon..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button>Rechercher</button>
          </div>
        </section>

        <div className="filters">
          <div className="filter-group">
            <label>Type</label>
            <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option>Tous</option>
              <option>Feu</option>
              <option>Eau</option>
              <option>Plante</option>
              <option>Électrique</option>
              <option>Psy</option>
              <option>Combat</option>
              <option>Dragon</option>
              <option>Vol</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Rareté</label>
            <select value={filterRarity} onChange={(e) => setFilterRarity(e.target.value)}>
              <option>Tous</option>
              <option>Peu commune</option>
              <option>Rare</option>
              <option>Rare Holo</option>
              <option>Ultra Rare</option>
            </select>
          </div>
        </div>

        <div className="cards-grid">
          {filteredCards.map(card => (
            <div key={card.id} className="card">
              <div className="card-image">{card.emoji}</div>
              <div className="card-info">
                <div className="card-name">{card.name}</div>
                <div className="card-details">
                  <span className="card-rarity">{card.rarity}</span>
                  <span className="card-type">{card.type}</span>
                </div>
                <div className="card-footer">
                  <span className="card-price">{card.price}€</span>
                  <button className="add-to-cart" onClick={() => addToCart(card)}>
                    Ajouter
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <footer>
          <p>© 2024 PokéCards - Marketplace de Cartes Pokémon</p>
          <p>Tous les noms et images Pokémon sont des marques déposées de Nintendo/Game Freak</p>
        </footer>
      </div>

      <div className={`cart-overlay ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)} />
      <div className={`cart-modal ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Panier</h2>
          <button className="close-cart" onClick={() => setIsCartOpen(false)}>×</button>
        </div>
        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>Votre panier est vide</p>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">{item.emoji}</div>
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">{item.price}€</div>
                  <div className="cart-item-quantity">
                    <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                  <div className="remove-item" onClick={() => removeFromCart(item.id)}>
                    Retirer
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total:</span>
              <span>{getTotalPrice()}€</span>
            </div>
            <button className="checkout-btn">Commander</button>
          </div>
        )}
      </div>
    </>
  );
}
