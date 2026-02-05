 import { Link } from 'react-router-dom';
 import { ShoppingCart, Eye } from 'lucide-react';
 import { Product, productTranslations } from '@/data/products';
 import { useLanguage } from '@/contexts/LanguageContext';
 import { useCart } from '@/contexts/CartContext';
 import { Button } from '@/components/ui/button';
 import { Card, CardContent } from '@/components/ui/card';
 import { getProductImage } from '@/lib/productImages';
 import { toast } from 'sonner';
 
 interface ProductCardProps {
   product: Product;
 }
 
 export function ProductCard({ product }: ProductCardProps) {
   const { language, t } = useLanguage();
   const { addItem } = useCart();
 
   const translations = productTranslations[language];
   const name = translations[product.nameKey] || product.nameKey;
   const description = translations[product.descriptionKey] || product.descriptionKey;
 
   const formatPrice = (price: number) => {
     return new Intl.NumberFormat('uz-UZ').format(price) + ' so\'m';
   };
 
   const handleAddToCart = (e: React.MouseEvent) => {
     e.preventDefault();
     e.stopPropagation();
     addItem({
       id: product.id,
       name,
       price: product.price,
       image: getProductImage(product.image),
     });
     toast.success(t('products.addToCart'), {
       description: name,
     });
   };
 
   return (
     <Card className="group overflow-hidden border-border/50 bg-card hover:shadow-lg transition-all duration-300 animate-fade-up">
       <Link to={`/products/${product.id}`}>
         <div className="relative aspect-square overflow-hidden">
           <img
             src={getProductImage(product.image)}
             alt={name}
             className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
           <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
             <Button
               size="sm"
               className="flex-1"
               onClick={handleAddToCart}
             >
               <ShoppingCart className="h-4 w-4 mr-2" />
               {t('products.addToCart')}
             </Button>
             <Button size="sm" variant="secondary">
               <Eye className="h-4 w-4" />
             </Button>
           </div>
         </div>
         <CardContent className="p-4">
           <h3 className="font-serif text-lg font-semibold line-clamp-1 group-hover:text-primary transition-colors">
             {name}
           </h3>
           <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
             {description}
           </p>
           <p className="text-lg font-semibold text-primary mt-3">
             {formatPrice(product.price)}
           </p>
         </CardContent>
       </Link>
     </Card>
   );
 }