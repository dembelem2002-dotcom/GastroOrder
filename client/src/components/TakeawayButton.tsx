import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";

export default function TakeawayButton() {
  const { t } = useLanguage();

  return (
    <Link href="/takeaway">
      <Button className="w-full bg-gradient-gold hover:bg-gradient-sunset text-white py-4 px-6 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200">
        <ShoppingBag className="w-5 h-5 mr-2" />
        {t('language') === 'de' ? 'Bestellung zum Mitnehmen' : 'Order Takeaway'}
      </Button>
    </Link>
  );
}