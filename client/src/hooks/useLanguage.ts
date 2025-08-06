import { useState, useEffect } from 'react';

export type Language = 'de' | 'en' | 'fr';

interface Translations {
  [key: string]: {
    de: string;
    en: string;
    fr: string;
  };
}

export const translations: Translations = {
  // Header and Welcome
  welcome: {
    de: "Willkommen bei STG Afro Lounge – Der Geschmack Afrikas in jedem Bissen!",
    en: "Welcome to STG Afro Lounge – The Taste of Africa in Every Bite!",
    fr: "Bienvenue au STG Afro Lounge – Le Goût de l'Afrique dans Chaque Bouchée !"
  },
  scanQR: {
    de: "QR-Code scannen oder Tischnummer eingeben",
    en: "Scan QR code or enter table number",
    fr: "Scanner le QR code ou entrer le numéro de table"
  },
  selectTable: {
    de: "Tisch auswählen",
    en: "Select Table",
    fr: "Sélectionner la table"
  },
  
  // Menu Categories
  getränke: {
    de: "Getränke",
    en: "Beverages",
    fr: "Boissons"
  },
  gerichte: {
    de: "Gerichte", 
    en: "Dishes",
    fr: "Plats"
  },
  
  // Cart and Orders
  cart: {
    de: "Warenkorb",
    en: "Cart",
    fr: "Panier"
  },
  orderHistory: {
    de: "Bestellhistorie",
    en: "Order History",
    fr: "Historique des commandes"
  },
  addToCart: {
    de: "In den Warenkorb",
    en: "Add to Cart",
    fr: "Ajouter au panier"
  },
  placeOrder: {
    de: "Bestellung aufgeben",
    en: "Place Order",
    fr: "Passer commande"
  },
  emptyCart: {
    de: "Ihr Warenkorb ist leer",
    en: "Your cart is empty",
    fr: "Votre panier est vide"
  },
  total: {
    de: "Gesamt",
    en: "Total",
    fr: "Total"
  },
  quantity: {
    de: "Menge",
    en: "Quantity",
    fr: "Quantité"
  },
  
  // Order Status
  orderPlaced: {
    de: "Bestellung aufgegeben!",
    en: "Order placed!",
    fr: "Commande passée !"
  },
  orderConfirmation: {
    de: "Bestellbestätigung",
    en: "Order Confirmation",
    fr: "Confirmation de commande"
  },
  thankYou: {
    de: "Vielen Dank für Ihre Bestellung!",
    en: "Thank you for your order!",
    fr: "Merci pour votre commande !"
  },
  orderNumber: {
    de: "Bestellnummer",
    en: "Order Number",
    fr: "Numéro de commande"
  },
  tableNumber: {
    de: "Tischnummer",
    en: "Table Number",
    fr: "Numéro de table"
  },
  orderTotal: {
    de: "Bestellsumme",
    en: "Order Total",
    fr: "Total de la commande"
  },
  estimatedTime: {
    de: "Geschätzte Wartezeit",
    en: "Estimated Wait Time",
    fr: "Temps d'attente estimé"
  },
  minutes: {
    de: "Minuten",
    en: "minutes",
    fr: "minutes"
  },
  
  // Order Status States
  pending: {
    de: "Wartend",
    en: "Pending",
    fr: "En attente"
  },
  preparing: {
    de: "In Zubereitung",
    en: "Preparing",
    fr: "En préparation"
  },
  ready: {
    de: "Bereit",
    en: "Ready",
    fr: "Prêt"
  },
  completed: {
    de: "Abgeholt",
    en: "Completed",
    fr: "Terminé"
  },
  
  // Errors and Messages
  noItemsError: {
    de: "Keine Artikel in der Bestellung",
    en: "No items in the order",
    fr: "Aucun article dans la commande"
  },
  tableNumberMissing: {
    de: "Tischnummer fehlt",
    en: "Table number missing",
    fr: "Numéro de table manquant"
  },
  orderSuccess: {
    de: "Bestellung erfolgreich aufgegeben!",
    en: "Order placed successfully!",
    fr: "Commande passée avec succès !"
  },
  orderError: {
    de: "Fehler beim Aufgeben der Bestellung",
    en: "Error placing order",
    fr: "Erreur lors de la commande"
  },
  
  // Navigation and Actions
  backToMenu: {
    de: "Zurück zum Menü",
    en: "Back to Menu",
    fr: "Retour au menu"
  },
  newOrder: {
    de: "Neue Bestellung",
    en: "New Order",
    fr: "Nouvelle commande"
  },
  repeatOrder: {
    de: "Bestellung wiederholen",
    en: "Repeat Order",
    fr: "Répéter la commande"
  },
  viewDetails: {
    de: "Details anzeigen",
    en: "View Details",
    fr: "Voir les détails"
  },
  
  // Table Selection
  enterTableNumber: {
    de: "Tischnummer eingeben",
    en: "Enter table number",
    fr: "Entrer le numéro de table"
  },
  confirmTable: {
    de: "Tisch bestätigen",
    en: "Confirm Table",
    fr: "Confirmer la table"
  },
  
  // Menu Items
  available: {
    de: "Verfügbar",
    en: "Available",
    fr: "Disponible"
  },
  unavailable: {
    de: "Nicht verfügbar",
    en: "Unavailable",
    fr: "Non disponible"
  },
  
  // History
  noOrderHistory: {
    de: "Keine Bestellhistorie verfügbar",
    en: "No order history available",
    fr: "Aucun historique de commande disponible"
  },
  
  // Language Toggle
  language: {
    de: "Sprache",
    en: "Language",
    fr: "Langue"
  },
  german: {
    de: "Deutsch",
    en: "German",
    fr: "Allemand"
  },
  english: {
    de: "Englisch", 
    en: "English",
    fr: "Anglais"
  },
  french: {
    de: "Französisch",
    en: "French",
    fr: "Français"
  },
  
  // Additional common phrases
  items: {
    de: "Artikel",
    en: "items",
    fr: "articles"
  },
  item: {
    de: "Artikel", 
    en: "item",
    fr: "article"
  },
  addedToCart: {
    de: "wurde zur Bestellung hinzugefügt",
    en: "was added to your order",
    fr: "a été ajouté à votre commande"
  },
  
  // Menu specific optimizations
  chooseCategory: {
    de: "Wählen Sie eine Kategorie",
    en: "Choose a Category",
    fr: "Choisir une catégorie"
  },
  kitchenHours: {
    de: "Küche bis 22:00 Uhr",
    en: "Kitchen until 10 PM",
    fr: "Cuisine jusqu'à 22h"
  },
  menuTitle: {
    de: "Menü",
    en: "Menu",
    fr: "Menu"
  },
  changeTable: {
    de: "Tisch ändern",
    en: "Change table",
    fr: "Changer de table"
  },
  
  // Cart optimizations
  cartEmpty: {
    de: "Warenkorb ist leer",
    en: "Cart is empty",
    fr: "Panier vide"
  },
  continueShopping: {
    de: "Weiter einkaufen",
    en: "Continue shopping",
    fr: "Continuer les achats"
  },
  
  // Number formatting
  itemSingular: {
    de: "Artikel",
    en: "item",
    fr: "article"
  },
  itemPlural: {
    de: "Artikel", 
    en: "items",
    fr: "articles"
  },
  
  // Food preparation
  preparationInfo: {
    de: "Das Essen wird in der Küche zubereitet und an Ihren Tisch gebracht.",
    en: "Your food is being prepared in the kitchen and will be brought to your table.",
    fr: "Votre repas est préparé en cuisine et sera apporté à votre table."
  },
  
  // Button states
  submitting: {
    de: "Wird gesendet...",
    en: "Submitting...",
    fr: "Envoi en cours..."
  },
  
  // Additional UI elements
  remove: {
    de: "Entfernen",
    en: "Remove",
    fr: "Supprimer"
  },
  increase: {
    de: "Erhöhen",
    en: "Increase",
    fr: "Augmenter"
  },
  decrease: {
    de: "Verringern", 
    en: "Decrease",
    fr: "Diminuer"
  },
  
  // Toast notifications
  orderSuccessToast: {
    de: "Bestellung erfolgreich aufgegeben!",
    en: "Order placed successfully!",
    fr: "Commande passée avec succès !"
  },
  orderErrorToast: {
    de: "Fehler beim Aufgeben der Bestellung",
    en: "Error placing order",
    fr: "Erreur lors de la commande"
  },
  itemAdded: {
    de: "Artikel zum Warenkorb hinzugefügt",
    en: "Item added to cart",
    fr: "Article ajouté au panier"
  },
  
  // Error messages
  pleaseTryAgain: {
    de: "Bitte versuchen Sie es erneut",
    en: "Please try again",
    fr: "Veuillez réessayer"
  },
  networkError: {
    de: "Netzwerkfehler",
    en: "Network error",
    fr: "Erreur réseau"
  },
  
  // Success messages
  success: {
    de: "Erfolgreich",
    en: "Success",
    fr: "Succès"
  },
  error: {
    de: "Fehler",
    en: "Error",
    fr: "Erreur"
  },
  
  // Cameroon dishes
  cameroonDishes: {
    de: "Kamerunische Gerichte",
    en: "Cameroon Dishes",
    fr: "Plats Camerounais"
  },
  
  // Nigerian dishes
  nigerianDishes: {
    de: "Nigerian Gerichte",
    en: "Nigerian Dishes",
    fr: "Plats Nigérians"
  }
};

export function useLanguage() {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('language');
      return (saved as Language) || 'de';
    }
    return 'de';
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', language);
    }
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => {
      if (prev === 'de') return 'en';
      if (prev === 'en') return 'fr';
      return 'de';
    });
  };

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) {
      console.warn(`Translation missing for key: ${key}`);
      return key;
    }
    return translation[language];
  };

  return {
    language,
    setLanguage,
    toggleLanguage,
    t
  };
}