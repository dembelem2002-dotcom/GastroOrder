import { useEffect } from "react";
import type { OrderItem } from "@shared/schema";

interface OrderConfirmationProps {
  tableNumber: number;
  orderItems: OrderItem[];
  totalAmount: number;
  onClose: () => void;
}

export default function OrderConfirmation({ 
  tableNumber,
  orderItems, 
  totalAmount,
  onClose 
}: OrderConfirmationProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 10000); // Fermeture automatique après 10 secondes
    return () => clearTimeout(timer);
  }, [onClose]);
  
  return (
    <div style={{
      position: "fixed",
      top: "20px",
      right: "20px",
      backgroundColor: "#d1fae5",
      border: "1px solid #10b981",
      color: "#065f46",
      borderRadius: "8px",
      padding: "16px",
      width: "320px",
      zIndex: 9999,
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
    }}>
      <h3 style={{ marginBottom: "8px", fontWeight: "bold", fontSize: "16px" }}>
        ✅ Bestellung erhalten!
      </h3>
      <p style={{ fontSize: "14px" }}>
        Danke! Ihre Bestellung für <strong>Tisch {tableNumber}</strong> wurde erfolgreich gesendet.
      </p>
      <ul style={{ paddingLeft: "20px", fontSize: "13px", marginTop: "8px" }}>
        {orderItems.map((item, i) => (
          <li key={i}>{item.quantity}x {item.name} – {item.price.toFixed(2)}€</li>
        ))}
      </ul>
      <div style={{ fontSize: "14px", fontWeight: "bold", marginTop: "10px", color: "#059669" }}>
        💰 Gesamt: {totalAmount.toFixed(2)}€
      </div>
      <p style={{ fontSize: "12px", marginTop: "10px", color: "#4b5563" }}>
        Das Essen wird in der Küche zubereitet und an Ihren Tisch gebracht.
      </p>
      <button
        onClick={onClose}
        style={{
          marginTop: "12px",
          backgroundColor: "#10b981",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          padding: "8px 12px",
          cursor: "pointer",
          fontWeight: "bold",
          width: "100%"
        }}
      >
        Zurück zum Menü
      </button>
    </div>
  );
}