import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'es' | 'pt';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  es: {
    // Nav
    'nav.home': 'Inicio',
    'nav.ingredients': 'Ingredientes',
    'nav.categories': 'Categorías',
    'nav.contact': 'Contacto',
    'nav.newRecipe': 'Nueva Receta',
    'nav.navigation': 'Navegación',
    'nav.community': 'Comunidad & Creación',
    'nav.communityDesc': '¿Tienes un secreto culinario o una receta familiar tradicional? Compártela con nosotros.',
    'nav.tag': 'PROYECTO GASTRONÓMICO',
    'nav.searchPlaceholder': 'Buscar recetas...',

    // Hero
    'hero.tag': 'GASTRONOMÍA ARGENTINA',
    'hero.title': 'Explora',
    'hero.subtitle': 'Descubre recetas auténticas, técnicas tradicionales y los secretos de la gastronomía argentina para inspirar tus creaciones culinarias de cada día.',
    'hero.explore': 'Explorar Recetas',
    'hero.about': 'Sobre el Proyecto',

    // What to cook
    'filter.title': '¿Qué Cocinar Hoy?',
    'filter.subtitle': 'Explora nuestras categorías exclusivas de la cocina tradicional argentina',
    'filter.all': 'Todas',
    'filter.main': 'Platos Principales',
    'filter.breads': 'Panes y Empanadas',
    'filter.meats': 'Carnes',
    'filter.sweets': 'Galletas y Dulces',
    'filter.sauces': 'Salsas y Aderezos',
    'recipe.prepTime': 'Preparación',
    'recipe.portions': 'Porciones',
    'recipe.view': 'Ver Receta',

    // Video Section
    'video.tag': 'CANAL OFICIAL DE LA COCINA',
    'video.title': 'Secretos del Dulce de Leche y Alfajores',
    'video.desc': 'Aprende de forma práctica los pasos esenciales, consistencias y técnicas tradicionales explicadas directamente por el equipo del proyecto De La Cocina.',
    'video.feature1': 'Paso a paso con textura y puntos exactos',
    'video.feature2': 'Consejos gastronómicos para repostería artesanal',

    // Testimonials
    'reviews.tag': 'TESTIMONIOS DE LA COMUNIDAD',
    'reviews.title': 'Experiencias en la Cocina',
    'reviews.subtitle': 'Lo que dicen quienes ya prepararon nuestras recetas en sus casas.',

    // Footer
    'footer.desc': 'De La Cocina es el sitio donde la pasión por la gastronomía argentina cobra vida. Descubre recetas auténticas, consejos prácticos y sabores que llevan la esencia de Argentina a tu mesa.',
    'footer.copyright': '© 2024 De La Cocina · Proyecto Académico del IFRN · Proyecto Final del Curso',
  },
  pt: {
    // Nav
    'nav.home': 'Início',
    'nav.ingredients': 'Ingredientes',
    'nav.categories': 'Categorias',
    'nav.contact': 'Contato',
    'nav.newRecipe': 'Nova Receita',
    'nav.navigation': 'Navegação',
    'nav.community': 'Comunidade & Criação',
    'nav.communityDesc': 'Tem um segredo culinário ou uma receita de família tradicional? Compartilhe conosco.',
    'nav.tag': 'PROJETO GASTRONÔMICO',
    'nav.searchPlaceholder': 'Buscar receitas...',

    // Hero
    'hero.tag': 'GASTRONOMIA ARGENTINA',
    'hero.title': 'Explore',
    'hero.subtitle': 'Descubra receitas autênticas, técnicas tradicionais e os segredos da gastronomia argentina para inspirar suas criações culinárias do dia a dia.',
    'hero.explore': 'Explorar Receitas',
    'hero.about': 'Sobre o Projeto',

    // What to cook
    'filter.title': 'O Que Cozinhar Hoje?',
    'filter.subtitle': 'Explore nossas categorias exclusivas da culinária tradicional argentina',
    'filter.all': 'Todas',
    'filter.main': 'Pratos Principais',
    'filter.breads': 'Pães e Empanadas',
    'filter.meats': 'Carnes',
    'filter.sweets': 'Biscoitos e Doces',
    'filter.sauces': 'Molhos e Temperos',
    'recipe.prepTime': 'Preparo',
    'recipe.portions': 'Porções',
    'recipe.view': 'Ver Receita',

    // Video Section
    'video.tag': 'CANAL OFICIAL DE LA COCINA',
    'video.title': 'Segredos do Doce de Leite e Alfajores',
    'video.desc': 'Aprenda de forma prática os passos essenciais, pontos de consistência e técnicas tradicionais explicadas diretamente pela equipe do projeto De La Cocina.',
    'video.feature1': 'Passo a passo com textura e pontos exatos',
    'video.feature2': 'Dicas gastronômicas para confeitaria artesanal',

    // Testimonials
    'reviews.tag': 'DEPOIMENTOS DA COMUNIDADE',
    'reviews.title': 'Experiências na Cozinha',
    'reviews.subtitle': 'O que dizem aqueles que já prepararam nossas receitas em suas casas.',

    // Footer
    'footer.desc': 'De La Cocina é o lugar onde a paixão pela gastronomia argentina ganha vida. Descubra receitas autênticas, dicas práticas e sabores que trazem a essência da Argentina para a sua mesa.',
    'footer.copyright': '© 2024 De La Cocina · Projeto Acadêmico do IFRN · Projeto Final do Curso',
  }
};

const LanguageContext = createContext<LanguageContextType>({
  language: 'es',
  setLanguage: () => {},
  t: (key: string) => key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('delacocina_lang');
    return (saved === 'pt' || saved === 'es') ? saved : 'es';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('delacocina_lang', lang);
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || translations['es']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
