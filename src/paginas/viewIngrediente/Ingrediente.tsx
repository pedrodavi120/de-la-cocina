import { useState, useEffect } from 'react';
import styles from './ingrediente.module.css';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import Receita from '../../components/receita/Receita';
import { Ingrediente as IngredienteType, Receitas as ReceitaType } from '../../lib/types';
import { data } from '../../lib/data';
import { deleteIngrediente } from '../../lib/api';
import { safeImageUrl } from '../../lib/utils';
import { Edit3, Trash2 } from 'lucide-react';

export default function Ingrediente() {
  const [ingrediente, setIngrediente] = useState<IngredienteType | undefined>(undefined);
  const [receitas, setReceitas] = useState<ReceitaType[]>([]);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const path = location.pathname;
    let dadosIngredientes: IngredienteType[] = [];
    let receitasData: ReceitaType[] = [];

    try {
      const stored = localStorage.getItem('data');
      if (stored) {
        const dados = JSON.parse(stored);
        dadosIngredientes = dados.ingredientes || data.ingredientes;
        receitasData = dados.receitas || data.receitas;
      } else {
        dadosIngredientes = data.ingredientes;
        receitasData = data.receitas;
      }
    } catch {
      dadosIngredientes = data.ingredientes;
      receitasData = data.receitas;
    }

    const ingredienteEncontrado = dadosIngredientes.find((item) => item.path === path);
    setIngrediente(ingredienteEncontrado);

    if (ingredienteEncontrado) {
      const nomeBuscado = ingredienteEncontrado.nome.toLowerCase().trim();
      const relacionadas = receitasData.filter((r) =>
        r.ingredientes?.some(
          (ing) => ing.ingrediente?.nome.toLowerCase().trim() === nomeBuscado
        )
      );
      setReceitas(relacionadas);
    }
  }, [location.pathname]);

  const handleDelete = async () => {
    if (!ingrediente) return;
    const response = window.confirm(`¿Estás seguro de que deseas eliminar el ingrediente "${ingrediente.nome}"?`);
    if (response) {
      try {
        await deleteIngrediente(ingrediente.id);
        const stored = localStorage.getItem('data');
        const dados = stored ? JSON.parse(stored) : { ...data };
        dados.ingredientes = (dados.ingredientes || []).filter(
          (item: IngredienteType) => item.path !== ingrediente.path
        );
        localStorage.setItem('data', JSON.stringify(dados));
        navigate('/ingredientes');
      } catch (err) {
        console.error("Error al eliminar ingrediente:", err);
      }
    }
  };

  return (
    <div className={styles.container}>
      {ingrediente ? (
        <>
          <section className={styles.top_container}>
            <div>
              <span className={styles.breadcrumb}>
                <Link to="/ingredientes">Ingredientes</Link> / {ingrediente.nome}
              </span>
              <h1>{ingrediente.nome}</h1>
            </div>
            <div className={styles.action_buttons}>
              <Link to={`/editar-ingrediente/${ingrediente.id}`} className={styles.action_btn}>
                <Edit3 size={16} />
                <span>Editar</span>
              </Link>
              <button onClick={handleDelete} className={`${styles.action_btn} ${styles.delete_btn}`}>
                <Trash2 size={16} />
                <span>Eliminar</span>
              </button>
            </div>
          </section>

          <section className={styles.image_container}>
            <img src={safeImageUrl(ingrediente.imagemURL, '/imagens/ingredientes/cebolla.webp')} alt={ingrediente.nome} />
          </section>

          <section className={styles.receitas_header_container}>
            <h2>Recetas que utilizan {ingrediente.nome}</h2>
            <div className={styles.receitas_container}>
              {receitas.length > 0 ? (
                receitas.map((receita) => (
                  <Link to={receita.path} key={receita.id || receita.path} className={styles.rec_link}>
                    <Receita receita={receita} />
                  </Link>
                ))
              ) : (
                <div className={styles.empty_recipes}>
                  <p>Aún no hay recetas registradas con este ingrediente.</p>
                  <Link to="/criar-receitas" className={styles.add_rec_btn}>
                    Crear receta con {ingrediente.nome}
                  </Link>
                </div>
              )}
            </div>
          </section>
        </>
      ) : (
        <div className={styles.not_found}>
          <h1>Ingrediente no encontrado</h1>
          <p>El ingrediente solicitado no existe o fue eliminado.</p>
          <Link to="/ingredientes" className={styles.back_btn}>
            ← Volver a Ingredientes
          </Link>
        </div>
      )}
    </div>
  );
}
