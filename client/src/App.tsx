import { Switch, Route } from "wouter";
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

function Router() {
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
