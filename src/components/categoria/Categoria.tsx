import React from 'react';
import styles from './categoria.module.css';
import { Categoria as CategoriaType } from '../../lib/types';

interface CategoriaProps {
  categoria: CategoriaType;
}

export default function Categoria({ categoria }: CategoriaProps) {
  return (
    <div className={styles.categoria_container}>
      <div className={styles.image_wrapper}>
        <img src={categoria.imagemURL} alt={categoria.titulo} loading="lazy" />
      </div>
      <div className={styles.details_container}>
        <h3>{categoria.titulo}</h3>
        <p>{categoria.descricao}</p>
      </div>
    </div>
  );
}
