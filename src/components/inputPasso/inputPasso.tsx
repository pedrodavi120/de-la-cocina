import React, { useState } from 'react'
import styles from './inputPasso.module.css';
import { GripVertical, Trash2 } from "lucide-react";

export default function InputPasso({passo, onChange, onRemove}) {
    const [nome, setNome] = useState('');
    const handleChange = (e, field) => {
        setNome(e.target.value);
        onChange(e.target.value, passo.id, field);
    }

    return (
        <div className={styles.passos_container}>
            <div className={styles.passo_input_container}>
                <button type="button" className={styles.reorder_btn} title="Reordenar">
                    <GripVertical size={18} color="#888888" />
                </button>
                <input
                    type="text"
                    className={styles.input_passo}
                    value={passo.passo}
                    placeholder="Describe este paso de la preparación..."
                    onChange={(e) => handleChange(e, 'passo')}
                    required
                />
                <button type="button" onClick={() => onRemove(passo.id)} className={styles.botao_remover} title="Eliminar paso">
                    <Trash2 size={18} color="#DC2626" />
                </button>
            </div>
        </div>
    )
}
