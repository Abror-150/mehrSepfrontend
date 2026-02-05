 import { useLanguage } from '@/contexts/LanguageContext';
 import { Layout } from '@/components/layout/Layout';
 import {
   Accordion,
   AccordionContent,
   AccordionItem,
   AccordionTrigger,
 } from '@/components/ui/accordion';
 
 export default function FAQ() {
   const { t } = useLanguage();
 
   const faqs = [
     { question: t('faq.q1'), answer: t('faq.a1') },
     { question: t('faq.q2'), answer: t('faq.a2') },
     { question: t('faq.q3'), answer: t('faq.a3') },
     { question: t('faq.q4'), answer: t('faq.a4') },
     { question: t('faq.q5'), answer: t('faq.a5') },
   ];
 
   return (
     <Layout>
       <section className="py-12 md:py-20">
         <div className="container mx-auto px-4 max-w-3xl">
           {/* Header */}
           <div className="text-center mb-12">
             <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 animate-fade-up">
               {t('faq.title')}
             </h1>
             <p className="text-muted-foreground text-lg animate-fade-up" style={{ animationDelay: '0.1s' }}>
               {t('faq.subtitle')}
             </p>
           </div>
 
           {/* FAQ Accordion */}
           <Accordion type="single" collapsible className="w-full animate-fade-up" style={{ animationDelay: '0.2s' }}>
             {faqs.map((faq, index) => (
               <AccordionItem key={index} value={`item-${index}`} className="border-b">
                 <AccordionTrigger className="text-left font-serif text-lg hover:text-primary">
                   {faq.question}
                 </AccordionTrigger>
                 <AccordionContent className="text-muted-foreground">
                   {faq.answer}
                 </AccordionContent>
               </AccordionItem>
             ))}
           </Accordion>
         </div>
       </section>
     </Layout>
   );
 }