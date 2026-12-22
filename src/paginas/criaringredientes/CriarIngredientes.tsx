import React, { useState } from "react";
import styles from "./criar-ingredientes.module.css";
import { useNavigate } from "react-router-dom";
import { ImagePlus, X } from "lucide-react";
import { generatePath, gerarIdNumerico } from "../../lib/utils";
import { createIngrediente, uploadImages } from "../../lib/api";
import { data } from "../../lib/data";

export default function CriarIngredientes() {
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [nome, setNome] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleRemove = (e: React.MouseEvent) => {
    e.preventDefault();
    setImage(null);
    setImagePreview(null);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImage(file);
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nome.trim()) {
      alert("Por favor, introduce el nombre del ingrediente.");
      return;
    }

    setIsSubmitting(true);

    try {
      let finalImageUrl = "/imagens/ingredientes/cebolla.webp";

      if (image) {
        const uploaded = await uploadImages([image]);
        if (uploaded.length > 0) {
          finalImageUrl = uploaded[0];
        }
      }

      const payload = {
        nome: nome.trim(),
        imagemURL: finalImageUrl,
        path: generatePath('ingrediente', nome.trim()),
      };

      const createdRemote = await createIngrediente(payload);
      const novoIngrediente = createdRemote || {
        id: gerarIdNumerico(),
        ...payload,
      };

      const stored = localStorage.getItem('data');
      const dados = stored ? JSON.parse(stored) : { ...data };
      dados.ingredientes = dados.ingredientes || [];
      dados.ingredientes.push(novoIngrediente);
      localStorage.setItem('data', JSON.stringify(dados));

      alert("¡Ingrediente guardado con éxito!");
      navigate(novoIngrediente.path);
    } catch (error) {
      console.error("Error al guardar ingrediente:", error);
      alert("Error al guardar ingrediente: " + error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate("/ingredientes");
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form_wrapper}>
      <div className={styles.outer_container}>
        <section className={styles.main_topic_container}>
          <h1>Agregar ingrediente</h1>
          <p className={styles.paragrafo}>¡Suma los ingredientes que no pueden faltar en la cocina tradicional argentina!</p>
        </section>

        <div className={styles.linha_divisoria}></div>

        <section className={styles.adicionar_img_container}>
          <label className={styles.button_adicionar_img} htmlFor="botaoAdicionarIngredienteFoto">
            <ImagePlus size={20} />
            <span>{imagePreview ? 'Cambiar foto' : 'Añadir foto'}</span>
            <input
              id="botaoAdicionarIngredienteFoto"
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
              onClick={handleRemove}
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
            placeholder="Ej: Chimichurri casero, Dulce de leche..."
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
            {isSubmitting ? "Guardando..." : "Guardar ingrediente"}
          </button>
        </section>
      </div>
    </form>
  );
}