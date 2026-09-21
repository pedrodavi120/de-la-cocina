import React, { useState } from 'react';
import styles from './inputIngrediente.module.css';
import { GripVertical, Trash2 } from "lucide-react";
import { medicoes } from '../../lib/constants';

export default function InputIngrediente({ ingredientes, ingrediente, onChange, onRemove }: any) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, field: string) => {
    const value = e.target.value;
    onChange(value, ingrediente.id, field);
  };

  return (
    <div className={styles.input_adicionar_ingrediente}>
      {/* Botão de reorder */}
      <button type="button" className={styles.reorder_btn} title="Reordenar">
        <GripVertical size={18} color="#888888" />
      </button>

      {/* Campo de quantidade */}
      <input
        type="number"
        value={ingrediente.quantidade}
        onChange={(e) => handleChange(e, 'quantidade')}
        placeholder="Cantidad"
        className={styles.input_quantidade}
        required
      />

      {/* Campo de medição */}
      <select
        value={ingrediente.medicao}
        onChange={(e) => handleChange(e, 'medicao')}
        className={styles.input_medicao}
        required
      >
        <option disabled value="">Medición</option>
        {medicoes.map((medicao) => (
          <option key={medicao} value={medicao}>{medicao}</option>
        ))}
      </select>

      <select
        value={ingrediente.nome}
        onChange={(e) => handleChange(e, 'nome')}
        className={styles.input_produto}
        required
      >
        <option disabled value="">Selecciona un producto</option>
        {ingredientes.map((item: any) => (
          <option key={item.id || item.nome} value={item.nome}>{item.nome}</option>
        ))}
      </select>

        {/* Botão de remover */}
        <button type="button" className={styles.remove_btn} onClick={() => onRemove(ingrediente.id)} title="Eliminar ingrediente">
          <Trash2 size={18} color="#DC2626" />
        </button>
      </div>
    );
  };