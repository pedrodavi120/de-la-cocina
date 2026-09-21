import { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { data } from '../../lib/data';
import Receita from '../../components/receita/Receita';
import styles from './receitas.module.css';
import { Categoria, Receitas as ReceitaType } from '../../lib/types';
import { useScrollReveal } from '../../lib/useScrollReveal';
import { Plus } from 'lucide-react';

export default function Receitas() {
  const location = useLocation();
  const [categoria, setCategoria] = useState<Categoria | undefined>(undefined);
  const [receitas, setReceitas] = useState<ReceitaType[]>([]);

  const bannerReveal = useScrollReveal<HTMLDivElement>();
  const listReveal = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    const currentPath = location.pathname;
    let receitasData: ReceitaType[] = [];

    try {
      const stored = localStorage.getItem('data');
      if (stored) {
        receitasData = JSON.parse(stored).receitas || data.receitas;
      } else {
        receitasData = data.receitas;
      }
    } catch {
      receitasData = data.receitas;
    }

    const categoriaEncontrada = data.categorias.find((c) => c.path === currentPath);
    setCategoria(categoriaEncontrada);

    if (categoriaEncontrada) {
      const filtradas = receitasData.filter(
        (r) => r.categoria && r.categoria.titulo === categoriaEncontrada.titulo
      );
      setReceitas(filtradas);
    }
  }, [location.pathname]);

  return (
    <>
      <section>
        {categoria ? (
          <div
            ref={bannerReveal.ref}
            className={`${styles.image_container} ${bannerReveal.isRevealed ? styles.revealed : styles.hidden}`}
            style={{ backgroundImage: `url(${categoria.fullImagemURL})` }}
          >
            <div className={styles.image_overlay}></div>
            <div className={styles.banner_content}>
              <span className={styles.categoria_tag}>CATEGORÍA</span>
              <h1>{categoria.titulo}</h1>
              <p>{categoria.descricao}</p>
            </div>
          </div>
        ) : (
          <div className={styles.not_found_card}>
            <h1>Categoría no encontrada</h1>
            <p>La categoría que buscas no existe o ha sido movida.</p>
            <Link to="/categorias" className={styles.back_link}>
              ← Volver a Categorías
            </Link>
          </div>
        )}
      </section>

      <section className={styles.section} ref={listReveal.ref}>
        <div className={styles.header_actions}>
          <div className={styles.count_info}>
            <span>{receitas.length} {receitas.length === 1 ? 'receta disponible' : 'recetas disponibles'}</span>
          </div>
          <div className={styles.criar_container}>
            <Link to="/criar-receitas" className={styles.criar_button}>
              <Plus size={16} />
              <span>AGREGAR RECETA</span>
            </Link>
          </div>
        </div>

        <div className={styles.receitas_container}>
          {receitas && receitas.length > 0 ? (
            receitas.map((receita) => (
              <Link to={receita.path} key={receita.id || receita.path} className={styles.recipe_link}>
                <Receita receita={receita} />
              </Link>
            ))
          ) : (
            <div className={styles.empty_state}>
              <h3>No hay recetas en esta categoría aún.</h3>
              <p>¡Sé el primero en compartir una deliciosa receta tradicional de {categoria?.titulo}!</p>
              <Link to="/criar-receitas" className={styles.empty_action_button}>
                Agregar primera receta
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}