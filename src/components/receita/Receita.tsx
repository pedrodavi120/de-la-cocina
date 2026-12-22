import React from 'react';
import styles from "./receita.module.css";
import { formatarTempo, safeImageUrl } from '../../lib/utils';
import { Receitas as ReceitaType } from '../../lib/types';
import { ShoppingBag, Clock, ChevronRight } from 'lucide-react';

interface ReceitaProps {
  receita: ReceitaType;
}

export default function Receita({ receita }: ReceitaProps) {
  const defaultImage = safeImageUrl(
    (receita.imagensURL && receita.imagensURL.length > 0) ? receita.imagensURL[0] : undefined,
    '/imagens/receitas/pratos_principais.webp'
  );

  const ingredientesCount = receita.ingredientes ? receita.ingredientes.length : 0;
  const tempoStr = receita.tempoDePreparacao ? formatarTempo(receita.tempoDePreparacao) : 'N/A';

  return (
    <article className={styles.receita}>
      <div className={styles.image_container}>
        <img src={defaultImage} alt={receita.nome} loading="lazy" />
        <span className={styles.badge_categoria}>{receita.categoria?.titulo || 'Receta'}</span>
      </div>
      <div className={styles.body_container}>
        <h3 className={styles.receita_nome}>{receita.nome}</h3>
        <p className={styles.receita_desc}>{receita.descricao}</p>
        
        <div className={styles.info_container}>
          <div className={styles.info_item}>
            <ShoppingBag size={14} aria-hidden="true" />
            <span>{ingredientesCount} ingredientes</span>
          </div>
          <div className={styles.info_item}>
            <Clock size={14} aria-hidden="true" />
            <span>{tempoStr}</span>
          </div>
        </div>

        <div className={styles.cozinhar_container}>
          <span>Ver Receta</span>
          <ChevronRight size={16} aria-hidden="true" />
        </div>
      </div>
    </article>
  );
}