 import { useState } from 'react';
 import { useParams, Link } from 'react-router-dom';
 import { Minus, Plus, ShoppingCart, ArrowLeft, Check } from 'lucide-react';
 import { useLanguage } from '@/contexts/LanguageContext';
 import { useCart } from '@/contexts/CartContext';
 import { Layout } from '@/components/layout/Layout';
 import { Button } from '@/components/ui/button';
 import { products, productTranslations } from '@/data/products';
 import { getProductImage } from '@/lib/productImages';
 import { toast } from 'sonner';
 
 export default function ProductDetail() {
   const { id } = useParams<{ id: string }>();
   const { language, t } = useLanguage();
   const { addItem } = useCart();
   const [quantity, setQuantity] = useState(1);
 
   const product = products.find((p) => p.id === id);
 
   if (!product) {
     return (
       <Layout>
         <div className="container mx-auto px-4 py-20 text-center">
           <h1 className="font-serif text-3xl font-bold mb-4">Mahsulot topilmadi</h1>
           <Button asChild>
             <Link to="/products">{t('nav.products')}</Link>
           </Button>
         </div>
       </Layout>
     );
   }
 
   const translations = productTranslations[language];
   const name = translations[product.nameKey] || product.nameKey;
   const description = translations[product.descriptionKey] || product.descriptionKey;
 
   const formatPrice = (price: number) => {
     return new Intl.NumberFormat('uz-UZ').format(price) + ' so\'m';
   };
 
   const totalPrice = product.price * quantity;
 
   const handleAddToCart = () => {
     addItem(
       {
         id: product.id,
         name,
         price: product.price,
         image: getProductImage(product.image),
       },
       quantity
     );
     toast.success(t('products.addToCart'), {
       description: `${name} x ${quantity}`,
     });
   };
 
   return (
     <Layout>
       <section className="py-12 md:py-20">
         <div className="container mx-auto px-4">
           {/* Back Button */}
           <Button asChild variant="ghost" className="mb-8">
             <Link to="/products">
               <ArrowLeft className="mr-2 h-4 w-4" />
               {t('nav.products')}
             </Link>
           </Button>
 
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
             {/* Image */}
             <div className="animate-fade-up">
               <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
                 <img
                   src={getProductImage(product.image)}
                   alt={name}
                   className="h-full w-full object-cover"
                 />
               </div>
             </div>
 
             {/* Details */}
             <div className="animate-fade-up" style={{ animationDelay: '0.1s' }}>
               <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4">{name}</h1>
 
               <p className="text-2xl font-semibold text-primary mb-6">
                 {formatPrice(product.price)}
               </p>
 
               <div className="prose prose-muted mb-8">
                 <h3 className="font-serif text-xl font-semibold mb-2">{t('product.description')}</h3>
                 <p className="text-muted-foreground">{description}</p>
               </div>
 
               {/* Features */}
               <div className="mb-8">
                 <h3 className="font-serif text-xl font-semibold mb-4">{t('product.features')}</h3>
                 <div className="flex flex-wrap gap-2">
                   {product.features.map((feature) => (
                     <span
                       key={feature}
                       className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm"
                     >
                       <Check className="h-3 w-3" />
                       {feature}
                     </span>
                   ))}
                 </div>
               </div>
 
               {/* Quantity Selector */}
               <div className="mb-8">
                 <h3 className="font-serif text-xl font-semibold mb-4">{t('product.quantity')}</h3>
                 <div className="flex items-center gap-4">
                   <div className="flex items-center border rounded-lg">
                     <Button
                       variant="ghost"
                       size="icon"
                       onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                       disabled={quantity <= 1}
                     >
                       <Minus className="h-4 w-4" />
                     </Button>
                     <span className="w-12 text-center font-semibold">{quantity}</span>
                     <Button
                       variant="ghost"
                       size="icon"
                       onClick={() => setQuantity((q) => q + 1)}
                     >
                       <Plus className="h-4 w-4" />
                     </Button>
                   </div>
                   <div>
                     <p className="text-sm text-muted-foreground">{t('product.total')}:</p>
                     <p className="text-xl font-bold text-primary">{formatPrice(totalPrice)}</p>
                   </div>
                 </div>
               </div>
 
               {/* Add to Cart */}
               <Button size="lg" className="w-full md:w-auto" onClick={handleAddToCart}>
                 <ShoppingCart className="mr-2 h-5 w-5" />
                 {t('products.addToCart')}
               </Button>
             </div>
           </div>
         </div>
       </section>
     </Layout>
   );
 }