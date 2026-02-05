 import { useState } from 'react';
 import { Link, useLocation } from 'react-router-dom';
 import { Menu, X, ShoppingCart, Moon, Sun, Globe } from 'lucide-react';
 import { useLanguage, Language } from '@/contexts/LanguageContext';
 import { useTheme } from '@/contexts/ThemeContext';
 import { useCart } from '@/contexts/CartContext';
 import { Button } from '@/components/ui/button';
 import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuTrigger,
 } from '@/components/ui/dropdown-menu';
 import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
 
 const languages: { code: Language; label: string; flag: string }[] = [
   { code: 'uz', label: "O'zbek", flag: '🇺🇿' },
   { code: 'ru', label: 'Русский', flag: '🇷🇺' },
   { code: 'en', label: 'English', flag: '🇬🇧' },
 ];
 
 export function Header() {
   const { language, setLanguage, t } = useLanguage();
   const { theme, toggleTheme } = useTheme();
   const { totalItems } = useCart();
   const location = useLocation();
   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
 
   const navLinks = [
     { href: '/', label: t('nav.home') },
     { href: '/products', label: t('nav.products') },
     { href: '/about', label: t('nav.about') },
     { href: '/faq', label: t('nav.faq') },
     { href: '/contact', label: t('nav.contact') },
   ];
 
   const isActive = (href: string) => {
     if (href === '/') return location.pathname === '/';
     return location.pathname.startsWith(href);
   };
 
   return (
     <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
       <div className="container mx-auto flex h-16 items-center justify-between px-4">
         {/* Logo */}
         <Link to="/" className="flex items-center gap-2">
           <span className="font-serif text-2xl font-bold text-primary">Tikuv</span>
           <span className="font-serif text-xl text-muted-foreground">Ustaxonasi</span>
         </Link>
 
         {/* Desktop Navigation */}
         <nav className="hidden md:flex items-center gap-6">
           {navLinks.map((link) => (
             <Link
               key={link.href}
               to={link.href}
               className={`text-sm font-medium transition-colors hover:text-primary ${
                 isActive(link.href) ? 'text-primary' : 'text-muted-foreground'
               }`}
             >
               {link.label}
             </Link>
           ))}
         </nav>
 
         {/* Actions */}
         <div className="flex items-center gap-2">
           {/* Language Switcher */}
           <DropdownMenu>
             <DropdownMenuTrigger asChild>
               <Button variant="ghost" size="icon" className="hidden sm:flex">
                 <Globe className="h-5 w-5" />
               </Button>
             </DropdownMenuTrigger>
             <DropdownMenuContent align="end">
               {languages.map((lang) => (
                 <DropdownMenuItem
                   key={lang.code}
                   onClick={() => setLanguage(lang.code)}
                   className={language === lang.code ? 'bg-accent' : ''}
                 >
                   <span className="mr-2">{lang.flag}</span>
                   {lang.label}
                 </DropdownMenuItem>
               ))}
             </DropdownMenuContent>
           </DropdownMenu>
 
           {/* Theme Toggle */}
           <Button variant="ghost" size="icon" onClick={toggleTheme}>
             {theme === 'light' ? (
               <Moon className="h-5 w-5" />
             ) : (
               <Sun className="h-5 w-5" />
             )}
           </Button>
 
           {/* Cart */}
           <Link to="/cart">
             <Button variant="ghost" size="icon" className="relative">
               <ShoppingCart className="h-5 w-5" />
               {totalItems > 0 && (
                 <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-xs font-medium text-primary-foreground flex items-center justify-center">
                   {totalItems}
                 </span>
               )}
             </Button>
           </Link>
 
           {/* Mobile Menu */}
           <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
             <SheetTrigger asChild className="md:hidden">
               <Button variant="ghost" size="icon">
                 <Menu className="h-5 w-5" />
               </Button>
             </SheetTrigger>
             <SheetContent side="right" className="w-[300px] sm:w-[400px]">
               <nav className="flex flex-col gap-4 mt-8">
                 {navLinks.map((link) => (
                   <Link
                     key={link.href}
                     to={link.href}
                     onClick={() => setMobileMenuOpen(false)}
                     className={`text-lg font-medium transition-colors hover:text-primary p-2 ${
                       isActive(link.href) ? 'text-primary bg-accent rounded-md' : 'text-foreground'
                     }`}
                   >
                     {link.label}
                   </Link>
                 ))}
                 <div className="border-t pt-4 mt-4">
                   <p className="text-sm text-muted-foreground mb-2">Til / Язык / Language</p>
                   <div className="flex gap-2">
                     {languages.map((lang) => (
                       <Button
                         key={lang.code}
                         variant={language === lang.code ? 'default' : 'outline'}
                         size="sm"
                         onClick={() => setLanguage(lang.code)}
                       >
                         {lang.flag}
                       </Button>
                     ))}
                   </div>
                 </div>
               </nav>
             </SheetContent>
           </Sheet>
         </div>
       </div>
     </header>
   );
 }