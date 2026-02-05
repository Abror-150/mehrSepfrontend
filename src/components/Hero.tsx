 import { Link } from 'react-router-dom';
 import { ArrowRight, Sparkles } from 'lucide-react';
 import { useLanguage } from '@/contexts/LanguageContext';
 import { Button } from '@/components/ui/button';
 import heroBg from '@/assets/hero-bg.jpg';
 
 export function Hero() {
   const { t } = useLanguage();
 
   return (
     <section className="relative min-h-[90vh] flex items-center overflow-hidden">
       {/* Background Image */}
       <div className="absolute inset-0">
         <img
           src={heroBg}
           alt="Sewing workshop"
           className="h-full w-full object-cover"
         />
         <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
       </div>
 
       {/* Content */}
       <div className="container relative mx-auto px-4 py-20">
         <div className="max-w-2xl">
           {/* Badge */}
           <div className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm text-accent-foreground mb-6 animate-fade-up">
             <Sparkles className="h-4 w-4 text-primary" />
             <span>2024-yildan beri</span>
           </div>
 
           {/* Title */}
           <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
             {t('hero.title')}{' '}
             <span className="text-primary">{t('hero.titleHighlight')}</span>
           </h1>
 
           {/* Subtitle */}
           <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl animate-fade-up" style={{ animationDelay: '0.2s' }}>
             {t('hero.subtitle')}
           </p>
 
           {/* CTAs */}
           <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
             <Button asChild size="lg" className="group">
               <Link to="/products">
                 {t('hero.cta')}
                 <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
               </Link>
             </Button>
             <Button asChild variant="outline" size="lg">
               <Link to="/contact">{t('hero.contact')}</Link>
             </Button>
           </div>
 
           {/* Stats */}
           <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-border animate-fade-up" style={{ animationDelay: '0.4s' }}>
             <div>
               <p className="font-serif text-3xl font-bold text-primary">6+</p>
               <p className="text-sm text-muted-foreground">Ustalar</p>
             </div>
             <div>
               <p className="font-serif text-3xl font-bold text-primary">100+</p>
               <p className="text-sm text-muted-foreground">Mamnun mijozlar</p>
             </div>
             <div>
               <p className="font-serif text-3xl font-bold text-primary">4</p>
               <p className="text-sm text-muted-foreground">Xizmat turlari</p>
             </div>
           </div>
         </div>
       </div>
 
       {/* Decorative Elements */}
       <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
     </section>
   );
 }