 import { useLanguage } from '@/contexts/LanguageContext';
 import { Layout } from '@/components/layout/Layout';
 
 export default function Offer() {
   const { language } = useLanguage();
 
   const content = {
     uz: {
       title: 'Ommaviy taklif (Oferta)',
       sections: [
         {
           heading: '1. Umumiy qoidalar',
           text: 'Ushbu hujjat tikuv ustaxonasi xizmatlari haqidagi ommaviy taklifdir. Saytda buyurtma berish orqali siz ushbu shartlarga rozilik bildirasiz.',
         },
         {
           heading: '2. Xizmatlar',
           text: 'Ustaxona to\'y pardalari, ko\'rpalari, yostiqlari, liboslar va boshqa tikuv buyurtmalarini bajaradi. Barcha mahsulotlar mijozning matosi asosida tayyorlanadi.',
         },
         {
           heading: '3. Buyurtma berish',
           text: 'Buyurtma berish uchun mahsulotni savatga qo\'shing va buyurtma formasini to\'ldiring. Biz siz bilan bog\'lanib, tafsilotlarni aniqlashtramiz.',
         },
         {
           heading: '4. To\'lov',
           text: 'To\'lov buyurtmani qabul qilgandan keyin amalga oshiriladi. Narx mahsulot turiga va murakkabligiga qarab belgilanadi.',
         },
         {
           heading: '5. Yetkazib berish',
           text: 'Buyurtmalarni ustaxonadan olib ketish mumkin. Yetkazib berish xizmati alohida muhokama qilinadi.',
         },
       ],
     },
     ru: {
       title: 'Публичная оферта',
       sections: [
         {
           heading: '1. Общие положения',
           text: 'Данный документ является публичной офертой на услуги швейной мастерской. Оформляя заказ на сайте, вы соглашаетесь с данными условиями.',
         },
         {
           heading: '2. Услуги',
           text: 'Мастерская выполняет пошив свадебных штор, одеял, подушек, платьев и других изделий. Все изделия изготавливаются из ткани заказчика.',
         },
         {
           heading: '3. Оформление заказа',
           text: 'Для оформления заказа добавьте товар в корзину и заполните форму заказа. Мы свяжемся с вами для уточнения деталей.',
         },
         {
           heading: '4. Оплата',
           text: 'Оплата производится после принятия заказа. Цена зависит от типа изделия и сложности работы.',
         },
         {
           heading: '5. Доставка',
           text: 'Заказы можно забрать из мастерской. Услуга доставки обсуждается отдельно.',
         },
       ],
     },
     en: {
       title: 'Public Offer Agreement',
       sections: [
         {
           heading: '1. General Terms',
           text: 'This document is a public offer for sewing workshop services. By placing an order on the website, you agree to these terms.',
         },
         {
           heading: '2. Services',
           text: 'The workshop produces bridal curtains, blankets, pillows, dresses, and other sewing orders. All products are made from customer-provided fabric.',
         },
         {
           heading: '3. Ordering',
           text: 'To place an order, add the product to your cart and fill out the order form. We will contact you to confirm the details.',
         },
         {
           heading: '4. Payment',
           text: 'Payment is made after the order is accepted. Price depends on product type and complexity.',
         },
         {
           heading: '5. Delivery',
           text: 'Orders can be picked up from the workshop. Delivery service is discussed separately.',
         },
       ],
     },
   };
 
   const { title, sections } = content[language];
 
   return (
     <Layout>
       <section className="py-12 md:py-20">
         <div className="container mx-auto px-4 max-w-3xl">
           <h1 className="font-serif text-4xl font-bold mb-8 animate-fade-up">{title}</h1>
           <div className="space-y-8">
             {sections.map((section, index) => (
               <div key={index} className="animate-fade-up" style={{ animationDelay: `${0.1 * index}s` }}>
                 <h2 className="font-serif text-xl font-semibold mb-2">{section.heading}</h2>
                 <p className="text-muted-foreground">{section.text}</p>
               </div>
             ))}
           </div>
         </div>
       </section>
     </Layout>
   );
 }