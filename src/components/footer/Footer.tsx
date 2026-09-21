import styles from "./footer.module.css";
import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";
import { FaYoutube, FaInstagram, FaTiktok, FaXTwitter } from "react-icons/fa6";
import { useLanguage } from "../../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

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
            {t('footer.desc')}
          </p>
        </div>

        <div className={styles.topics_container}>
          <Link to="/">{t('nav.home')}</Link>
          <Link to="/categorias">{t('nav.categories')}</Link>
          <Link to="/ingredientes">{t('nav.ingredients')}</Link>
          <Link to="/sobre">{t('nav.contact')}</Link>
        </div>
      </div>
      <div className={styles.copyright_container}>
        <p>{t('footer.copyright')}</p>
      </div>
    </footer>
  );
}