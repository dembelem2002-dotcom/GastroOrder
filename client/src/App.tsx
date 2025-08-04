import { Switch, Route, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ClientPage from "@/pages/client";
import AdminPage from "@/pages/admin";
import RestaurantPage from "@/pages/restaurant";
import TakeawayPage from "@/pages/takeaway";
import NotFound from "@/pages/not-found";
import RivStudioPopup from "@/components/RivStudioPopup";
import InvitationValidator from "@/components/InvitationValidator";

function Router() {
  const [location] = useLocation();
  const [hasValidAccess, setHasValidAccess] = useState(false);
  const [initialInvitationCode, setInitialInvitationCode] = useState('');

  useEffect(() => {
    // Check for invitation code in URL
    const urlParams = new URLSearchParams(window.location.search);
    const inviteCode = urlParams.get('invite');
    if (inviteCode) {
      setInitialInvitationCode(inviteCode);
    }

    // Check if user already has valid access
    const validatedCode = localStorage.getItem('validated_invitation');
    if (validatedCode) {
      setHasValidAccess(true);
    }
  }, [location]);

  // Admin and restaurant pages don't need invitation validation
  const isAdminPage = location.startsWith('/admin') || location.startsWith('/restaurant');
  
  if (!isAdminPage && !hasValidAccess) {
    return (
      <InvitationValidator 
        initialCode={initialInvitationCode}
        onValidAccess={() => setHasValidAccess(true)}
      />
    );
  }

  return (
    <Switch>
      <Route path="/" component={ClientPage} />
      <Route path="/table/:tableId" component={ClientPage} />
      <Route path="/admin" component={AdminPage} />
      <Route path="/restaurant" component={RestaurantPage} />
      <Route path="/takeaway" component={TakeawayPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="mobile-safe-area mobile-stable scroll-container">
          <Toaster />
          <Router />
          <RivStudioPopup />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
