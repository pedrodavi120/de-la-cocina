import { useState, useEffect } from 'react';
import SearchBar from "../searchBar/SearchBar.tsx";
import logo from "../../assets/logo.png";
import styles from "./header.module.css";
import { Link, useLocation } from "react-router-dom";
import { Home, Apple, UtensilsCrossed, Mail, Menu, X, PlusCircle } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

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
    { label: 'Inicio', path: '/', icon: Home },
    { label: 'Ingredientes', path: '/ingredientes', icon: Apple },
    { label: 'Categorías', path: '/categorias', icon: UtensilsCrossed },
    { label: 'Contacto', path: '/sobre', icon: Mail },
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
            <span>Nueva Receta</span>
          </Link>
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

      {/* Backdrop Mobile */}
      {mobileMenuOpen && (
        <div className={styles.mobile_backdrop} onClick={closeMenu} />
      )}

      {/* Menu Drawer Mobile */}
      <div className={`${styles.mobile_menu} ${mobileMenuOpen ? styles.mobile_menu_open : ''}`}>
        <div className={styles.mobile_search}>
          <SearchBar />
        </div>
        <ul className={styles.mobile_ul}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={closeMenu}
                  className={`${styles.mobile_link} ${active ? styles.mobile_link_active : ''}`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className={styles.mobile_cta}>
          <Link to="/criar-receitas" onClick={closeMenu} className={styles.mobile_cta_button}>
            <PlusCircle size={18} />
            <span>Publicar Receta</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
