import React, { useState, useEffect } from "react";
import styles from "./criar-receitas.module.css";
import { useNavigate } from "react-router-dom";
import InputIngrediente from "../../components/InputIngrediente/InputIngrediente";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import InputPasso from "../../components/inputPasso/inputPasso";
import { data } from "../../lib/data";
import { ImagePlus, Trash2, X } from "lucide-react";
import { formatarHorario, generatePath, gerarIdNumerico } from "../../lib/utils";
import { uploadImages } from "../../lib/api";
import { Ingrediente } from "../../lib/types";

export default function CriarReceitas() {
  const navigate = useNavigate();
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [dataIngredientes, setDataIngredientes] = useState<Ingrediente[]>([]);
  const [ingredientes, setIngredientes] = useState([
    { id: '1', nome: '', imagemURL: '', quantidade: '', medicao: '' },
  ]);

  const [passos, setPassos] = useState([
    { id: '1', passo: '' }
  ]);

  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [porcoes, setPorcoes] = useState<number | string>('');
  const [horas, setHoras] = useState<number | string>(0);
  const [minutos, setMinutos] = useState<number | string>(30);
  const [conselhos, setConselhos] = useState<string[]>([]);
  const [substituicoes, setSubstituicoes] = useState<string[]>([]);
  const [categoria, setCategoria] = useState('');
  const [link, setLink] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRemove = (index: number, e: React.MouseEvent) => {
    e.preventDefault();
    setImages((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const removeConselho = (e: React.MouseEvent) => {
    e.preventDefault();
    setConselhos(conselhos.slice(0, -1));
  };

  const removeSubstituicao = (e: React.MouseEvent) => {
    e.preventDefault();
    setSubstituicoes(substituicoes.slice(0, -1));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newImages: File[] = Array.from(e.target.files);
      setImages((prevImages) => [...prevImages, ...newImages]);
      const previewUrls = newImages.map((file) => URL.createObjectURL(file));
      setImagePreviews((previousPreviewUrls) => [...previousPreviewUrls, ...previewUrls]);
    }
  };

  const handleChangeIngredientes = (value: string, id: string, field: string) => {
    const updatedIngredientes = ingredientes.map((ingrediente) =>
      ingrediente.id === id ? { ...ingrediente, [field]: value } : ingrediente
    );
    setIngredientes(updatedIngredientes);
  };

  const removeIngrediente = (id: string) => {
    setIngredientes(ingredientes.filter((ing) => ing.id !== id));
  };

  const onDragEndIngredientes = (result: any) => {
    if (!result.destination) return;
    const items = [...ingredientes];
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setIngredientes(items);
  };

  const onDragEndPassos = (result: any) => {
    if (!result.destination) return;
    const items = [...passos];
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setPassos(items);
  };

  const removePasso = (id: string) => {
    setPassos(passos.filter((passo) => passo.id !== id));
  };

  const handleChangePasso = (value: string, id: string, field: string) => {
    const updatedPassos = passos.map((passo) =>
      passo.id === id ? { ...passo, [field]: value } : passo
    );
    setPassos(updatedPassos);
  };

  const handleChangeConselhos = (value: string, index: number) => {
    const newConselhos = [...conselhos];
    newConselhos[index] = value;
    setConselhos(newConselhos);
  };

  const handleChangeSubstituicoes = (value: string, index: number) => {
    const newSubstituicoes = [...substituicoes];
    newSubstituicoes[index] = value;
    setSubstituicoes(newSubstituicoes);
  };

  useEffect(() => {
    try {
      const storedData = localStorage.getItem('data');
      if (storedData) {
        const ingredientesStoredData = JSON.parse(storedData).ingredientes;
        setDataIngredientes(ingredientesStoredData || data.ingredientes);
      } else {
        setDataIngredientes(data.ingredientes);
      }
    } catch {
      setDataIngredientes(data.ingredientes);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!titulo.trim()) {
      alert("Introduce un título para la receta.");
      return;
    }

    if (!categoria) {
      alert("Selecciona una categoría para la receta.");
      return;
    }

    if (ingredientes.length === 0 || !ingredientes[0].nome) {
      alert("La receta necesita al menos un ingrediente válido.");
      return;
    }

    if (passos.length === 0 || !passos[0].passo) {
      alert("La receta necesita al menos un paso de preparación.");
      return;
    }

    let videoId = '';
    if (link.trim()) {
      const regex = /(?:https?:\/\/(?:www\.)?youtube\.com\/(?:[^\/\n\s]+\/\S+|(?:v|e(?:mbed)?)\/|(?:watch\?v=))([a-zA-Z0-9_-]{11}))/;
      const match = link.match(regex);
      if (match && match[1]) {
        videoId = match[1];
      }
    }

    setIsSubmitting(true);

    try {
      // Faz o upload resiliente via api.ts com fallback automático
      let imagensFormatadas: string[] = [];
      if (images.length > 0) {
        imagensFormatadas = await uploadImages(images);
      } else if (imagePreviews.length > 0) {
        imagensFormatadas = imagePreviews;
      } else {
        imagensFormatadas = ["/imagens/receitas/locro-criollo.png"];
      }

      const ingredientesFormatados = ingredientes.map(({ nome, quantidade, medicao }) => {
        const achado = dataIngredientes.find((i) => i.nome.toLowerCase() === nome.toLowerCase());
        return {
          ingrediente: {
            id: achado ? achado.id : gerarIdNumerico(),
            nome: nome,
            imagemURL: achado ? achado.imagemURL : "/imagens/ingredientes/cebolla.jpg",
            path: achado ? achado.path : generatePath('ingrediente', nome),
          },
          quantidade: Number(quantidade) || 1,
          medicao: medicao || "unidad",
        };
      });

      const passosFormatados = passos.map((p) => p.passo).filter(Boolean);

      const novaReceita = {
        id: gerarIdNumerico(),
        nome: titulo,
        categoria: data.categorias.find((c) => c.titulo === categoria) || data.categorias[0],
        descricao: descricao || titulo,
        ingredientes: ingredientesFormatados,
        imagensURL: imagensFormatadas,
        tempoDePreparacao: formatarHorario(Number(horas) || 0, Number(minutos) || 0),
        passos: passosFormatados,
        path: generatePath('receita', titulo),
        substituicoes: substituicoes.filter(Boolean),
        conselhos: conselhos.filter(Boolean),
        visaoGeral: descricao || titulo,
        porcoes: Number(porcoes) || 4,
        videoId: videoId,
      };

      const raw = localStorage.getItem('data');
      const store = raw ? JSON.parse(raw) : { ...data };
      store.receitas = store.receitas || [];
      store.receitas.push(novaReceita);
      localStorage.setItem('data', JSON.stringify(store));

      alert("¡Receta guardada con éxito!");
      navigate(novaReceita.path);
    } catch (error) {
      console.error("Error al guardar la receta:", error);
      alert("Error al guardar la receta: " + error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/categorias');
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form_wrapper}>
      <div className={styles.outer_container}>
        <section className={styles.main_topic_container}>
          <h1>Agregar una receta</h1>
          <p className={styles.paragrafo}>
            ¿Te sientes como un chef apasionado? Comparte tu receta tradicional argentina y deja tu huella en nuestra cocina.
          </p>
        </section>

        <div className={styles.linha_divisoria}></div>

        <section className={styles.adicionar_img_container}>
          <label className={styles.button_adicionar_img} htmlFor="botaoAdicionarImagem">
            <ImagePlus size={20} />
            <span>Añadir fotos</span>
            <input
              id="botaoAdicionarImagem"
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </label>
        </section>

        {imagePreviews.length > 0 && (
          <section className={styles.media_section}>
            <label className={styles.label_input}>Fotos seleccionadas ({imagePreviews.length})</label>
            <div className={styles.images}>
              {imagePreviews.map((url, index) => (
                <div key={index} className={styles.image_preview_container}>
                  <img src={url} alt={`preview-${index}`} className={styles.image_preview} />
                  <button
                    type="button"
                    className={styles.delete_image_preview}
                    onClick={(e) => handleRemove(index, e)}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className={styles.input_container}>
          <label className={styles.label_input}>Título de la receta *</label>
          <input
            type="text"
            value={titulo}
            placeholder="Ej: Locro Norteño, Empanadas Salteñas..."
            onChange={(e) => setTitulo(e.target.value)}
            className={styles.input_titulo}
            required
          />
        </section>

        <section className={styles.input_container}>
          <label className={styles.label_input}>Categoría *</label>
          <select
            value={categoria}
            className={styles.categoria_select}
            onChange={(e) => setCategoria(e.target.value)}
            required
          >
            <option value="">Selecciona una categoría de comida</option>
            {data.categorias.map((cat) => (
              <option key={cat.titulo} value={cat.titulo}>
                {cat.titulo}
              </option>
            ))}
          </select>
        </section>

        <section className={styles.input_container}>
          <label className={styles.label_input}>Enlace de vídeo de YouTube (opcional)</label>
          <input
            type="text"
            value={link}
            placeholder="Ej: https://www.youtube.com/watch?v=..."
            onChange={(e) => setLink(e.target.value)}
            className={styles.input_titulo}
          />
        </section>

        <section className={styles.input_container}>
          <label className={styles.label_input}>Descripción y contexto *</label>
          <textarea
            rows={4}
            value={descricao}
            placeholder="Describe el origen del plato, ocasiones para disfrutarlo y sabores que despierta..."
            onChange={(e) => setDescricao(e.target.value)}
            className={styles.input_descricao}
            required
          />
        </section>

        <div className={styles.info_row}>
          <section className={styles.minor_info_col}>
            <label className={styles.label_input}>Porciones *</label>
            <input
              type="number"
              min="1"
              className={styles.input_porcoes}
              placeholder="Ej: 4"
              value={porcoes}
              onChange={(e) => setPorcoes(e.target.value)}
              required
            />
          </section>

          <section className={styles.minor_info_col}>
            <label className={styles.label_input}>Tiempo de preparación *</label>
            <div className={styles.tempo_inputs}>
              <div className={styles.tempo_field}>
                <input
                  type="number"
                  min="0"
                  className={styles.input_tempo}
                  placeholder="Horas"
                  value={horas}
                  onChange={(e) => setHoras(e.target.value)}
                  required
                />
                <span>hrs</span>
              </div>
              <div className={styles.tempo_field}>
                <input
                  type="number"
                  min="0"
                  max="59"
                  className={styles.input_tempo}
                  placeholder="Min"
                  value={minutos}
                  onChange={(e) => setMinutos(e.target.value)}
                  required
                />
                <span>min</span>
              </div>
            </div>
          </section>
        </div>

        <div className={styles.linha_divisoria}></div>

        <section className={styles.ingredientes_main_container}>
          <div className={styles.ingredientes_header_container}>
            <label className={styles.label_input}>Ingredientes</label>
            <p>Especifica las cantidades y medidas. Puedes reordenar arrastrando cada item.</p>
          </div>
          <button
            type="button"
            className={styles.botao_add_ingrediente}
            onClick={() =>
              setIngredientes([
                ...ingredientes,
                { id: String(Date.now()), nome: '', imagemURL: '', quantidade: '', medicao: '' },
              ])
            }
          >
            + Añadir ingrediente
          </button>

          <div className={styles.ingredientes_container}>
            <DragDropContext onDragEnd={onDragEndIngredientes}>
              <Droppable droppableId="droppable-ingredientes" direction="vertical">
                {(provided) => (
                  <div
                    className={styles.droppableContainer}
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                  >
                    {ingredientes.map((ingrediente, index) => (
                      <Draggable key={ingrediente.id} draggableId={ingrediente.id} index={index}>
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                          >
                            <InputIngrediente
                              ingrediente={ingrediente}
                              ingredientes={dataIngredientes}
                              onChange={handleChangeIngredientes}
                              onRemove={removeIngrediente}
                            />
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </DragDropContext>
          </div>
        </section>

        <div className={styles.linha_divisoria}></div>

        <section className={styles.ingredientes_main_container}>
          <div className={styles.ingredientes_header_container}>
            <label className={styles.label_input}>Instrucciones de preparación</label>
            <p className={styles.paragrafo}>Detalla cada paso de cocción en orden. Puedes arrastrar para reordenar.</p>
          </div>
          <button
            type="button"
            className={styles.botao_add_ingrediente}
            onClick={() =>
              setPassos([...passos, { id: String(Date.now()), passo: '' }])
            }
          >
            + Añadir paso
          </button>

          <div className={styles.passos_container}>
            <DragDropContext onDragEnd={onDragEndPassos}>
              <Droppable droppableId="droppable-passos" direction="vertical">
                {(provided) => (
                  <div
                    className={styles.droppableContainer}
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                  >
                    {passos.map((passo, index) => (
                      <Draggable key={passo.id} draggableId={passo.id} index={index}>
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                          >
                            <InputPasso
                              passo={passo}
                              onChange={handleChangePasso}
                              onRemove={removePasso}
                            />
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </DragDropContext>
          </div>
        </section>

        <div className={styles.linha_divisoria}></div>

        <section className={styles.conselhos_container}>
          <div className={styles.ingredientes_header_container}>
            <label className={styles.label_input}>Consejos de cocina (opcional)</label>
            <p className={styles.paragrafo}>Trucos de temperatura, reposo o acompañamientos recomendados.</p>
          </div>
          <button
            type="button"
            className={styles.botao_add_ingrediente}
            onClick={() => setConselhos([...conselhos, ""])}
          >
            + Añadir consejo
          </button>
          <div className={styles.conselhos_input_container}>
            {conselhos.map((conselho, index) => (
              <div key={index} className={styles.conselhos_input_list}>
                <input
                  type="text"
                  value={conselho}
                  onChange={(e) => handleChangeConselhos(e.target.value, index)}
                  placeholder="Ej: Dejar reposar la masa en frío por 30 minutos..."
                  className={styles.input_titulo}
                />
                <button type="button" onClick={(e) => removeConselho(e)} className={styles.btn_remove_small} title="Eliminar consejo">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </section>

        <div className={styles.linha_divisoria}></div>

        <section className={styles.conselhos_container}>
          <div className={styles.ingredientes_header_container}>
            <label className={styles.label_input}>Sustituciones posibles (opcional)</label>
            <p className={styles.paragrafo}>Alternativas de ingredientes para personas con restricciones o diferentes gustos.</p>
          </div>
          <button
            type="button"
            className={styles.botao_add_ingrediente}
            onClick={() => setSubstituicoes([...substituicoes, ""])}
          >
            + Añadir sustitución
          </button>
          <div className={styles.conselhos_input_container}>
            {substituicoes.map((substituicao, index) => (
              <div key={index} className={styles.conselhos_input_list}>
                <input
                  type="text"
                  value={substituicao}
                  onChange={(e) => handleChangeSubstituicoes(e.target.value, index)}
                  placeholder="Ej: Puedes sustituir la carne de cerdo por carne vacuna..."
                  className={styles.input_titulo}
                />
                <button type="button" onClick={(e) => removeSubstituicao(e)} className={styles.btn_remove_small} title="Eliminar sustitución">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </section>

        <div className={styles.linha_divisoria}></div>

        <section className={styles.end_container}>
          <button type="button" className={`${styles.cancel_button} ${styles.button}`} onClick={handleCancel}>
            Cancelar
          </button>
          <button type="submit" className={`${styles.save_button} ${styles.button}`} disabled={isSubmitting}>
            {isSubmitting ? "Guardando receta..." : "Guardar receta"}
          </button>
        </section>

        <p className={styles.ending_paragraph}>
          De La Cocina promueve el respeto por la cultura y recetas tradicionales. Al publicar, asegúrate de describir preparaciones con cariño y autenticidad.
        </p>
      </div>
    </form>
  );
}
