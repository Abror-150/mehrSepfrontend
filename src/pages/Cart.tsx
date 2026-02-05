 import { useState } from 'react';
 import { Link } from 'react-router-dom';
 import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
 import { useLanguage } from '@/contexts/LanguageContext';
 import { useCart } from '@/contexts/CartContext';
 import { Layout } from '@/components/layout/Layout';
 import { Button } from '@/components/ui/button';
 import { OrderModal } from '@/components/OrderModal';
 
 export default function Cart() {
   const { t } = useLanguage();
   const { items, updateQuantity, removeItem, totalPrice } = useCart();
   const [orderModalOpen, setOrderModalOpen] = useState(false);
 
   const formatPrice = (price: number) => {
     return new Intl.NumberFormat('uz-UZ').format(price) + ' so\'m';
   };
 
   if (items.length === 0) {
     return (
       <Layout>
         <div className="container mx-auto px-4 py-20">
           <div className="text-center max-w-md mx-auto">
             <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
             <h1 className="font-serif text-3xl font-bold mb-4">{t('cart.empty')}</h1>
             <p className="text-muted-foreground mb-8">
               Savatga mahsulot qo'shing va buyurtma bering
             </p>
             <Button asChild>
               <Link to="/products">
                 {t('cart.continueShopping')}
                 <ArrowRight className="ml-2 h-4 w-4" />
               </Link>
             </Button>
           </div>
         </div>
       </Layout>
     );
   }
 
   return (
     <Layout>
       <section className="py-12 md:py-20">
         <div className="container mx-auto px-4">
           <h1 className="font-serif text-4xl font-bold mb-8 animate-fade-up">{t('cart.title')}</h1>
 
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             {/* Cart Items */}
             <div className="lg:col-span-2 space-y-4">
               {items.map((item, index) => (
                 <div
                   key={item.id}
                   className="flex gap-4 p-4 bg-card rounded-xl border animate-fade-up"
                   style={{ animationDelay: `${index * 0.05}s` }}
                 >
                   <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                     <img
                       src={item.image}
                       alt={item.name}
                       className="w-full h-full object-cover"
                     />
                   </div>
                   <div className="flex-1 min-w-0">
                     <h3 className="font-serif font-semibold truncate">{item.name}</h3>
                     <p className="text-primary font-semibold">{formatPrice(item.price)}</p>
                     <div className="flex items-center gap-4 mt-2">
                       <div className="flex items-center border rounded-lg">
                         <Button
                           variant="ghost"
                           size="icon"
                           className="h-8 w-8"
                           onClick={() => updateQuantity(item.id, item.quantity - 1)}
                         >
                           <Minus className="h-3 w-3" />
                         </Button>
                         <span className="w-8 text-center text-sm">{item.quantity}</span>
                         <Button
                           variant="ghost"
                           size="icon"
                           className="h-8 w-8"
                           onClick={() => updateQuantity(item.id, item.quantity + 1)}
                         >
                           <Plus className="h-3 w-3" />
                         </Button>
                       </div>
                       <Button
                         variant="ghost"
                         size="icon"
                         className="text-destructive hover:text-destructive"
                         onClick={() => removeItem(item.id)}
                       >
                         <Trash2 className="h-4 w-4" />
                       </Button>
                     </div>
                   </div>
                   <div className="text-right">
                     <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
                   </div>
                 </div>
               ))}
             </div>
 
             {/* Order Summary */}
             <div className="lg:col-span-1">
               <div className="bg-card rounded-xl border p-6 sticky top-24 animate-fade-up" style={{ animationDelay: '0.2s' }}>
                 <h2 className="font-serif text-xl font-bold mb-6">{t('cart.total')}</h2>
                 <div className="space-y-4 mb-6">
                   {items.map((item) => (
                     <div key={item.id} className="flex justify-between text-sm">
                       <span className="text-muted-foreground truncate mr-2">
                         {item.name} x {item.quantity}
                       </span>
                       <span>{formatPrice(item.price * item.quantity)}</span>
                     </div>
                   ))}
                 </div>
                 <div className="border-t pt-4">
                   <div className="flex justify-between items-center">
                     <span className="font-serif text-lg font-bold">{t('cart.total')}</span>
                     <span className="text-2xl font-bold text-primary">{formatPrice(totalPrice)}</span>
                   </div>
                 </div>
                 <Button
                   size="lg"
                   className="w-full mt-6"
                   onClick={() => setOrderModalOpen(true)}
                 >
                   {t('cart.checkout')}
                 </Button>
                 <Button asChild variant="outline" className="w-full mt-3">
                   <Link to="/products">{t('cart.continueShopping')}</Link>
                 </Button>
               </div>
             </div>
           </div>
         </div>
       </section>
 
       <OrderModal open={orderModalOpen} onOpenChange={setOrderModalOpen} />
     </Layout>
   );
 }