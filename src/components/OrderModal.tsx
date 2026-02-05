 import { useState } from 'react';
 import { useForm } from 'react-hook-form';
 import { zodResolver } from '@hookform/resolvers/zod';
 import * as z from 'zod';
import { CheckCircle2 } from 'lucide-react';
 import { useLanguage } from '@/contexts/LanguageContext';
 import { useCart } from '@/contexts/CartContext';
 import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
 } from '@/components/ui/dialog';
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
 import { Checkbox } from '@/components/ui/checkbox';
 import { Button } from '@/components/ui/button';
 
 const formSchema = z.object({
   fullName: z.string().min(2, 'Ism kamida 2 ta belgidan iborat bo\'lishi kerak'),
   phone: z.string().min(9, 'Telefon raqamini kiriting'),
   address: z.string().min(5, 'Manzilni kiriting'),
   agreement: z.boolean().refine((val) => val === true, 'Shartlarga rozilik majburiy'),
 });
 
 type FormData = z.infer<typeof formSchema>;
 
 interface OrderModalProps {
   open: boolean;
   onOpenChange: (open: boolean) => void;
 }
 
 export function OrderModal({ open, onOpenChange }: OrderModalProps) {
   const { t } = useLanguage();
   const { clearCart, totalPrice, items } = useCart();
   const [success, setSuccess] = useState(false);
 
   const form = useForm<FormData>({
     resolver: zodResolver(formSchema),
     defaultValues: {
       fullName: '',
       phone: '',
       address: '',
       agreement: false,
     },
   });
 
   const formatPrice = (price: number) => {
     return new Intl.NumberFormat('uz-UZ').format(price) + ' so\'m';
   };
 
   const onSubmit = (data: FormData) => {
     console.log('Order submitted:', { ...data, items, totalPrice });
     setSuccess(true);
     clearCart();
   };
 
   const handleClose = () => {
     onOpenChange(false);
     if (success) {
       setSuccess(false);
       form.reset();
     }
   };
 
   return (
     <Dialog open={open} onOpenChange={handleClose}>
       <DialogContent className="sm:max-w-[500px]">
         {success ? (
           <div className="text-center py-8">
            <CheckCircle2 className="h-16 w-16 text-success mx-auto mb-4" />
             <DialogTitle className="font-serif text-2xl mb-2">
               {t('order.success')}
             </DialogTitle>
             <p className="text-muted-foreground">{t('order.successMessage')}</p>
             <Button onClick={handleClose} className="mt-6">
               {t('common.close')}
             </Button>
           </div>
         ) : (
           <>
             <DialogHeader>
               <DialogTitle className="font-serif text-2xl">
                 {t('order.title')}
               </DialogTitle>
             </DialogHeader>
 
             <div className="bg-muted/50 rounded-lg p-4 mb-4">
               <p className="text-sm text-muted-foreground mb-2">{t('cart.total')}:</p>
               <p className="text-2xl font-bold text-primary">{formatPrice(totalPrice)}</p>
             </div>
 
             <Form {...form}>
               <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                 <FormField
                   control={form.control}
                   name="fullName"
                   render={({ field }) => (
                     <FormItem>
                       <FormLabel>{t('order.fullName')}</FormLabel>
                       <FormControl>
                         <Input placeholder="Ism Familiya" {...field} />
                       </FormControl>
                       <FormMessage />
                     </FormItem>
                   )}
                 />
 
                 <FormField
                   control={form.control}
                   name="phone"
                   render={({ field }) => (
                     <FormItem>
                       <FormLabel>{t('order.phone')}</FormLabel>
                       <FormControl>
                         <Input placeholder="+998 90 123 45 67" {...field} />
                       </FormControl>
                       <FormMessage />
                     </FormItem>
                   )}
                 />
 
                 <FormField
                   control={form.control}
                   name="address"
                   render={({ field }) => (
                     <FormItem>
                       <FormLabel>{t('order.address')}</FormLabel>
                       <FormControl>
                         <Textarea
                           placeholder="Shahar, ko'cha, uy raqami"
                           {...field}
                         />
                       </FormControl>
                       <FormMessage />
                     </FormItem>
                   )}
                 />
 
                 <FormField
                   control={form.control}
                   name="agreement"
                   render={({ field }) => (
                     <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                       <FormControl>
                         <Checkbox
                           checked={field.value}
                           onCheckedChange={field.onChange}
                         />
                       </FormControl>
                       <div className="space-y-1 leading-none">
                         <FormLabel className="cursor-pointer">
                           {t('order.agreement')}
                         </FormLabel>
                         <p className="text-sm text-muted-foreground">
                           {t('order.readOffer')}{' '}
                           <a
                             href="/offer"
                             target="_blank"
                             className="text-primary underline hover:text-primary/80"
                           >
                             {t('order.offer')}
                           </a>
                         </p>
                         <FormMessage />
                       </div>
                     </FormItem>
                   )}
                 />
 
                 <Button type="submit" className="w-full" size="lg">
                   {t('order.submit')}
                 </Button>
               </form>
             </Form>
           </>
         )}
       </DialogContent>
     </Dialog>
   );
 }