import { useParams, useNavigate, Link } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import styles from '../criaringredientes/criar-ingredientes.module.css';
import { Ingrediente } from '../../lib/types';
import { ImagePlus, X } from "lucide-react";
import { updateIngrediente, uploadImages } from '../../lib/api';
import { data } from '../../lib/data';

export default function EditarIngrediente() {
  const navigate = useNavigate();
  const { idIngrediente } = useParams();
  const [ingrediente, setIngrediente] = useState<Ingrediente | null>(null);
  const [image, setImage] = useState<File | null>(null);
  const [nome, setNome] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!idIngrediente) return;

    try {
      const storedData = localStorage.getItem('data');
      const parsed = storedData ? JSON.parse(storedData) : { ...data };
      const ingredientes: Ingrediente[] = parsed.ingredientes || data.ingredientes;
      const achado = ingredientes.find((i) => i.id === parseInt(idIngrediente));

      if (achado) {
        setIngrediente(achado);
        setNome(achado.nome);
        setImagePreview(achado.imagemURL);
      }
    } catch (err) {
      console.error("Error cargando ingrediente:", err);
    }
  }, [idIngrediente]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nome.trim()) {
      alert("Por favor, introduce el nombre del ingrediente.");
      return;
    }

    setIsSubmitting(true);

    try {
      let finalImageUrl = imagePreview || "/imagens/ingredientes/cebolla.webp";

      if (image) {
        const uploaded = await uploadImages([image]);
        if (uploaded.length > 0) {
          finalImageUrl = uploaded[0];
        }
      }

      const stored = localStorage.getItem('data');
      const dados = stored ? JSON.parse(stored) : { ...data };
      dados.ingredientes = dados.ingredientes || [];

      const idx = dados.ingredientes.findIndex((i: Ingrediente) => i.id === parseInt(idIngrediente || ''));
      if (idx !== -1) {
        const updatedPayload = {
          ...dados.ingredientes[idx],
          nome: nome.trim(),
          imagemURL: finalImageUrl,
        };
        const updatedRemote = await updateIngrediente(updatedPayload.id, updatedPayload);
        dados.ingredientes[idx] = updatedRemote || updatedPayload;

        // Atualiza também referências dentro das receitas se o nome mudou
        if (ingrediente && ingrediente.nome !== nome.trim()) {
          dados.receitas = (dados.receitas || []).map((rec: any) => {
            if (!rec.ingredientes) return rec;
            const updatedIngs = rec.ingredientes.map((item: any) => {
              if (item.ingrediente?.id === ingrediente.id || item.ingrediente?.nome === ingrediente.nome) {
                return {
                  ...item,
                  ingrediente: {
                    ...item.ingrediente,
                    nome: nome.trim(),
                    imagemURL: finalImageUrl,
                  },
                };
              }
              return item;
            });
            return { ...rec, ingredientes: updatedIngs };
          });
        }

        localStorage.setItem('data', JSON.stringify(dados));
        alert("¡Ingrediente actualizado con éxito!");
        navigate(dados.ingredientes[idx].path || "/ingredientes");
      } else {
        alert("No se encontró el ingrediente para actualizar.");
        navigate("/ingredientes");
      }
    } catch (error) {
      console.error("Error al actualizar ingrediente:", error);
      alert("Error al actualizar ingrediente: " + error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/ingredientes');
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImage(file);
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  if (!ingrediente) {
    return (
      <div className={styles.not_found_card}>
        <h1>Ingrediente no encontrado</h1>
        <Link to="/ingredientes" className={styles.back_link}>
          ← Volver a Ingredientes
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form_wrapper}>
      <div className={styles.outer_container}>
        <section className={styles.main_topic_container}>
          <h1>Editar ingrediente</h1>
          <p className={styles.paragrafo}>Actualiza la información o imagen del ingrediente.</p>
        </section>

        <div className={styles.linha_divisoria}></div>

        <section className={styles.adicionar_img_container}>
          <label className={styles.button_adicionar_img} htmlFor="botaoEditarIngredienteFoto">
            <ImagePlus size={20} />
            <span>Cambiar foto</span>
            <input
              id="botaoEditarIngredienteFoto"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </label>
        </section>

        {imagePreview && (
          <div className={styles.image_preview_container}>
            <img src={imagePreview} alt="Preview" className={styles.image_preview} />
            <button
              type="button"
              className={styles.delete_image_preview}
              onClick={() => { setImage(null); setImagePreview(''); }}
            >
              <X size={16} />
            </button>
          </div>
        )}

        <section className={styles.input_container}>
          <label className={styles.label_input}>Nombre del ingrediente *</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className={styles.input_titulo}
            required
          />
        </section>

        <section className={styles.end_container}>
          <button type="button" className={`${styles.cancel_button} ${styles.button}`} onClick={handleCancel}>
            Cancelar
          </button>
          <button type="submit" className={`${styles.save_button} ${styles.button}`} disabled={isSubmitting}>
            {isSubmitting ? "Actualizando..." : "Actualizar ingrediente"}
          </button>
        </section>
      </div>
    </form>
  );
}
