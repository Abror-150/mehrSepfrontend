 import { Users, Scissors, Heart, Award } from 'lucide-react';
 import { useLanguage } from '@/contexts/LanguageContext';
 import { Layout } from '@/components/layout/Layout';
 import { getProductImage } from '@/lib/productImages';
 
 export default function About() {
   const { t } = useLanguage();
 
   const team = [
     { icon: Scissors, text: t('about.worker1') },
     { icon: Scissors, text: t('about.worker2') },
     { icon: Scissors, text: t('about.worker3') },
     { icon: Heart, text: t('about.owner') },
   ];
 
   const services = [
     { icon: Award, text: t('about.service1') },
     { icon: Award, text: t('about.service2') },
     { icon: Award, text: t('about.service3') },
     { icon: Award, text: t('about.service4') },
   ];
 
   return (
     <Layout>
       <section className="py-12 md:py-20">
         <div className="container mx-auto px-4">
           {/* Hero */}
           <div className="text-center mb-16">
             <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 animate-fade-up">
               {t('about.title')}
             </h1>
             <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
               {t('about.subtitle')}
             </p>
           </div>
 
           {/* Story */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
             <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
               <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                 <img
                   src={getProductImage('bridal-dress')}
                   alt="Our workshop"
                   className="w-full h-full object-cover"
                 />
               </div>
             </div>
             <div className="animate-fade-up" style={{ animationDelay: '0.3s' }}>
               <h2 className="font-serif text-3xl font-bold mb-6">Bizning hikoyamiz</h2>
               <p className="text-muted-foreground text-lg mb-6">
                 {t('about.story')}
               </p>
               <p className="text-muted-foreground">
                 {t('about.process')}
               </p>
             </div>
           </div>
 
           {/* Team */}
           <div className="mb-20">
             <h2 className="font-serif text-3xl font-bold text-center mb-12 animate-fade-up">
               {t('about.team')}
             </h2>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               {team.map((member, index) => (
                 <div
                   key={index}
                   className="bg-card rounded-xl p-6 border text-center animate-fade-up hover:shadow-lg transition-shadow"
                   style={{ animationDelay: `${0.1 * index}s` }}
                 >
                   <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                     <member.icon className="h-8 w-8 text-primary" />
                   </div>
                   <p className="font-medium">{member.text}</p>
                 </div>
               ))}
             </div>
           </div>
 
           {/* Services */}
           <div className="bg-muted/30 rounded-3xl p-8 md:p-12">
             <h2 className="font-serif text-3xl font-bold text-center mb-12 animate-fade-up">
               {t('about.services')}
             </h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {services.map((service, index) => (
                 <div
                   key={index}
                   className="flex items-center gap-4 bg-card rounded-xl p-6 border animate-fade-up"
                   style={{ animationDelay: `${0.1 * index}s` }}
                 >
                   <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                     <service.icon className="h-6 w-6 text-primary" />
                   </div>
                   <p className="font-medium">{service.text}</p>
                 </div>
               ))}
             </div>
           </div>
         </div>
       </section>
     </Layout>
   );
 }