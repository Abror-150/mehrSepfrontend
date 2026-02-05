 import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
 
 export type Language = 'uz' | 'ru' | 'en';
 
 interface LanguageContextType {
   language: Language;
   setLanguage: (lang: Language) => void;
   t: (key: string) => string;
 }
 
 const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
 
 const translations: Record<Language, Record<string, string>> = {
   uz: {
     // Navigation
     'nav.home': 'Bosh sahifa',
     'nav.products': 'Mahsulotlar',
     'nav.about': 'Biz haqimizda',
     'nav.faq': 'Savol-javob',
     'nav.contact': 'Aloqa',
     'nav.cart': 'Savat',
     
     // Hero
     'hero.title': 'Kelin-kuyov uchun',
     'hero.titleHighlight': 'To\'qimachilik Ustaxonasi',
     'hero.subtitle': 'Biz to\'y marosimlari uchun maxsus pardalar, ko\'rpalar, yostiqlar va liboslarni tayyorlaymiz. Har bir buyurtma sizning xohishingizga ko\'ra tayyorlanadi.',
     'hero.cta': 'Mahsulotlarni ko\'rish',
     'hero.contact': 'Bog\'lanish',
     
     // Products
     'products.title': 'Bizning Mahsulotlarimiz',
     'products.subtitle': 'Yuqori sifatli to\'y to\'qimachiligi va maxsus tikuv buyurtmalari',
     'products.search': 'Mahsulotlarni qidirish...',
     'products.viewAll': 'Barcha mahsulotlarni ko\'rish',
     'products.featured': 'Tanlangan Mahsulotlar',
     'products.noResults': 'Mahsulotlar topilmadi',
     'products.addToCart': 'Savatga qo\'shish',
     'products.viewDetails': 'Batafsil ko\'rish',
     
     // Product Detail
     'product.quantity': 'Miqdor',
     'product.price': 'Narx',
     'product.total': 'Jami',
     'product.description': 'Tavsif',
     'product.features': 'Xususiyatlar',
     
     // Cart
     'cart.title': 'Savat',
     'cart.empty': 'Savat bo\'sh',
     'cart.total': 'Jami',
     'cart.checkout': 'Buyurtma berish',
     'cart.remove': 'O\'chirish',
     'cart.continueShopping': 'Xaridni davom ettirish',
     
     // Order Modal
     'order.title': 'Buyurtmani rasmiylashtirish',
     'order.fullName': 'To\'liq ism',
     'order.phone': 'Telefon raqam',
     'order.address': 'Manzil',
     'order.agreement': 'Shartlarga roziman',
     'order.readOffer': 'Iltimos, taklifnomani o\'qing',
     'order.offer': 'taklif',
     'order.submit': 'Buyurtmani tasdiqlash',
     'order.success': 'Buyurtmangiz qabul qilindi!',
     'order.successMessage': 'Tez orada siz bilan bog\'lanamiz.',
     
     // About
     'about.title': 'Biz Haqimizda',
     'about.subtitle': 'Qo\'l mehnati bilan yaratilgan go\'zallik',
     'about.story': 'Ustaxonamiz 2024-yilda qizlarga tikuvchilik ko\'nikmalarini o\'rgatish maqsadida tashkil etilgan. Bugungi kunda bizda 6 nafar mohir usta ishlaydi.',
     'about.team': 'Jamoamiz',
     'about.worker1': '2 usta pardalar tikadi',
     'about.worker2': '2 usta ko\'rpalar va yostiqlar tikadi',
     'about.worker3': '2 usta ko\'rpalarni chimadi',
     'about.owner': 'Egasi liboslar va bezaklarni loyihalaydi va tikadi',
     'about.services': 'Xizmatlarimiz',
     'about.service1': 'To\'y pardalari, ko\'rpalari, yostiqlari',
     'about.service2': 'Kelin ko\'ylaklari va bezaklar',
     'about.service3': 'Maktab va bolalar bog\'chasi uchun to\'qimalar',
     'about.service4': 'Maxsus tikuv buyurtmalari',
     'about.process': 'Mijozlarimiz o\'z matosini keltiradi, biz esa ularning xohishiga ko\'ra mahsulotlarni tayyorlaymiz.',
     
     // FAQ
     'faq.title': 'Tez-tez so\'raladigan savollar',
     'faq.subtitle': 'Savolaringizga javoblar',
     'faq.q1': 'Buyurtma qanday beriladi?',
     'faq.a1': 'Mahsulotni savatga qo\'shing va buyurtma berish tugmasini bosing. Keyin kontakt ma\'lumotlaringizni kiriting va biz siz bilan bog\'lanamiz.',
     'faq.q2': 'Matoni o\'zim keltira olamanmi?',
     'faq.a2': 'Ha, ko\'pchilik mijozlarimiz o\'z matosini keltiradi. Biz sizning xohishingizga ko\'ra mahsulotni tayyorlaymiz.',
     'faq.q3': 'Yetkazib berish mavjudmi?',
     'faq.a3': 'Hozircha biz uydan ishlaymiz. Buyurtmangizni ustaxonamizdan olib ketishingiz mumkin yoki yetkazib berishni muhokama qilishimiz mumkin.',
     'faq.q4': 'Narxlar qanday belgilanadi?',
     'faq.a4': 'Narx mahsulot turiga, o\'lchamiga va murakkabligiga qarab belgilanadi. Aniq narx uchun biz bilan bog\'laning.',
     'faq.q5': 'Qancha vaqt ketadi?',
     'faq.a5': 'Oddiy buyurtmalar 3-5 kun, murakkab buyurtmalar 7-14 kun davomida tayyorlanadi.',
     
     // Contact
     'contact.title': 'Bog\'lanish',
     'contact.subtitle': 'Savollaringiz bo\'lsa, biz bilan bog\'laning',
     'contact.phone': 'Telefon',
     'contact.address': 'Manzil',
     'contact.hours': 'Ish vaqti',
     'contact.hoursValue': 'Du-Shan: 9:00 - 18:00',
     'contact.message': 'Xabar yuborish',
     'contact.name': 'Ismingiz',
     'contact.email': 'Email',
     'contact.messageText': 'Xabaringiz',
     'contact.send': 'Yuborish',
     
     // Footer
     'footer.rights': 'Barcha huquqlar himoyalangan',
     'footer.description': 'To\'y to\'qimachiligi va maxsus tikuv buyurtmalari ustaxonasi',
     
     // Common
     'common.loading': 'Yuklanmoqda...',
     'common.error': 'Xatolik yuz berdi',
     'common.close': 'Yopish',
     'common.save': 'Saqlash',
     'common.cancel': 'Bekor qilish',
   },
   ru: {
     // Navigation
     'nav.home': 'Главная',
     'nav.products': 'Продукты',
     'nav.about': 'О нас',
     'nav.faq': 'FAQ',
     'nav.contact': 'Контакты',
     'nav.cart': 'Корзина',
     
     // Hero
     'hero.title': 'Свадебный',
     'hero.titleHighlight': 'Текстильная Мастерская',
     'hero.subtitle': 'Мы создаём эксклюзивные шторы, одеяла, подушки и платья для свадебных торжеств. Каждый заказ выполняется по вашим пожеланиям.',
     'hero.cta': 'Посмотреть продукты',
     'hero.contact': 'Связаться',
     
     // Products
     'products.title': 'Наши Продукты',
     'products.subtitle': 'Качественный свадебный текстиль и индивидуальный пошив',
     'products.search': 'Поиск продуктов...',
     'products.viewAll': 'Посмотреть все продукты',
     'products.featured': 'Избранные продукты',
     'products.noResults': 'Продукты не найдены',
     'products.addToCart': 'В корзину',
     'products.viewDetails': 'Подробнее',
     
     // Product Detail
     'product.quantity': 'Количество',
     'product.price': 'Цена',
     'product.total': 'Итого',
     'product.description': 'Описание',
     'product.features': 'Характеристики',
     
     // Cart
     'cart.title': 'Корзина',
     'cart.empty': 'Корзина пуста',
     'cart.total': 'Итого',
     'cart.checkout': 'Оформить заказ',
     'cart.remove': 'Удалить',
     'cart.continueShopping': 'Продолжить покупки',
     
     // Order Modal
     'order.title': 'Оформление заказа',
     'order.fullName': 'Полное имя',
     'order.phone': 'Номер телефона',
     'order.address': 'Адрес',
     'order.agreement': 'Я согласен с условиями',
     'order.readOffer': 'Пожалуйста, прочитайте оферту',
     'order.offer': 'оферту',
     'order.submit': 'Подтвердить заказ',
     'order.success': 'Ваш заказ принят!',
     'order.successMessage': 'Мы свяжемся с вами в ближайшее время.',
     
     // About
     'about.title': 'О Нас',
     'about.subtitle': 'Красота, созданная вручную',
     'about.story': 'Наша мастерская была основана в 2024 году с целью обучения девушек швейному мастерству. Сегодня у нас работают 6 опытных мастеров.',
     'about.team': 'Наша команда',
     'about.worker1': '2 мастера шьют шторы',
     'about.worker2': '2 мастера шьют одеяла и подушки',
     'about.worker3': '2 мастера простёгивают одеяла',
     'about.owner': 'Владелец разрабатывает и шьёт платья и украшения',
     'about.services': 'Наши услуги',
     'about.service1': 'Свадебные шторы, одеяла, подушки',
     'about.service2': 'Свадебные платья и украшения',
     'about.service3': 'Текстиль для школ и детских садов',
     'about.service4': 'Индивидуальный пошив',
     'about.process': 'Наши клиенты приносят свою ткань, а мы создаём изделия по их пожеланиям.',
     
     // FAQ
     'faq.title': 'Часто задаваемые вопросы',
     'faq.subtitle': 'Ответы на ваши вопросы',
     'faq.q1': 'Как сделать заказ?',
     'faq.a1': 'Добавьте товар в корзину и нажмите кнопку заказа. Затем введите контактные данные, и мы свяжемся с вами.',
     'faq.q2': 'Могу ли я принести свою ткань?',
     'faq.a2': 'Да, большинство наших клиентов приносят свою ткань. Мы изготовим изделие по вашим пожеланиям.',
     'faq.q3': 'Есть ли доставка?',
     'faq.a3': 'Пока мы работаем из дома. Вы можете забрать заказ из мастерской или мы можем обсудить доставку.',
     'faq.q4': 'Как формируются цены?',
     'faq.a4': 'Цена зависит от типа изделия, размера и сложности. Свяжитесь с нами для уточнения цены.',
     'faq.q5': 'Сколько времени занимает изготовление?',
     'faq.a5': 'Простые заказы выполняются за 3-5 дней, сложные — за 7-14 дней.',
     
     // Contact
     'contact.title': 'Контакты',
     'contact.subtitle': 'Свяжитесь с нами, если у вас есть вопросы',
     'contact.phone': 'Телефон',
     'contact.address': 'Адрес',
     'contact.hours': 'Время работы',
     'contact.hoursValue': 'Пн-Сб: 9:00 - 18:00',
     'contact.message': 'Отправить сообщение',
     'contact.name': 'Ваше имя',
     'contact.email': 'Email',
     'contact.messageText': 'Ваше сообщение',
     'contact.send': 'Отправить',
     
     // Footer
     'footer.rights': 'Все права защищены',
     'footer.description': 'Мастерская свадебного текстиля и индивидуального пошива',
     
     // Common
     'common.loading': 'Загрузка...',
     'common.error': 'Произошла ошибка',
     'common.close': 'Закрыть',
     'common.save': 'Сохранить',
     'common.cancel': 'Отмена',
   },
   en: {
     // Navigation
     'nav.home': 'Home',
     'nav.products': 'Products',
     'nav.about': 'About Us',
     'nav.faq': 'FAQ',
     'nav.contact': 'Contact',
     'nav.cart': 'Cart',
     
     // Hero
     'hero.title': 'Bridal',
     'hero.titleHighlight': 'Textile Workshop',
     'hero.subtitle': 'We create exclusive curtains, blankets, pillows, and dresses for wedding ceremonies. Each order is crafted according to your wishes.',
     'hero.cta': 'View Products',
     'hero.contact': 'Contact Us',
     
     // Products
     'products.title': 'Our Products',
     'products.subtitle': 'Premium bridal textiles and custom sewing orders',
     'products.search': 'Search products...',
     'products.viewAll': 'View All Products',
     'products.featured': 'Featured Products',
     'products.noResults': 'No products found',
     'products.addToCart': 'Add to Cart',
     'products.viewDetails': 'View Details',
     
     // Product Detail
     'product.quantity': 'Quantity',
     'product.price': 'Price',
     'product.total': 'Total',
     'product.description': 'Description',
     'product.features': 'Features',
     
     // Cart
     'cart.title': 'Cart',
     'cart.empty': 'Cart is empty',
     'cart.total': 'Total',
     'cart.checkout': 'Place Order',
     'cart.remove': 'Remove',
     'cart.continueShopping': 'Continue Shopping',
     
     // Order Modal
     'order.title': 'Complete Your Order',
     'order.fullName': 'Full Name',
     'order.phone': 'Phone Number',
     'order.address': 'Address',
     'order.agreement': 'I agree to the terms',
     'order.readOffer': 'Please read the offer',
     'order.offer': 'offer',
     'order.submit': 'Confirm Order',
     'order.success': 'Your order has been received!',
     'order.successMessage': 'We will contact you shortly.',
     
     // About
     'about.title': 'About Us',
     'about.subtitle': 'Beauty crafted by hand',
     'about.story': 'Our workshop was established in 2024 to teach girls sewing skills. Today, we have 6 skilled workers.',
     'about.team': 'Our Team',
     'about.worker1': '2 workers sew curtains',
     'about.worker2': '2 workers sew blankets and pillows',
     'about.worker3': '2 workers quilt blankets',
     'about.owner': 'The owner designs and sews dresses and decorations',
     'about.services': 'Our Services',
     'about.service1': 'Bridal curtains, blankets, pillows',
     'about.service2': 'Bridal dresses and decorations',
     'about.service3': 'Textiles for schools and kindergartens',
     'about.service4': 'Custom sewing orders',
     'about.process': 'Our customers bring their own fabric, and we create products according to their preferences.',
     
     // FAQ
     'faq.title': 'Frequently Asked Questions',
     'faq.subtitle': 'Answers to your questions',
     'faq.q1': 'How do I place an order?',
     'faq.a1': 'Add a product to your cart and click the order button. Then enter your contact details, and we will get in touch with you.',
     'faq.q2': 'Can I bring my own fabric?',
     'faq.a2': 'Yes, most of our customers bring their own fabric. We will create the product according to your wishes.',
     'faq.q3': 'Is delivery available?',
     'faq.a3': 'Currently, we work from home. You can pick up your order from our workshop, or we can discuss delivery options.',
     'faq.q4': 'How are prices determined?',
     'faq.a4': 'Price depends on the product type, size, and complexity. Contact us for an exact quote.',
     'faq.q5': 'How long does it take?',
     'faq.a5': 'Simple orders take 3-5 days, complex orders take 7-14 days.',
     
     // Contact
     'contact.title': 'Contact Us',
     'contact.subtitle': 'Get in touch if you have any questions',
     'contact.phone': 'Phone',
     'contact.address': 'Address',
     'contact.hours': 'Working Hours',
     'contact.hoursValue': 'Mon-Sat: 9:00 AM - 6:00 PM',
     'contact.message': 'Send a Message',
     'contact.name': 'Your Name',
     'contact.email': 'Email',
     'contact.messageText': 'Your Message',
     'contact.send': 'Send',
     
     // Footer
     'footer.rights': 'All rights reserved',
     'footer.description': 'Bridal textile and custom sewing workshop',
     
     // Common
     'common.loading': 'Loading...',
     'common.error': 'An error occurred',
     'common.close': 'Close',
     'common.save': 'Save',
     'common.cancel': 'Cancel',
   },
 };
 
 interface LanguageProviderProps {
   children: ReactNode;
 }
 
 export function LanguageProvider({ children }: LanguageProviderProps) {
   const [language, setLanguage] = useState<Language>(() => {
     const saved = localStorage.getItem('language');
     return (saved as Language) || 'uz';
   });
 
   useEffect(() => {
     localStorage.setItem('language', language);
     document.documentElement.lang = language;
   }, [language]);
 
   const t = (key: string): string => {
     return translations[language][key] || key;
   };
 
   return (
     <LanguageContext.Provider value={{ language, setLanguage, t }}>
       {children}
     </LanguageContext.Provider>
   );
 }
 
 export function useLanguage() {
   const context = useContext(LanguageContext);
   if (context === undefined) {
     throw new Error('useLanguage must be used within a LanguageProvider');
   }
   return context;
 }