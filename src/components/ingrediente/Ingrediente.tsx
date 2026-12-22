import React from 'react';
import styles from './ingrediente.module.css';
import { Ingrediente as IngredienteType } from '../../lib/types';
import { safeImageUrl } from '../../lib/utils';
import { ArrowRight } from 'lucide-react';

interface IngredienteProps {
  ingrediente: IngredienteType;
}

export default function Ingrediente({ ingrediente }: IngredienteProps) {
  return (
    <div className={styles.ingrediente_card}> 
      <div className={styles.imagem_container}>
        <img src={safeImageUrl(ingrediente.imagemURL, '/imagens/ingredientes/cebolla.webp')} alt={ingrediente.nome} loading="lazy" />
      </div>
      <div className={styles.info_container}>
        <p className={styles.nomeReceita}>{ingrediente.nome}</p>
        <span className={styles.badge_view}>
          Ver recetas <ArrowRight size={13} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: 2 }} />
        </span>
      </div>
    </div>
  );
}
