import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import InfoPage from "./pages/InfoPage";
import Reviews from "./pages/Reviews";

function Router() {
  return <Switch>
    <Route path="/" component={Home} />
    <Route path="/admin" component={Admin} />
    <Route path="/contacto"><InfoPage kind="contacto" /></Route>
    <Route path="/sobre-nos"><InfoPage kind="sobre-nos" /></Route>
    <Route path="/politica-de-devolucao"><InfoPage kind="politica-de-devolucao" /></Route>
    <Route path="/termos"><InfoPage kind="termos" /></Route>
    <Route path="/privacidade"><InfoPage kind="privacidade" /></Route>
    <Route path="/avaliacoes" component={Reviews} />
    <Route path="/404" component={NotFound} />
    <Route component={NotFound} />
  </Switch>;
}

export default function App() {
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster /><Router /></TooltipProvider></ThemeProvider></ErrorBoundary>;
}
