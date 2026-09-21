import React from 'react';
import styles from './categoria.module.css';
import { Categoria as CategoriaType } from '../../lib/types';

interface CategoriaProps {
  categoria: CategoriaType;
  imagem?: string;
}

export default function Categoria({ categoria, imagem }: CategoriaProps) {
  const displayImage = imagem || categoria.imagemURL;

  return (
    <div className={styles.categoria_container}>
      <div className={styles.image_wrapper}>
        <img src={displayImage} alt={categoria.titulo} loading="lazy" />
      </div>
      <div className={styles.details_container}>
        <div className={styles.title_row}>
          <h3>{categoria.titulo}</h3>
          <span className={styles.explore_arrow}>→</span>
        </div>
        <p>{categoria.descricao}</p>
      </div>
    </div>
  );
}
