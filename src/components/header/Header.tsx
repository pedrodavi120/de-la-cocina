import { useState, useEffect } from 'react';
import SearchBar from "../searchBar/SearchBar.tsx";
import logo from "../../assets/logo.png";
import styles from "./header.module.css";
import { Link, useLocation } from "react-router-dom";
import { Home, Apple, UtensilsCrossed, Mail, Menu, X, PlusCircle, Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.tsx';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fecha menu mobile ao mudar de rota
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const closeMenu = () => setMobileMenuOpen(false);

  const navItems = [
    { label: t('nav.home'), path: '/', icon: Home },
    { label: t('nav.ingredients'), path: '/ingredientes', icon: Apple },
    { label: t('nav.categories'), path: '/categorias', icon: UtensilsCrossed },
    { label: t('nav.contact'), path: '/sobre', icon: Mail },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.header_scrolled : ''}`}>
      <div className={styles.header_inner}>
        {/* Logo */}
        <Link to="/" className={styles.logo_link} onClick={closeMenu}>
          <img src={logo} alt="Logo De La Cocina" className={styles.logo_img} />
        </Link>

        {/* SearchBar centralizado / integrado */}
        <div className={styles.search_section}>
          <SearchBar />
        </div>

        {/* Navegação Desktop */}
        <nav className={styles.nav_desktop} aria-label="Navegación principal">
          <ul className={styles.ul}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <li key={item.path} className={styles.li}>
                  <Link
                    to={item.path}
                    className={`${styles.nav_link} ${active ? styles.nav_link_active : ''}`}
                  >
                    <Icon size={16} strokeWidth={active ? 2.3 : 1.9} className={styles.nav_icon} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link to="/criar-receitas" className={styles.cta_button}>
            <PlusCircle size={16} />
            <span>{t('nav.newRecipe')}</span>
          </Link>

          {/* Seletor de Idioma Minimalista no Desktop */}
          <button
            type="button"
            className={styles.minimal_lang_btn}
            onClick={() => setLanguage(language === 'es' ? 'pt' : 'es')}
            aria-label={language === 'es' ? "Cambiar a Português" : "Mudar para Espanhol"}
            title={language === 'es' ? "Español (Clic para Português)" : "Português (Clique para Espanhol)"}
          >
            <Globe size={15} className={styles.minimal_lang_icon} />
            <span className={styles.minimal_lang_text}>
              {language.toUpperCase()}
            </span>
          </button>
        </nav>

        {/* Botão Hambúrguer Mobile */}
        <button
          className={styles.mobile_toggle}
          aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Backdrop do Menu Lateral */}
      <div 
        className={`${styles.sidebar_backdrop} ${mobileMenuOpen ? styles.sidebar_backdrop_open : ''}`} 
        onClick={closeMenu}
        aria-hidden={!mobileMenuOpen}
      />

      {/* Menu Lateral Premium (Side Drawer) */}
      <aside 
        className={`${styles.sidebar_drawer} ${mobileMenuOpen ? styles.sidebar_drawer_open : ''}`}
        aria-label="Menú lateral"
      >
        {/* Header do Menu Lateral */}
        <div className={styles.sidebar_header}>
          <Link to="/" onClick={closeMenu} className={styles.sidebar_brand}>
            <img src={logo} alt="De La Cocina" className={styles.sidebar_logo} />
            <span className={styles.sidebar_brand_title}>De La Cocina</span>
          </Link>
          <button 
            className={styles.sidebar_close_btn} 
            onClick={closeMenu}
            aria-label="Cerrar menú"
          >
            <X size={20} />
          </button>
        </div>

        {/* Busca Rápida no Menu Lateral */}
        <div className={styles.sidebar_search}>
          <SearchBar />
        </div>

        {/* Links de Navegação com Seções */}
        <div className={styles.sidebar_content}>
          {/* Seletor de Idioma Minimalista no Menu Lateral */}
          <div className={styles.sidebar_lang_wrapper}>
            <span className={styles.sidebar_section_title}>Idioma</span>
            <div className={styles.sidebar_lang_minimal}>
              <button
                type="button"
                className={`${styles.sidebar_lang_minimal_btn} ${language === 'es' ? styles.sidebar_lang_minimal_active : ''}`}
                onClick={() => setLanguage('es')}
              >
                ES · Español
              </button>
              <button
                type="button"
                className={`${styles.sidebar_lang_minimal_btn} ${language === 'pt' ? styles.sidebar_lang_minimal_active : ''}`}
                onClick={() => setLanguage('pt')}
              >
                PT · Português
              </button>
            </div>
          </div>

          <span className={styles.sidebar_section_title}>{t('nav.navigation')}</span>
          <ul className={styles.sidebar_ul}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={closeMenu}
                    className={`${styles.sidebar_link} ${active ? styles.sidebar_link_active : ''}`}
                  >
                    <div className={styles.sidebar_icon_box}>
                      <Icon size={18} strokeWidth={active ? 2.2 : 1.8} />
                    </div>
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <span className={styles.sidebar_section_title} style={{ marginTop: 24 }}>{t('nav.community')}</span>
          <div className={styles.sidebar_action_box}>
            <p className={styles.sidebar_action_desc}>
              {t('nav.communityDesc')}
            </p>
            <Link to="/criar-receitas" onClick={closeMenu} className={styles.sidebar_cta_button}>
              <PlusCircle size={18} />
              <span>{t('nav.newRecipe')}</span>
            </Link>
          </div>
        </div>

        {/* Footer do Menu Lateral */}
        <div className={styles.sidebar_footer}>
          <span className={styles.sidebar_footer_tag}>{t('nav.tag')}</span>
          <p>© 2024 De La Cocina · IFRN · Proyecto Final del Curso</p>
        </div>
      </aside>
    </header>
  );
}
