 import { Phone, MapPin, Clock, Send } from 'lucide-react';
 import { useForm } from 'react-hook-form';
 import { zodResolver } from '@hookform/resolvers/zod';
 import * as z from 'zod';
 import { useLanguage } from '@/contexts/LanguageContext';
 import { Layout } from '@/components/layout/Layout';
 import {
   Form,
   FormControl,
   FormField,
   FormItem,
   FormLabel,
   FormMessage,
 } from '@/components/ui/form';
 import { Input } from '@/components/ui/input';
 import { Textarea } from '@/components/ui/textarea';
 import { Button } from '@/components/ui/button';
 import { toast } from 'sonner';
 
 const formSchema = z.object({
   name: z.string().min(2, 'Ism kamida 2 ta belgidan iborat bo\'lishi kerak'),
   email: z.string().email('Email manzilini to\'g\'ri kiriting'),
   message: z.string().min(10, 'Xabar kamida 10 ta belgidan iborat bo\'lishi kerak'),
 });
 
 type FormData = z.infer<typeof formSchema>;
 
 export default function Contact() {
   const { t } = useLanguage();
 
   const form = useForm<FormData>({
     resolver: zodResolver(formSchema),
     defaultValues: {
       name: '',
       email: '',
       message: '',
     },
   });
 
   const onSubmit = (data: FormData) => {
     console.log('Contact form submitted:', data);
     toast.success('Xabaringiz yuborildi!', {
       description: 'Tez orada siz bilan bog\'lanamiz.',
     });
     form.reset();
   };
 
   const contactInfo = [
     {
       icon: Phone,
       label: t('contact.phone'),
       value: '+998 90 123 45 67',
     },
     {
       icon: MapPin,
       label: t('contact.address'),
       value: 'Toshkent, O\'zbekiston',
     },
     {
       icon: Clock,
       label: t('contact.hours'),
       value: t('contact.hoursValue'),
     },
   ];
 
   return (
     <Layout>
       <section className="py-12 md:py-20">
         <div className="container mx-auto px-4">
           {/* Header */}
           <div className="text-center mb-16">
             <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 animate-fade-up">
               {t('contact.title')}
             </h1>
             <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
               {t('contact.subtitle')}
             </p>
           </div>
 
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
             {/* Contact Info */}
             <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
               <div className="space-y-6">
                 {contactInfo.map((info, index) => (
                   <div
                     key={index}
                     className="flex items-center gap-4 p-6 bg-card rounded-xl border"
                   >
                     <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                       <info.icon className="h-6 w-6 text-primary" />
                     </div>
                     <div>
                       <p className="text-sm text-muted-foreground">{info.label}</p>
                       <p className="font-semibold">{info.value}</p>
                     </div>
                   </div>
                 ))}
               </div>
 
               {/* Map placeholder */}
               <div className="mt-6 aspect-video bg-muted rounded-xl flex items-center justify-center">
                 <MapPin className="h-12 w-12 text-muted-foreground" />
               </div>
             </div>
 
             {/* Contact Form */}
             <div className="animate-fade-up" style={{ animationDelay: '0.3s' }}>
               <div className="bg-card rounded-xl border p-8">
                 <h2 className="font-serif text-2xl font-bold mb-6">{t('contact.message')}</h2>
                 <Form {...form}>
                   <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                     <FormField
                       control={form.control}
                       name="name"
                       render={({ field }) => (
                         <FormItem>
                           <FormLabel>{t('contact.name')}</FormLabel>
                           <FormControl>
                             <Input placeholder="Ismingizni kiriting" {...field} />
                           </FormControl>
                           <FormMessage />
                         </FormItem>
                       )}
                     />
 
                     <FormField
                       control={form.control}
                       name="email"
                       render={({ field }) => (
                         <FormItem>
                           <FormLabel>{t('contact.email')}</FormLabel>
                           <FormControl>
                             <Input
                               type="email"
                               placeholder="email@example.com"
                               {...field}
                             />
                           </FormControl>
                           <FormMessage />
                         </FormItem>
                       )}
                     />
 
                     <FormField
                       control={form.control}
                       name="message"
                       render={({ field }) => (
                         <FormItem>
                           <FormLabel>{t('contact.messageText')}</FormLabel>
                           <FormControl>
                             <Textarea
                               placeholder="Xabaringizni kiriting..."
                               rows={5}
                               {...field}
                             />
                           </FormControl>
                           <FormMessage />
                         </FormItem>
                       )}
                     />
 
                     <Button type="submit" className="w-full" size="lg">
                       <Send className="mr-2 h-4 w-4" />
                       {t('contact.send')}
                     </Button>
                   </form>
                 </Form>
               </div>
             </div>
           </div>
         </div>
       </section>
     </Layout>
   );
 }