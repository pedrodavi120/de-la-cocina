import { Link } from "react-router-dom";
import styles from './ingredientes.module.css';
import imagemDoHeader from '../../assets/imagemDoHeader.webp';
import ListagemDeIngredientes from '../../components/listagemDeIngredientes/ListagemDeIngredientes';
import { useScrollReveal } from '../../lib/useScrollReveal';
import { Plus } from 'lucide-react';

export default function Ingredientes() {
  const headerReveal = useScrollReveal<HTMLDivElement>();
  const listReveal = useScrollReveal<HTMLDivElement>();

  return (
    <div id={styles.conteudoReceitas}>
      <div
        id={styles.conteudoHeader}
        ref={headerReveal.ref}
        className={`${styles.header_animated} ${headerReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <img src={imagemDoHeader} alt="Ingredientes" id={styles.imagemDoHeader} />
        <div id={styles.overlayHeader}></div>
        <div id={styles.textoHeader}>
          <h1 id={styles.tituloIngredientes}>Ingredientes</h1>
          <span id={styles.descricaoHeader}>Los ingredientes que componen y dan vida a la cocina argentina</span>
        </div>
      </div>

      <div className={styles.actionBar}>
        <span className={styles.section_count}>Explora los sabores autóctonos</span>
        <Link to="/criar-ingredientes" id={styles.inserirIngrediente}>
          <Plus size={16} />
          <span>AGREGAR INGREDIENTE</span>
        </Link>
      </div>

      <div
        ref={listReveal.ref}
        className={`${styles.list_animated} ${listReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <ListagemDeIngredientes />
      </div>
    </div>
  );
}