import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Home, Book, Plus, Target, User, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Navbar() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Dashboard", icon: Home },
    { path: "/recipes", label: "Recipes", icon: Book },
    { path: "/log", label: "Log Food", icon: Plus },
    { path: "/habits", label: "Habits", icon: Target },
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden md:flex items-center justify-between px-6 py-4 bg-background border-b">
        <div className="flex items-center gap-8">
          <Link href="/">
            <span className="text-2xl font-bold text-primary cursor-pointer" data-testid="link-home">
              NutriGuide
            </span>
          </Link>
          <div className="flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.path;
              return (
                <Link key={item.path} href={item.path}>
                  <span
                    className={`inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer hover-elevate ${
                      isActive ? "bg-secondary text-secondary-foreground" : "hover:bg-muted"
                    }`}
                    data-testid={`link-${item.label.toLowerCase().replace(" ", "-")}`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
        <Link href="/profile">
          <Button variant="ghost" size="icon" data-testid="button-profile">
            <Avatar className="h-8 w-8">
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </Button>
        </Link>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t z-50">
        <div className="flex justify-around items-center py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;
            return (
              <Link key={item.path} href={item.path}>
                <Button
                  variant="ghost"
                  size="icon"
                  className={isActive ? "text-primary" : ""}
                  data-testid={`mobile-link-${item.label.toLowerCase().replace(" ", "-")}`}
                >
                  <Icon className="w-5 h-5" />
                </Button>
              </Link>
            );
          })}
          <Link href="/profile">
            <Button variant="ghost" size="icon" data-testid="mobile-button-profile">
              <User className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </nav>
    </>
  );
}
