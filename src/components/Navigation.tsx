'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { 
  Activity, 
  Dumbbell, 
  Target, 
  TrendingUp, 
  User, 
  Menu, 
  Home,
  BookOpen,
  BarChart3,
  Settings,
  Moon,
  Sun
} from 'lucide-react';
import { useTheme } from 'next-themes';

const navigationItems = [
  {
    name: 'Home',
    href: '/',
    icon: Home,
    description: 'Welcome to FitTracker'
  },
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: Activity,
    description: 'Overview of your fitness metrics'
  },
  {
    name: 'Workouts',
    href: '/workouts',
    icon: Dumbbell,
    description: 'Track and log your workouts'
  },
  {
    name: 'Exercises',
    href: '/exercises',
    icon: BookOpen,
    description: 'Browse exercise library'
  },
  {
    name: 'Progress',
    href: '/progress',
    icon: TrendingUp,
    description: 'View your fitness progress'
  },
  {
    name: 'Goals',
    href: '/goals',
    icon: Target,
    description: 'Set and track your goals'
  },
  {
    name: 'Profile',
    href: '/profile',
    icon: User,
    description: 'Manage your profile and settings'
  }
];

function Navigation() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  const ThemeToggle = () => (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="h-9 w-9"
    >
      <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );

  const NavigationContent = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={`flex ${mobile ? 'flex-col space-y-2' : 'items-center space-x-1'}`}>
      {navigationItems.map((item) => {
        const Icon = item.icon;
        const active = isActive(item.href);
        
        return (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => mobile && setIsOpen(false)}
            className={`
              flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors
              ${active 
                ? 'bg-primary text-primary-foreground' 
                : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              }
              ${mobile ? 'w-full justify-start' : ''}
            `}
          >
            <Icon className="h-4 w-4" />
            <span className={mobile ? '' : 'hidden lg:inline-block'}>
              {item.name}
            </span>
            {active && !mobile && (
              <Badge variant="secondary" className="ml-auto">
                Active
              </Badge>
            )}
          </Link>
        );
      })}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Activity className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="hidden font-bold sm:inline-block">
            FitTracker
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex">
          <NavigationContent />
        </nav>

        {/* Right side actions */}
        <div className="flex items-center space-x-2">
          <ThemeToggle />
          
          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4">
                <div className="flex items-center space-x-2 pb-4 border-b">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                    <Activity className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <span className="font-bold">FitTracker</span>
                </div>
                
                <nav className="flex flex-col space-y-2">
                  {navigationItems.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.href);
                    
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`
                          flex flex-col items-start gap-1 p-3 rounded-lg border transition-colors
                          ${active 
                            ? 'bg-primary text-primary-foreground border-primary' 
                            : 'hover:bg-accent border-border'
                          }
                        `}
                      >
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4" />
                          <span className="font-medium">{item.name}</span>
                          {active && (
                            <Badge variant="secondary" className="ml-auto">
                              Active
                            </Badge>
                          )}
                        </div>
                        <p className={`text-xs ${active ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                          {item.description}
                        </p>
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export default Navigation;