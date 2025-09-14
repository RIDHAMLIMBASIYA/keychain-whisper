import { useState } from "react";
import { Shield, Key, Mail, Inbox, Settings, Moon, Sun, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Layout({ children, currentPage, onPageChange }: LayoutProps) {
  const [darkMode, setDarkMode] = useState(false);
  const isMobile = useIsMobile();

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  const navigation = [
    { id: "demo", label: "Demo Info", icon: Shield },
    { id: "compose", label: "Compose", icon: Mail },
    { id: "inbox", label: "Inbox", icon: Inbox },
    { id: "keys", label: "Key Manager", icon: Key },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const NavContent = () => (
    <nav className="space-y-2">
      {navigation.map(({ id, label, icon: Icon }) => (
        <Button
          key={id}
          variant={currentPage === id ? "default" : "ghost"}
          className="w-full justify-start"
          onClick={() => onPageChange(id)}
        >
          <Icon className="mr-2 h-4 w-4" />
          {label}
        </Button>
      ))}
    </nav>
  );

  if (isMobile) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-64">
                  <div className="py-4">
                    <div className="mb-6">
                      <div className="flex items-center space-x-2">
                        <Shield className="h-6 w-6 text-primary" />
                        <span className="text-lg font-semibold">SecureMail</span>
                      </div>
                    </div>
                    <NavContent />
                  </div>
                </SheetContent>
              </Sheet>
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold">SecureMail</span>
            </div>
            <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
        </header>
        <main className="p-4">{children}</main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="w-64 border-r bg-card">
        <div className="p-6">
          <div className="mb-8">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">SecureMail</span>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              End-to-End Encryption Platform
            </p>
          </div>
          <NavContent />
        </div>
        <div className="absolute bottom-6 left-6">
          <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}