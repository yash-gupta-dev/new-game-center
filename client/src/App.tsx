import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import GamePage from "@/pages/GamePage";
import Login from "@/pages/Login";
import Admin from "@/pages/Admin";

// Layout wrapper for pages that need Sidebar/Header
function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <Sidebar />
      <Header />
      <main className="lg:pl-64 pl-20 pt-20 px-4 md:px-8 transition-all duration-300">
        {children}
      </main>
    </div>
  );
}

function Router() {
  const [location] = useLocation();
  
  // Routes without layout (like Login)
  if (location === "/login" || location === "/register") {
    return (
      <Switch>
        <Route path="/login" component={Login} />
        <Route path="/register" component={Login} />
      </Switch>
    );
  }

  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/game/:id" component={GamePage} />
        <Route path="/new" component={Home} />
        <Route path="/trending" component={Home} />
        <Route path="/categories" component={Home} />
        <Route path="/admin" component={Admin} />
        
        {/* Fallback to 404 */}
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <Router />
    </QueryClientProvider>
  );
}

export default App;
