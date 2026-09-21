import styles from "./footer.module.css";
import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";
import { FaYoutube, FaInstagram, FaTiktok, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.outer_container}>
        <div className={styles.inner_container}>
          <div className={styles.intro_container}>
            <Link to="/" className={styles.footer_logo_link}>
              <img src={logo} alt="De La Cocina" className={styles.logo_img} />
            </Link>
            <div className={styles.social_container}>
              <a href="https://youtube.com/@delacocinaoficial" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <FaYoutube size={20} />
              </a>
              <a href="https://www.instagram.com/delacocina.oficial/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram size={20} />
              </a>
              <a href="https://tiktok.com/@delacocinaoficial" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <FaTiktok size={19} />
              </a>
              <a href="https://x.com/de_la6409" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
                <FaXTwitter size={19} />
              </a>
            </div>
          </div>
          <p className={styles.footer_text}>
            De La Cocina es el sitio donde la pasión por la gastronomía argentina cobra vida. Descubre recetas auténticas, consejos prácticos y sabores que llevan la esencia de Argentina a tu mesa.
          </p>
        </div>

        <div className={styles.topics_container}>
          <Link to="/">Página de inicio</Link>
          <Link to="/categorias">Categorias</Link>
          <Link to="/ingredientes">Ingredientes</Link>
          <Link to="/sobre">Contacto</Link>
        </div>
      </div>
      <div className={styles.copyright_container}>
        <p>© 2024 De La Cocina - Proyecto Académico IFRN</p>
      </div>
    </footer>
  );
}