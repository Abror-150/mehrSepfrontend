 import { useState, useMemo } from 'react';
 import { Search } from 'lucide-react';
 import { useLanguage } from '@/contexts/LanguageContext';
 import { Layout } from '@/components/layout/Layout';
 import { ProductCard } from '@/components/ProductCard';
 import { Input } from '@/components/ui/input';
 import { products, productTranslations } from '@/data/products';
 
 export default function Products() {
   const { language, t } = useLanguage();
   const [searchQuery, setSearchQuery] = useState('');
 
   const filteredProducts = useMemo(() => {
     if (!searchQuery.trim()) return products;
 
     const query = searchQuery.toLowerCase();
     const translations = productTranslations[language];
 
     return products.filter((product) => {
       const name = (translations[product.nameKey] || product.nameKey).toLowerCase();
       const description = (translations[product.descriptionKey] || product.descriptionKey).toLowerCase();
       return name.includes(query) || description.includes(query);
     });
   }, [searchQuery, language]);
 
   return (
     <Layout>
       <section className="py-12 md:py-20">
         <div className="container mx-auto px-4">
           {/* Header */}
           <div className="text-center mb-12">
             <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 animate-fade-up">
               {t('products.title')}
             </h1>
             <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
               {t('products.subtitle')}
             </p>
           </div>
 
           {/* Search */}
           <div className="max-w-md mx-auto mb-12 animate-fade-up" style={{ animationDelay: '0.2s' }}>
             <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
               <Input
                 type="search"
                 placeholder={t('products.search')}
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="pl-10"
               />
             </div>
           </div>
 
           {/* Products Grid */}
           {filteredProducts.length > 0 ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
               {filteredProducts.map((product, index) => (
                 <div key={product.id} style={{ animationDelay: `${index * 0.05}s` }}>
                   <ProductCard product={product} />
                 </div>
               ))}
             </div>
           ) : (
             <div className="text-center py-20">
               <p className="text-muted-foreground text-lg">{t('products.noResults')}</p>
             </div>
           )}
         </div>
       </section>
     </Layout>
   );
 }