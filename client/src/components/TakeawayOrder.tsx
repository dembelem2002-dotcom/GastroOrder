import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Clock, Phone, MapPin, ShoppingBag, Utensils, User } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import type { MenuItem } from "@shared/schema";

interface TakeawayOrderProps {
  orderItems: Array<{ item: MenuItem; quantity: number }>;
  onSubmitOrder: (orderData: TakeawayOrderData) => void;
  onBack: () => void;
}

export interface TakeawayOrderData {
  orderType: 'takeaway' | 'delivery';
  customerName: string;
  customerPhone: string;
  customerAddress?: string;
  scheduledTime?: string;
  notes?: string;
}

export default function TakeawayOrder({ orderItems, onSubmitOrder, onBack }: TakeawayOrderProps) {
  const { t } = useLanguage();
  const [orderType, setOrderType] = useState<'takeaway' | 'delivery'>('takeaway');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalAmount = orderItems.reduce((sum, orderItem) => 
    sum + (parseFloat(orderItem.item.price) * orderItem.quantity), 0
  );

  const deliveryFee = orderType === 'delivery' ? 5.00 : 0;
  const finalTotal = totalAmount + deliveryFee;

  // Generate time slots for pickup/delivery
  const generateTimeSlots = () => {
    const slots = [];
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    
    // Start from next 30-minute slot
    let startHour = currentHour;
    let startMinute = currentMinute < 30 ? 30 : 0;
    
    if (currentMinute >= 30) {
      startHour += 1;
    }
    
    // Add minimum 30 minutes preparation time for takeaway, 60 for delivery
    const minPrepTime = orderType === 'delivery' ? 60 : 30;
    startHour += Math.floor(minPrepTime / 60);
    startMinute += minPrepTime % 60;
    
    if (startMinute >= 60) {
      startHour += 1;
      startMinute -= 60;
    }
    
    // Generate slots for next 8 hours
    for (let i = 0; i < 16; i++) {
      const hour = (startHour + Math.floor((startMinute + i * 30) / 60)) % 24;
      const minute = (startMinute + i * 30) % 60;
      
      if (hour >= 11 && hour <= 23) { // Restaurant hours
        const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const today = new Date();
        const slotDate = new Date(today.getFullYear(), today.getMonth(), today.getDate(), hour, minute);
        
        slots.push({
          value: slotDate.toISOString(),
          label: timeString
        });
      }
    }
    
    return slots;
  };

  const timeSlots = generateTimeSlots();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!customerName.trim() || !customerPhone.trim()) {
      return;
    }
    
    if (orderType === 'delivery' && !customerAddress.trim()) {
      return;
    }
    
    setIsSubmitting(true);
    
    const orderData: TakeawayOrderData = {
      orderType,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerAddress: orderType === 'delivery' ? customerAddress.trim() : undefined,
      scheduledTime: scheduledTime || undefined,
      notes: notes.trim() || undefined
    };
    
    await onSubmitOrder(orderData);
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <Card className="bg-white shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center text-2xl font-bold text-restaurant-dark">
            <ShoppingBag className="w-6 h-6 mr-3 text-restaurant-accent" />
            {t('language') === 'de' ? 'Bestellung zum Mitnehmen' : 'Takeaway Order'}
          </CardTitle>
        </CardHeader>
      </Card>

      {/* Order Summary */}
      <Card className="bg-white shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg">
            {t('language') === 'de' ? 'Bestellübersicht' : 'Order Summary'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {orderItems.map((orderItem, index) => (
            <div key={index} className="flex justify-between items-center">
              <div className="flex-1">
                <span className="font-medium">{orderItem.item.name}</span>
                <span className="text-sm text-gray-500 ml-2">x{orderItem.quantity}</span>
              </div>
              <span className="font-semibold">
                {(parseFloat(orderItem.item.price) * orderItem.quantity).toFixed(2)}€
              </span>
            </div>
          ))}
          
          <Separator />
          
          <div className="flex justify-between items-center">
            <span>{t('language') === 'de' ? 'Zwischensumme' : 'Subtotal'}</span>
            <span className="font-semibold">{totalAmount.toFixed(2)}€</span>
          </div>
          
          {orderType === 'delivery' && (
            <div className="flex justify-between items-center text-sm">
              <span>{t('language') === 'de' ? 'Liefergebühr' : 'Delivery Fee'}</span>
              <span>{deliveryFee.toFixed(2)}€</span>
            </div>
          )}
          
          <Separator />
          
          <div className="flex justify-between items-center text-lg font-bold">
            <span>{t('language') === 'de' ? 'Gesamtsumme' : 'Total'}</span>
            <span className="text-restaurant-accent">{finalTotal.toFixed(2)}€</span>
          </div>
        </CardContent>
      </Card>

      {/* Order Form */}
      <Card className="bg-white shadow-lg">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Order Type Selection */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">
                {t('language') === 'de' ? 'Bestellart' : 'Order Type'}
              </Label>
              <RadioGroup value={orderType} onValueChange={(value) => setOrderType(value as 'takeaway' | 'delivery')}>
                <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value="takeaway" id="takeaway" />
                  <Label htmlFor="takeaway" className="flex items-center cursor-pointer flex-1">
                    <Utensils className="w-4 h-4 mr-2" />
                    <div>
                      <div className="font-medium">
                        {t('language') === 'de' ? 'Abholung' : 'Pickup'}
                      </div>
                      <div className="text-sm text-gray-500">
                        {t('language') === 'de' ? 'Holen Sie Ihre Bestellung im Restaurant ab' : 'Collect your order from the restaurant'}
                      </div>
                    </div>
                  </Label>
                </div>
                
                <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value="delivery" id="delivery" />
                  <Label htmlFor="delivery" className="flex items-center cursor-pointer flex-1">
                    <MapPin className="w-4 h-4 mr-2" />
                    <div>
                      <div className="font-medium">
                        {t('language') === 'de' ? 'Lieferung' : 'Delivery'}
                        <Badge variant="secondary" className="ml-2">+{deliveryFee}€</Badge>
                      </div>
                      <div className="text-sm text-gray-500">
                        {t('language') === 'de' ? 'Lieferung an Ihre Adresse' : 'Delivered to your address'}
                      </div>
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Customer Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="customerName" className="flex items-center">
                  <User className="w-4 h-4 mr-1" />
                  {t('language') === 'de' ? 'Name' : 'Name'} <span className="text-red-500 ml-1">*</span>
                </Label>
                <Input
                  id="customerName"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t('language') === 'de' ? 'Ihr Name' : 'Your name'}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="customerPhone" className="flex items-center">
                  <Phone className="w-4 h-4 mr-1" />
                  {t('language') === 'de' ? 'Telefon' : 'Phone'} <span className="text-red-500 ml-1">*</span>
                </Label>
                <Input
                  id="customerPhone"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+49 123 456 7890"
                  type="tel"
                  required
                />
              </div>
            </div>

            {/* Delivery Address */}
            {orderType === 'delivery' && (
              <div className="space-y-2">
                <Label htmlFor="customerAddress" className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {t('language') === 'de' ? 'Lieferadresse' : 'Delivery Address'} <span className="text-red-500 ml-1">*</span>
                </Label>
                <Textarea
                  id="customerAddress"
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder={t('language') === 'de' ? 'Straße, Hausnummer, PLZ, Stadt' : 'Street, Number, Postal Code, City'}
                  required={orderType === 'delivery'}
                  rows={3}
                />
              </div>
            )}

            {/* Scheduled Time */}
            <div className="space-y-2">
              <Label htmlFor="scheduledTime" className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                {t('language') === 'de' ? 'Gewünschte Zeit' : 'Preferred Time'}
                <span className="text-sm text-gray-500 ml-2">
                  ({t('language') === 'de' ? 'Optional' : 'Optional'})
                </span>
              </Label>
              <select
                id="scheduledTime"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-restaurant-accent focus:border-transparent"
              >
                <option value="">
                  {t('language') === 'de' ? 'So schnell wie möglich' : 'As soon as possible'}
                </option>
                {timeSlots.map((slot) => (
                  <option key={slot.value} value={slot.value}>
                    {slot.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">
                {t('language') === 'de' ? 'Besondere Wünsche' : 'Special Requests'}
                <span className="text-sm text-gray-500 ml-2">
                  ({t('language') === 'de' ? 'Optional' : 'Optional'})
                </span>
              </Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t('language') === 'de' ? 'Allergien, Extrawünsche, etc.' : 'Allergies, extra requests, etc.'}
                rows={3}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onBack}
                className="flex-1"
              >
                {t('language') === 'de' ? 'Zurück' : 'Back'}
              </Button>
              
              <Button
                type="submit"
                disabled={isSubmitting || !customerName.trim() || !customerPhone.trim() || (orderType === 'delivery' && !customerAddress.trim())}
                className="flex-1 bg-gradient-gold hover:bg-gradient-sunset text-white"
              >
                {isSubmitting 
                  ? (t('language') === 'de' ? 'Wird gesendet...' : 'Submitting...')
                  : (t('language') === 'de' ? 'Bestellung aufgeben' : 'Place Order')
                }
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}