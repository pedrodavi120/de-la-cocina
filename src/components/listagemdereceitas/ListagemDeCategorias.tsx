import styles from "./listagemDeCategorias.module.css";
import { data } from '../../lib/data';
import Categoria from '../categoria/Categoria';
import { Link } from 'react-router-dom';

export default function ListagemDeCategorias() {
  return (
    <section id={styles.listagem_receitas}>
      <h2>Tipos de Comida</h2>
      <div id={styles.container_receitas}>
        {data.categorias.map((categoria) => (
          <Link to={categoria.path} key={categoria.path} className={styles.category_link}>
            <Categoria categoria={categoria} />
          </Link>
        ))}
      </div>
    </section>
  );
}