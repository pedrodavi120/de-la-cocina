import React from 'react';
import styles from './feedback.module.css';
import { User } from 'lucide-react';

export default function Feedback(props) {
    return (
        <article className={styles.feedback_container}>
            <p>{props.comentario}</p>
            <div className={styles.feedback_description_container}>
                {props.foto ? (
                    <img src={props.foto} alt={props.usuario} className={styles.feedback_avatar} />
                ) : (
                    <div className={styles.avatar_circle} style={{ width: 44, height: 44, borderRadius: '50%', background: '#E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4B5563', flexShrink: 0 }}>
                        <User size={22} />
                    </div>
                )}
                <div className={styles.feedback_autor_data_container}>
                    <span id={styles.username}>{props.usuario}</span>
                    <span className={styles.user_role}>Cocinero Aficionado</span>
                </div>
            </div>
        </article>
    );
}