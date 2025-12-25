import React, { useState, useEffect } from 'react';
import { ShoppingCart, Home, Grid, User, Sparkles, Search, Plus, Minus, Moon, Sun, ArrowRight, Heart, X, Check, MapPin, CreditCard, ChefHat } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from './constants';
import { Product, CartItem, Tab, UserProfile } from './types';
import { getGeminiSuggestion } from './services/geminiService';

// --- Subcomponents Definitions (kept in one file for simplicity per instruction constraints) ---

// 1. Loyalty Card Component
const LoyaltyCard: React.FC<{ points: number }> = ({ points }) => (
  <div className="w-full relative overflow-hidden rounded-2xl bg-gradient-to-r from-vv-green to-vv-darkGreen p-6 text-white shadow-lg mb-6 transform transition-transform active:scale-95">
    <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>
    <div className="absolute bottom-0 left-0 -ml-4 -mb-4 w-20 h-20 bg-vv-berry opacity-20 rounded-full blur-xl"></div>
    
    <div className="relative z-10 flex justify-between items-start">
      <div>
        <p className="text-sm font-medium opacity-90">Давайте дружить</p>
        <h3 className="text-3xl font-bold mt-1">{points} б.</h3>
        <p className="text-xs mt-1 opacity-75">Доступно для списания</p>
      </div>
      <div className="bg-white p-1 rounded-lg">
        {/* Mock QR Code */}
        <div className="w-12 h-12 bg-gray-900 rounded flex items-center justify-center text-white text-[8px] font-mono text-center leading-none p-1">
          QR CODE
        </div>
      </div>
    </div>
    <div className="mt-4 flex justify-between items-end">
      <div className="text-xs font-mono opacity-80">**** 4512</div>
      <button className="text-xs bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full hover:bg-white/30 transition">
        Любимый продукт
      </button>
    </div>
  </div>
);

// 2. Product Card Component
interface ProductCardProps {
  product: Product;
  onAdd: (p: Product) => void;
  cartQty: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd, cartQty }) => {
  return (
    <div className="bg-white dark:bg-vv-cardDark rounded-2xl p-3 shadow-sm hover:shadow-md transition-shadow relative flex flex-col h-full">
      {product.isHit && (
        <span className="absolute top-2 left-2 bg-vv-berry text-white text-[10px] font-bold px-2 py-1 rounded-full z-10">
          ХИТ
        </span>
      )}
      {product.isNew && (
        <span className="absolute top-2 left-2 bg-blue-500 text-white text-[10px] font-bold px-2 py-1 rounded-full z-10">
          НОВИНКА
        </span>
      )}
      <div className="relative aspect-square mb-3 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-700">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
        <button className="absolute top-2 right-2 p-1.5 bg-white/70 dark:bg-black/40 rounded-full text-gray-500 hover:text-vv-berry transition">
          <Heart size={16} />
        </button>
      </div>
      
      <div className="flex-1 flex flex-col">
        <div className="text-lg font-bold text-vv-green dark:text-green-400 mb-1">
          {product.price} ₽
        </div>
        <h4 className="text-sm font-medium leading-tight mb-1 line-clamp-2 flex-grow">{product.name}</h4>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{product.weight}</p>
        
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onAdd(product);
          }}
          className={`mt-auto w-full py-2 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 ${
            cartQty > 0 
            ? 'bg-vv-green text-white hover:bg-vv-darkGreen' 
            : 'bg-gray-100 dark:bg-gray-600 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-500'
          }`}
        >
           {cartQty > 0 ? (
             <>
               <span className="bg-white/20 rounded-full p-0.5"><Check size={12} /></span>
               В корзине ({cartQty})
             </>
           ) : 'В корзину'}
        </button>
      </div>
    </div>
  );
};

// 3. Category Chip Component
interface CategoryChipProps {
  category: any;
  isActive: boolean;
  onClick: () => void;
}

const CategoryChip: React.FC<CategoryChipProps> = ({ category, isActive, onClick }) => {
  const Icon = category.icon;
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center min-w-[72px] gap-1 transition-all ${isActive ? 'scale-105' : 'opacity-70 grayscale'}`}
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm ${isActive ? 'bg-vv-green text-white' : 'bg-white dark:bg-vv-cardDark text-gray-500 dark:text-gray-400'}`}>
        <Icon size={24} strokeWidth={1.5} />
      </div>
      <span className={`text-[10px] font-medium text-center leading-3 ${isActive ? 'text-vv-green dark:text-green-400' : 'text-gray-500 dark:text-gray-400'}`}>
        {category.name}
      </span>
    </button>
  );
};

