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
    <article className={styles.main_container}>
      <div className={styles.image_wrapper}>
        <img src={displayImage} alt={categoria.titulo} loading="lazy" />
      </div>
      <div className={styles.content}>
        <h3>{categoria.titulo}</h3>
        <p>{categoria.descricao}</p>
      </div>
    </article>
  );
}