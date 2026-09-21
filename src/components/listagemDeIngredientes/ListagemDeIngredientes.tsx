import { useEffect, useState } from 'react';
import styles from './listagem.module.css';
import Ingrediente from '../ingrediente/Ingrediente';
import { Link } from 'react-router-dom';
import { Ingrediente as IngredienteType } from '../../lib/types';
import { data } from '../../lib/data';

export default function ListagemDeIngredientes() {
  const [ingredientes, setIngredientes] = useState<IngredienteType[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('data');
      if (stored) {
        const parsed = JSON.parse(stored);
        setIngredientes(parsed.ingredientes || data.ingredientes);
      } else {
        setIngredientes(data.ingredientes);
      }
    } catch {
      setIngredientes(data.ingredientes);
    }
  }, []);

  return (
    <div id={styles.grupoReceitas}>
      <div className={styles.fileiraDeReceitas}>
        {ingredientes.map((ingrediente) => (
          <Link to={ingrediente.path} key={ingrediente.id || ingrediente.path} className={styles.ingredient_link}>
            <Ingrediente ingrediente={ingrediente} />
          </Link>
        ))}
      </div>
    </div>
  );
}
