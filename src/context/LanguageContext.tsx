import React, { createContext, useContext, useState } from 'react';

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
    'video.tag': 'VÍDEO OFICIAL DEL PROYECTO',
    'video.title': 'Alfajor Saludable con Dulce Tradicional',
    'video.desc': 'Acompaña la producción gastronómica oficial creada por el equipo De La Cocina. Aprende el paso a paso detallado para preparar esta delicia argentina con texturas suaves e ingredientes naturales.',
    'video.bullet1': 'Masa tierna con harina de avena, arroz y cacao',
    'video.bullet2': 'Relleno generoso de dulce de leche',
    'video.bullet3': 'Cobertura brillante de chocolate 70%',
    'video.cta': 'Ver Receta y Consejos',

    // Featured categories
    'featured.title': 'Categorías Destacadas',
    'featured.subtitle': 'Los sabores más elegidos de nuestra tradición',
    'featured.viewAll': 'Ver todas las categorías',

    // Story blocks
    'story.1.title': 'Disfruta la cocina argentina',
    'story.1.desc': 'Descubre los sabores únicos de Argentina con nuestras recetas tradicionales y modernas. Desde el clásico asado hasta las deliciosas empanadas, explora lo mejor de nuestra gastronomía.',
    'story.2.title': 'Dulzura argentina: Postres que conquistan',
    'story.2.desc': '¿Te apasionan los postres? Aprende a preparar alfajores, flanes y otros dulces típicos que reflejan nuestra rica historia culinaria.',
    'story.3.title': 'Sabores regionales que cuentan historias',
    'story.3.desc': 'Sumérgete en la cocina regional y conoce los secretos detrás de platos como el locro, las humitas y los tamales, herencia de nuestras raíces indígenas y criollas.',

    // Testimonials
    'reviews.tag': 'TESTIMONIOS DE LA COMUNIDAD',
    'reviews.title': 'Experiencias en la Cocina',
    'reviews.subtitle': 'Comentarios de quienes ya cocinaron con nosotros',

    // Categories page
    'categories.tag': 'EXPLORA POR TIPO DE PLATO',
    'categories.title': 'Categorías Gastronómicas',
    'categories.subtitle': 'El sabor de Argentina a un clic: recetas paso a paso y la inspiración perfecta para enriquecer tu mesa.',
    'categories.recommended': 'Recomendación de recetas',
    'categories.recommendedSub': 'Nuestros clásicos favoritos para comenzar',

    // About page
    'about.tag': 'PROYECTO CULINARIO & ACADÉMICO',
    'about.title': 'Sobre nosotros',
    'about.p1': 'Bienvenido a nuestro rincón culinario, donde la pasión por la cocina se encuentra con recetas fáciles, deliciosas y para todos los gustos. Aquí encontrarás platos y propuestas tradicionales argentinos que te sorprenderán.',
    'about.p2': 'Nuestro objetivo es inspirarte a explorar nuevos sabores, valorar las raíces históricas de cada ingrediente y disfrutar del arte de cocinar en comunidad.',
    'about.highlight': '¡Descubre, cocina y comparte con nosotros!',
    'about.ifrn.title': 'Instituto Federal do Rio Grande do Norte',
    'about.ifrn.sub': 'IFRN · Projeto Acadêmico evoluído para portfólio',
    'about.ifrn.originLabel': 'Origen',
    'about.ifrn.originValue': 'Projeto acadêmico de ensino (IFRN)',
    'about.ifrn.authorsLabel': 'Contribuidores originais',
    'about.ifrn.evolutionLabel': 'Evolución Full Stack',
    'about.ifrn.evolutionValue': 'Rearquitetado com API REST em Java 17 & Spring Boot 3, persistência relacional, segurança de uploads e testes automatizados.',
    'about.contact.title': 'Contáctanos',
    'about.contact.sub': '¿Tienes dudas, sugerencias o una receta familiar para compartir? Escríbenos.',
    'about.contact.firstName': 'Nombre de pila *',
    'about.contact.lastName': 'Apellido',
    'about.contact.email': 'Email *',
    'about.contact.message': 'Tu mensaje *',
    'about.contact.messagePlaceholder': 'Ingresa tu pregunta o mensaje...',
    'about.contact.send': 'Enviar mensaje',
    'about.contact.sending': 'Enviando...',
    'about.contact.successTitle': '¡Mensaje enviado con éxito!',
    'about.contact.successDesc': 'Gracias por contactarnos. Te responderemos a la brevedad.',

    // Footer
    'footer.desc': 'De La Cocina es el sitio donde la pasión por la gastronomía argentina cobra vida. Descubre recetas auténticas, consejos prácticos y sabores que llevan la esencia de Argentina a tu mesa.',
    'footer.copyright': '© 2026 De La Cocina · Proyecto Académico del IFRN · Evolución Full Stack',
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
    'video.tag': 'VÍDEO OFICIAL DO PROJETO',
    'video.title': 'Alfajor Saudável com Doce Tradicional',
    'video.desc': 'Acompanhe a produção gastronômica oficial criada pela equipe De La Cocina. Aprenda o passo a passo detalhado para preparar essa delícia argentina com texturas macias e ingredientes naturais.',
    'video.bullet1': 'Massa macia com farinha de aveia, arroz e cacau',
    'video.bullet2': 'Recheio generoso de doce de leite',
    'video.bullet3': 'Cobertura brilhante de chocolate 70%',
    'video.cta': 'Ver Receita e Dicas',

    // Featured categories
    'featured.title': 'Categorias em Destaque',
    'featured.subtitle': 'Os sabores mais escolhidos da nossa tradição',
    'featured.viewAll': 'Ver todas as categorias',

    // Story blocks
    'story.1.title': 'Aproveite a cozinha argentina',
    'story.1.desc': 'Descubra os sabores únicos da Argentina com nossas receitas tradicionais e modernas. Do clássico churrasco às deliciosas empanadas, explore o melhor dessa gastronomia.',
    'story.2.title': 'Doçura argentina: Sobremesas que conquistam',
    'story.2.desc': 'Apaixonado por sobremesas? Aprenda a preparar alfajores, pudins e outros doces típicos que refletem uma rica história culinária.',
    'story.3.title': 'Sabores regionais que contam histórias',
    'story.3.desc': 'Mergulhe na cozinha regional e conheça os segredos por trás de pratos como locro, humitas e tamales, herança das raízes indígenas e crioulas.',

    // Testimonials
    'reviews.tag': 'DEPOIMENTOS DA COMUNIDADE',
    'reviews.title': 'Experiências na Cozinha',
    'reviews.subtitle': 'Comentários de quem já cozinhou conosco',

    // Categories page
    'categories.tag': 'EXPLORE POR TIPO DE PRATO',
    'categories.title': 'Categorias Gastronômicas',
    'categories.subtitle': 'O sabor da Argentina a um clique: receitas passo a passo e a inspiração perfeita para enriquecer sua mesa.',
    'categories.recommended': 'Recomendação de receitas',
    'categories.recommendedSub': 'Nossos clássicos favoritos para começar',

    // About page
    'about.tag': 'PROJETO CULINÁRIO & ACADÊMICO',
    'about.title': 'Sobre nós',
    'about.p1': 'Bem-vindo ao nosso espaço culinário, onde a paixão pela cozinha encontra receitas fáceis, saborosas e para todos os gostos. Aqui você encontra pratos e propostas tradicionais argentinos.',
    'about.p2': 'Nosso objetivo é inspirar você a explorar novos sabores, valorizar as raízes históricas de cada ingrediente e aproveitar a arte de cozinhar em comunidade.',
    'about.highlight': 'Descubra, cozinhe e compartilhe conosco!',
    'about.ifrn.title': 'Instituto Federal do Rio Grande do Norte',
    'about.ifrn.sub': 'IFRN · Projeto Acadêmico evoluído para portfólio',
    'about.ifrn.originLabel': 'Origem',
    'about.ifrn.originValue': 'Projeto acadêmico de ensino (IFRN)',
    'about.ifrn.authorsLabel': 'Contribuidores originais',
    'about.ifrn.evolutionLabel': 'Evolução Full Stack',
    'about.ifrn.evolutionValue': 'Rearquitetado com API REST em Java 17 & Spring Boot 3, persistência relacional, segurança de uploads e testes automatizados.',
    'about.contact.title': 'Fale conosco',
    'about.contact.sub': 'Tem dúvidas, sugestões ou uma receita de família para compartilhar? Escreva para nós.',
    'about.contact.firstName': 'Nome *',
    'about.contact.lastName': 'Sobrenome',
    'about.contact.email': 'Email *',
    'about.contact.message': 'Sua mensagem *',
    'about.contact.messagePlaceholder': 'Digite sua dúvida ou mensagem...',
    'about.contact.send': 'Enviar mensagem',
    'about.contact.sending': 'Enviando...',
    'about.contact.successTitle': 'Mensagem enviada com sucesso!',
    'about.contact.successDesc': 'Obrigado pelo contato. Responderemos em breve.',

    // Footer
    'footer.desc': 'De La Cocina é o lugar onde a paixão pela gastronomia argentina ganha vida. Descubra receitas autênticas, dicas práticas e sabores que trazem a essência da Argentina para a sua mesa.',
    'footer.copyright': '© 2026 De La Cocina · Projeto Acadêmico do IFRN · Evolução Full Stack',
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
