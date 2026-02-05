 import { Link } from 'react-router-dom';
 import { Phone, MapPin, Clock, Instagram, Facebook, Send } from 'lucide-react';
 import { useLanguage } from '@/contexts/LanguageContext';
 
 export function Footer() {
   const { t } = useLanguage();
 
   return (
     <footer className="bg-card border-t">
       <div className="container mx-auto px-4 py-12">
         <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
           {/* Brand */}
           <div className="md:col-span-1">
             <Link to="/" className="flex items-center gap-2 mb-4">
               <span className="font-serif text-2xl font-bold text-primary">Tikuv</span>
               <span className="font-serif text-xl text-muted-foreground">Ustaxonasi</span>
             </Link>
             <p className="text-sm text-muted-foreground">
               {t('footer.description')}
             </p>
           </div>
 
           {/* Quick Links */}
           <div>
             <h4 className="font-serif text-lg font-semibold mb-4">{t('nav.home')}</h4>
             <ul className="space-y-2">
               <li>
                 <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                   {t('nav.home')}
                 </Link>
               </li>
               <li>
                 <Link to="/products" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                   {t('nav.products')}
                 </Link>
               </li>
               <li>
                 <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                   {t('nav.about')}
                 </Link>
               </li>
               <li>
                 <Link to="/faq" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                   {t('nav.faq')}
                 </Link>
               </li>
             </ul>
           </div>
 
           {/* Contact */}
           <div>
             <h4 className="font-serif text-lg font-semibold mb-4">{t('nav.contact')}</h4>
             <ul className="space-y-3">
               <li className="flex items-center gap-2 text-sm text-muted-foreground">
                 <Phone className="h-4 w-4 text-primary" />
                 +998 90 123 45 67
               </li>
               <li className="flex items-center gap-2 text-sm text-muted-foreground">
                 <MapPin className="h-4 w-4 text-primary" />
                 Toshkent, O'zbekiston
               </li>
               <li className="flex items-center gap-2 text-sm text-muted-foreground">
                 <Clock className="h-4 w-4 text-primary" />
                 {t('contact.hoursValue')}
               </li>
             </ul>
           </div>
 
           {/* Social */}
           <div>
             <h4 className="font-serif text-lg font-semibold mb-4">Ijtimoiy tarmoqlar</h4>
             <div className="flex gap-3">
               <a
                 href="#"
                 className="h-10 w-10 rounded-full bg-accent flex items-center justify-center text-accent-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
               >
                 <Instagram className="h-5 w-5" />
               </a>
               <a
                 href="#"
                 className="h-10 w-10 rounded-full bg-accent flex items-center justify-center text-accent-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
               >
                 <Facebook className="h-5 w-5" />
               </a>
               <a
                 href="#"
                 className="h-10 w-10 rounded-full bg-accent flex items-center justify-center text-accent-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
               >
                 <Send className="h-5 w-5" />
               </a>
             </div>
           </div>
         </div>
 
         <div className="border-t mt-8 pt-8 text-center">
           <p className="text-sm text-muted-foreground">
             © 2024 Tikuv Ustaxonasi. {t('footer.rights')}.
           </p>
         </div>
       </div>
     </footer>
   );
 }