import { data } from '../../lib/data';
import { useEffect, useState } from 'react';
import styles from './categorias.module.css';
import ListagemDeCategorias from '../../components/listagemdereceitas/ListagemDeCategorias';
import Receita from '../../components/receita/Receita';
import { Receitas } from '../../lib/types';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../../lib/useScrollReveal';
import { UtensilsCrossed } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function Categorias() {
  const { t } = useLanguage();
  const [receitas, setReceitas] = useState<Receitas[]>([]);

  const introReveal = useScrollReveal<HTMLElement>();
  const historiaReveal = useScrollReveal<HTMLElement>();
  const recomendacaoReveal = useScrollReveal<HTMLElement>();

  useEffect(() => {
    try {
      const storedData = localStorage.getItem('data');
      if (storedData) {
        const parsed = JSON.parse(storedData);
        setReceitas(parsed.receitas || data.receitas);
      } else {
        setReceitas(data.receitas);
      }
    } catch {
      setReceitas(data.receitas);
    }
  }, []);

  const recomendadas = receitas.slice(0, 3);

  return (
    <>
      <section
        ref={introReveal.ref}
        className={`${styles.intro_receitas} ${introReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <div className={styles.title_receitas}>
          <span className={styles.badge_top}>
            <UtensilsCrossed size={14} />
            {t('categories.tag')}
          </span>
          <h1>{t('categories.title')}</h1>
          <p>{t('categories.subtitle')}</p>
        </div>
      </section>

      <ListagemDeCategorias />

      <section
        id="historia_cozinha"
        ref={historiaReveal.ref}
        className={`${styles.historia_cozinha} ${historiaReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <div className={styles.images_container}>
          <img src="/imagens/categorias/img-suporte-2.png" alt="Preparación tradicional" />
          <img src="/imagens/categorias/img-suporte-1.png" alt="Costumbres culinarias" />
        </div>
        <div className={styles.historia_container}>
          <h2>Historia de la cocina argentina</h2>
          <p>
            La historia de la cocina argentina es un reflejo de su diversidad cultural y geográfica. Influenciada por las tradiciones indígenas, como las de los pueblos guaraníes y mapuches, y enriquecida con la llegada de inmigrantes europeos, especialmente italianos y españoles, la gastronomía argentina combina sabores y técnicas únicas.
          </p>
          <p>
            El asado, símbolo nacional, tiene raíces en la vida de los gauchos, quienes perfeccionaron la tradición de cocinar carnes al aire libre. A esto se suman platos emblemáticos como las empanadas, el locro y la milanesa, así como la influencia italiana en pastas y pizzas.
          </p>
          <p>
            Además, la producción de vinos, especialmente en Mendoza, y el consumo de mate reflejan la conexión del país con su tierra y tradiciones. La cocina argentina sigue evolucionando, mezclando lo tradicional con la innovación, pero siempre conservando su identidad única.
          </p>
        </div>
      </section>

      <section
        ref={recomendacaoReveal.ref}
        className={`${styles.recomendacao_receitas} ${recomendacaoReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <div className={styles.recomendacao_header}>
          <h2>{t('categories.recommended')}</h2>
          <span>{t('categories.recommendedSub')}</span>
        </div>
        <div className={styles.receitas_container}>
          {recomendadas.map((rec) => (
            <Link to={rec.path} key={rec.id || rec.path} className={styles.rec_link}>
              <Receita receita={rec} />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}