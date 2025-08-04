import { useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";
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
  const { t, language } = useLanguage();
  
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 10000); // Auto close after 10 seconds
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
        ✅ {t('orderPlaced')}
      </h3>
      <p style={{ fontSize: "14px" }}>
        {t('thankYou')} {t('tableNumber')} <strong>{tableNumber}</strong>.
      </p>
      <ul style={{ paddingLeft: "20px", fontSize: "13px", marginTop: "8px" }}>
        {orderItems.map((item, i) => (
          <li key={i}>{item.quantity}x {item.name} – {item.price.toFixed(2)}€</li>
        ))}
      </ul>
      <div style={{ fontSize: "14px", fontWeight: "bold", marginTop: "10px", color: "#059669" }}>
        💰 {t('total')}: {totalAmount.toFixed(2)}€
      </div>
      <p style={{ fontSize: "12px", marginTop: "10px", color: "#4b5563" }}>
        {language === 'de' 
          ? 'Das Essen wird in der Küche zubereitet und an Ihren Tisch gebracht.'
          : 'Your food is being prepared in the kitchen and will be brought to your table.'
        }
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
{t('backToMenu')}
      </button>
    </div>
  );
}