// --- Main App Component ---

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // AI State
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // User Mock
  const [user] = useState<UserProfile>({
    name: 'Александр',
    points: 425,
    cardNumber: '4123 5678',
    favoriteProducts: ['4', '6']
  });

  // Dark Mode Effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Cart Logic
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.reduce((acc, item) => {
      if (item.id === productId) {
        if (item.quantity > 1) {
          acc.push({ ...item, quantity: item.quantity - 1 });
        }
      } else {
        acc.push(item);
      }
      return acc;
    }, [] as CartItem[]));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Filter Products
  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // AI Handler
  const handleAiAsk = async () => {
    if (!aiPrompt.trim()) return;
    setIsAiLoading(true);
    setAiResponse('');
    
    // Pass list of product names to context
    const productNames = PRODUCTS.map(p => p.name);
    const result = await getGeminiSuggestion(aiPrompt, productNames);
    
    setAiResponse(result || 'Не удалось получить ответ.');
    setIsAiLoading(false);
  };

  // --- Views ---

  const renderHeader = (title?: string) => (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-4 py-3 shadow-sm flex items-center justify-between">
      {title ? (
        <h1 className="text-xl font-bold">{title}</h1>
      ) : (
        <div className="flex items-center gap-2 cursor-pointer bg-gray-100 dark:bg-gray-800 py-1.5 px-3 rounded-full">
          <MapPin size={16} className="text-vv-green" />
          <span className="text-sm font-medium truncate max-w-[150px]">ул. Ленина, 24</span>
          <div className="w-1.5 h-1.5 bg-vv-green rounded-full ml-1"></div>
        </div>
      )}
      
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)} 
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-600 dark:text-gray-300"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );

  const HomeView = () => (
    <div className="pb-24 animate-fade-in">
      {renderHeader()}
      
      <div className="p-4">
        {/* Search */}
        <div className="relative mb-6">
          <input 
            type="text" 
            placeholder="Искать во ВкусВилл" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-100 dark:bg-gray-800 rounded-xl py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-vv-green transition text-sm"
          />
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />
        </div>

        {/* Loyalty */}
        <LoyaltyCard points={user.points} />

        {/* Stories / Banners (Static Mock) */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar mb-8 pb-2">
          {[1,2,3].map(i => (
             <div key={i} className="min-w-[140px] h-24 rounded-xl bg-gray-200 dark:bg-gray-800 relative overflow-hidden flex-shrink-0">
               <img src={`https://picsum.photos/seed/story${i}/150/100`} className="w-full h-full object-cover opacity-80" alt="story" />
               <span className="absolute bottom-2 left-2 text-white text-xs font-bold drop-shadow-md">Акция дня</span>
             </div>
          ))}
        </div>

        {/* Categories Horizontal */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Категории</h2>
            <button onClick={() => setActiveTab('catalog')} className="text-vv-green text-sm font-medium">Все</button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
              <CategoryChip 
                key={cat.id} 
                category={cat} 
                isActive={activeCategory === cat.id} 
                onClick={() => {
                  setActiveCategory(cat.id);
                  setActiveTab('catalog');
                }} 
              />
            ))}
          </div>
        </div>

        {/* Hits Grid */}
        <div>
          <h2 className="text-lg font-bold mb-4">Хиты продаж</h2>
          <div className="grid grid-cols-2 gap-3">
             {PRODUCTS.filter(p => p.isHit).slice(0, 4).map(product => (
               <ProductCard 
                 key={product.id} 
                 product={product} 
                 onAdd={addToCart}
                 cartQty={cart.find(i => i.id === product.id)?.quantity || 0}
               />
             ))}
          </div>
        </div>
      </div>
    </div>
  );

  const CatalogView = () => (
    <div className="pb-24 animate-fade-in h-full">
      {renderHeader('Каталог')}
      
      <div className="sticky top-[60px] z-20 bg-white dark:bg-gray-900 border-b dark:border-gray-800 pb-2 overflow-x-auto no-scrollbar px-4 pt-2 flex gap-2">
         {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat.id 
                ? 'bg-vv-green text-white' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200'
              }`}
            >
              {cat.name}
            </button>
         ))}
      </div>

      <div className="p-4 grid grid-cols-2 gap-3">
        {filteredProducts.map(product => (
           <ProductCard 
             key={product.id} 
             product={product} 
             onAdd={addToCart}
             cartQty={cart.find(i => i.id === product.id)?.quantity || 0}
           />
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-span-2 text-center py-20 text-gray-500">
            Ничего не найдено :(
          </div>
        )}
      </div>
    </div>
  );

  const AiView = () => (
    <div className="pb-24 animate-fade-in h-full flex flex-col">
       {renderHeader('AI Шеф')}
       
       <div className="flex-1 p-4 flex flex-col">
         <div className="bg-gradient-to-br from-vv-green/10 to-blue-500/10 dark:from-vv-green/20 dark:to-blue-900/20 rounded-2xl p-6 mb-6">
           <div className="flex items-center gap-3 mb-4">
             <div className="bg-white dark:bg-gray-800 p-3 rounded-full shadow-sm text-vv-green">
               <Sparkles size={24} />
             </div>
             <h2 className="text-xl font-bold leading-tight">Что приготовить сегодня?</h2>
           </div>
           <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
             Я знаю весь ассортимент ВкусВилл. Спроси меня рецепт или попроси подобрать продукты для ужина.
           </p>

           <div className="relative">
             <textarea
               value={aiPrompt}
               onChange={(e) => setAiPrompt(e.target.value)}
               placeholder="Например: Посоветуй легкий ужин с курицей..."
               className="w-full rounded-xl border-none p-4 text-sm bg-white dark:bg-gray-800 shadow-sm focus:ring-2 focus:ring-vv-green outline-none resize-none h-32"
             />
             <button
               onClick={handleAiAsk}
               disabled={isAiLoading || !aiPrompt.trim()}
               className="absolute bottom-3 right-3 bg-vv-green text-white p-2 rounded-full hover:bg-vv-darkGreen disabled:opacity-50 disabled:cursor-not-allowed transition"
             >
               {isAiLoading ? (
                 <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
               ) : (
                 <ArrowRight size={20} />
               )}
             </button>
           </div>
         </div>

         {aiResponse && (
           <div className="flex-1 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm overflow-y-auto max-h-[400px]">
             <div className="prose dark:prose-invert text-sm max-w-none">
               {/* Simple markdown rendering */}
               {aiResponse.split('\n').map((line, i) => (
                 <p key={i} className="mb-2">{line}</p>
               ))}
             </div>
           </div>
         )}
         
         {!aiResponse && !isAiLoading && (
            <div className="mt-auto text-center opacity-40">
                <ChefHat className="mx-auto mb-2" size={48} />
                <p className="text-xs">Powered by Gemini AI</p>
            </div>
         )}
       </div>
    </div>
  );

  const CartView = () => (
    <div className="pb-28 animate-fade-in h-full bg-gray-50 dark:bg-black">
      {renderHeader('Корзина')}
      
      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center p-6">
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-full mb-4">
            <ShoppingCart size={48} className="text-gray-400" />
          </div>
          <h2 className="text-xl font-bold mb-2">Корзина пуста</h2>
          <p className="text-gray-500 mb-6">Добавьте вкусные продукты из каталога</p>
          <button 
            onClick={() => setActiveTab('catalog')}
            className="bg-vv-green text-white px-8 py-3 rounded-xl font-bold hover:bg-vv-darkGreen transition"
          >
            Перейти в каталог
          </button>
        </div>
      ) : (
        <div className="p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm overflow-hidden mb-6">
            {cart.map((item, idx) => (
              <div key={item.id} className={`flex gap-3 p-4 ${idx !== cart.length - 1 ? 'border-b dark:border-gray-800' : ''}`}>
                <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover bg-gray-100" />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                     <h3 className="font-medium text-sm leading-tight mb-1">{item.name}</h3>
                     <p className="text-xs text-gray-500">{item.weight}</p>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="font-bold">{item.price * item.quantity} ₽</span>
                    <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="w-7 h-7 flex items-center justify-center bg-white dark:bg-gray-700 rounded shadow-sm"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => addToCart(item)}
                        className="w-7 h-7 flex items-center justify-center bg-white dark:bg-gray-700 rounded shadow-sm"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm space-y-3 mb-24">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Товары ({cartCount})</span>
              <span>{cartTotal} ₽</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Доставка</span>
              <span className="text-vv-green font-medium">Бесплатно</span>
            </div>
            <div className="pt-3 border-t dark:border-gray-800 flex justify-between items-center">
              <span className="text-lg font-bold">Итого</span>
              <span className="text-xl font-bold text-vv-green">{cartTotal} ₽</span>
            </div>
            <button className="w-full bg-vv-berry text-white py-4 rounded-xl font-bold hover:bg-red-700 transition active:scale-98 mt-4">
              Оформить заказ
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const ProfileView = () => (
    <div className="pb-24 animate-fade-in">
      {renderHeader('Профиль')}
      
      <div className="p-4">
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm flex items-center gap-4 mb-6">
           <div className="w-16 h-16 bg-vv-green/10 rounded-full flex items-center justify-center text-vv-green text-2xl font-bold">
             {user.name[0]}
           </div>
           <div>
             <h2 className="text-xl font-bold">{user.name}</h2>
             <p className="text-gray-500 text-sm">+7 999 000-00-00</p>
           </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm">
             <CreditCard className="text-vv-green mb-2" />
             <div className="text-2xl font-bold">{user.points}</div>
             <div className="text-xs text-gray-500">Бонусов</div>
          </div>
          <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm">
             <Heart className="text-vv-berry mb-2" />
             <div className="text-2xl font-bold">{user.favoriteProducts.length}</div>
             <div className="text-xs text-gray-500">Любимых</div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm">
           {['Мои заказы', 'Адреса доставки', 'Способы оплаты', 'Поддержка', 'О приложении'].map((item, i) => (
             <button key={i} className="w-full text-left px-4 py-4 border-b dark:border-gray-800 last:border-0 flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-800 transition">
               <span>{item}</span>
               <ArrowRight size={16} className="text-gray-400" />
             </button>
           ))}
        </div>
      </div>
    </div>
  );

  // --- Main Layout Rendering ---

  return (
    <div className="max-w-md mx-auto min-h-screen bg-gray-50 dark:bg-black relative shadow-2xl overflow-hidden">
      
      {/* View Router */}
      <main className="h-full overflow-y-auto no-scrollbar scroll-smooth">
        {activeTab === 'home' && <HomeView />}
        {activeTab === 'catalog' && <CatalogView />}
        {activeTab === 'ai' && <AiView />}
        {activeTab === 'cart' && <CartView />}
        {activeTab === 'profile' && <ProfileView />}
      </main>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t dark:border-gray-800 pb-safe pt-2 px-4 shadow-lg z-50">
        <div className="flex justify-around items-end pb-4">
          <NavButton active={activeTab === 'home'} onClick={() => setActiveTab('home')} icon={Home} label="Главная" />
          <NavButton active={activeTab === 'catalog'} onClick={() => setActiveTab('catalog')} icon={Grid} label="Каталог" />
          
          <div className="relative -top-5">
            <button 
              onClick={() => setActiveTab('ai')}
              className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transform transition-all active:scale-95 border-4 border-gray-50 dark:border-black ${activeTab === 'ai' ? 'bg-gradient-to-tr from-vv-green to-teal-400 text-white' : 'bg-gray-800 text-white'}`}
            >
              <Sparkles size={24} />
            </button>
          </div>

          <NavButton active={activeTab === 'cart'} onClick={() => setActiveTab('cart')} icon={ShoppingCart} label="Корзина" badge={cartCount} />
          <NavButton active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} icon={User} label="Профиль" />
        </div>
      </div>

    </div>
  );
}

// Nav Helper
const NavButton = ({ active, onClick, icon: Icon, label, badge }: any) => (
  <button 
    onClick={onClick} 
    className={`flex flex-col items-center gap-1 w-12 transition-colors ${active ? 'text-vv-green' : 'text-gray-400 dark:text-gray-500'}`}
  >
    <div className="relative">
      <Icon size={24} strokeWidth={active ? 2.5 : 2} />
      {badge > 0 && (
        <span className="absolute -top-1 -right-2 bg-vv-berry text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
          {badge}
        </span>
      )}
    </div>
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);