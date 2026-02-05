import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/Hero';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { products } from '@/data/products';
import bridalDress from '@/assets/bridal-dress.jpg';

const Index = () => {
  const { t } = useLanguage();
  const featuredProducts = products.slice(0, 3);

  return (
    <Layout>
      {/* Hero Section */}
      <Hero />

      {/* Featured Products Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              {t('products.featured')}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t('products.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, index) => (
              <div key={product.id} style={{ animationDelay: `${index * 0.1}s` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline" className="group">
              <Link to="/products">
                {t('products.viewAll')}
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
                {t('about.subtitle')}
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                {t('about.story')}
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm flex-shrink-0 mt-0.5">✓</span>
                  <span>{t('about.service1')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm flex-shrink-0 mt-0.5">✓</span>
                  <span>{t('about.service2')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm flex-shrink-0 mt-0.5">✓</span>
                  <span>{t('about.service3')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm flex-shrink-0 mt-0.5">✓</span>
                  <span>{t('about.service4')}</span>
                </li>
              </ul>
              <Button asChild className="mt-8">
                <Link to="/about">{t('nav.about')}</Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src={bridalDress}
                  alt="Our work"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-lg border">
                <p className="font-serif text-3xl font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground">Qo'l mehnati</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
