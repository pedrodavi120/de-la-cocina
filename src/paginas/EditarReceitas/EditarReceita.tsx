import React, { useState, useEffect } from "react";
import styles from "./editarReceitas.module.css";
import { useNavigate, useParams } from "react-router-dom";
import InputIngrediente from "../../components/InputIngrediente/InputIngrediente";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import InputPasso from "../../components/inputPasso/inputPasso";
import { data } from "../../lib/data";
import { ImagePlus, X } from "lucide-react";
import { extrairHorasMinutos, formatarHorario, generatePath } from "../../lib/utils";
import { uploadImages } from "../../lib/api";
import { Ingrediente, Receitas } from "../../lib/types";

export default function EditarReceita() {
  const { idReceita } = useParams();
  const navigate = useNavigate();
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [imagensExistentes, setImagensExistentes] = useState<string[]>([]);
  const [dataIngredientes, setDataIngredientes] = useState<Ingrediente[]>([]);
  const [ingredientes, setIngredientes] = useState([
    { id: '1', nome: '', imagemURL: '', quantidade: '', medicao: '' },
  ]);
  const [passos, setPassos] = useState([{ id: '1', passo: '' }]);

  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [porcoes, setPorcoes] = useState<number | string>(4);
  const [horas, setHoras] = useState<number | string>(1);
  const [minutos, setMinutos] = useState<number | string>(0);
  const [conselhos, setConselhos] = useState<string[]>([]);
  const [substituicoes, setSubstituicoes] = useState<string[]>([]);
  const [categoria, setCategoria] = useState('');
  const [link, setLink] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRemove = (index: number, e: React.MouseEvent) => {
    e.preventDefault();
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
    setImages((prev) => prev.filter((_, i) => i !== index));
    setImagensExistentes((prev) => prev.filter((_, i) => i !== index));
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
      setImages((prev) => [...prev, ...newImages]);
      const previewUrls = newImages.map((file) => URL.createObjectURL(file));
      setImagePreviews((prev) => [...prev, ...previewUrls]);
    }
  };

  const handleChangeIngredientes = (value: string, id: string, field: string) => {
    const updated = ingredientes.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    setIngredientes(updated);
  };

  const removeIngrediente = (id: string) => {
    setIngredientes(ingredientes.filter((ing) => ing.id !== id));
  };

  const onDragEndIngredientes = (result: any) => {
    if (!result.destination) return;
    const items = [...ingredientes];
    const [reordered] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reordered);
    setIngredientes(items);
  };

  const onDragEndPassos = (result: any) => {
    if (!result.destination) return;
    const items = [...passos];
    const [reordered] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reordered);
    setPassos(items);
  };

  const removePasso = (id: string) => {
    setPassos(passos.filter((p) => p.id !== id));
  };

  const handleChangePasso = (value: string, id: string, field: string) => {
    const updated = passos.map((p) =>
      p.id === id ? { ...p, [field]: value } : p
    );
    setPassos(updated);
  };

  const handleChangeConselhos = (value: string, index: number) => {
    const newConselhos = [...conselhos];
    newConselhos[index] = value;
    setConselhos(newConselhos);
  };

  const handleChangeSubstituicoes = (value: string, index: number) => {
    const newSub = [...substituicoes];
    newSub[index] = value;
    setSubstituicoes(newSub);
  };

  useEffect(() => {
    if (!idReceita) return;

    try {
      const stored = localStorage.getItem('data');
      const store = stored ? JSON.parse(stored) : { ...data };
      const achada: Receitas | undefined = (store.receitas || []).find(
        (r: Receitas) => r.id === parseInt(idReceita)
      );

      if (!achada) return;

      setTitulo(achada.nome);
      setDescricao(achada.descricao || achada.visaoGeral);
      setCategoria(achada.categoria?.titulo || '');
      setPorcoes(achada.porcoes || 4);

      if (achada.tempoDePreparacao) {
        try {
          const { horas: h, minutos: m } = extrairHorasMinutos(achada.tempoDePreparacao);
          setHoras(h);
          setMinutos(m);
        } catch {
          setHoras(1);
          setMinutos(0);
        }
      }

      if (achada.videoId) {
        setLink(`https://www.youtube.com/watch?v=${achada.videoId}`);
      }

      setConselhos(achada.conselhos || []);
      setSubstituicoes(achada.substituicoes || []);
      setImagensExistentes(achada.imagensURL || []);
      setImagePreviews(achada.imagensURL || []);

      if (achada.ingredientes && achada.ingredientes.length > 0) {
        setIngredientes(
          achada.ingredientes.map((ing, idx) => ({
            id: String(idx + 1),
            nome: ing.ingrediente?.nome || '',
            imagemURL: ing.ingrediente?.imagemURL || '',
            quantidade: String(ing.quantidade || 1),
            medicao: ing.medicao || 'unidad',
          }))
        );
      }

      if (achada.passos && achada.passos.length > 0) {
        setPassos(
          achada.passos.map((p, idx) => ({
            id: String(idx + 1),
            passo: p,
          }))
        );
      }

      setDataIngredientes(store.ingredientes || data.ingredientes);
    } catch (err) {
      console.error("Error cargando receta a editar:", err);
    }
  }, [idReceita]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!titulo.trim()) {
      alert("Introduce un título para la receta.");
      return;
    }

    if (!categoria) {
      alert("Selecciona una categoría.");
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
      let novasImagens: string[] = [];
      if (images.length > 0) {
        novasImagens = await uploadImages(images);
      }
      const imagensFinais = [...imagensExistentes, ...novasImagens];
      const imagensParaSalvar = imagensFinais.length > 0 ? imagensFinais : ["/imagens/receitas/locro-criollo.png"];

      const ingredientesFormatados = ingredientes.map(({ nome, quantidade, medicao }) => {
        const achado = dataIngredientes.find((i) => i.nome.toLowerCase() === nome.toLowerCase());
        return {
          ingrediente: {
            id: achado ? achado.id : 0,
            nome: nome,
            imagemURL: achado ? achado.imagemURL : "/imagens/ingredientes/cebolla.jpg",
            path: achado ? achado.path : generatePath('ingrediente', nome),
          },
          quantidade: Number(quantidade) || 1,
          medicao: medicao || "unidad",
        };
      });

      const passosFormatados = passos.map((p) => p.passo).filter(Boolean);

      const stored = localStorage.getItem('data');
      const store = stored ? JSON.parse(stored) : { ...data };
      const index = (store.receitas || []).findIndex((r: Receitas) => r.id === parseInt(idReceita || ''));

      if (index !== -1) {
        const receitaAntiga = store.receitas[index];
        store.receitas[index] = {
          ...receitaAntiga,
          nome: titulo,
          categoria: data.categorias.find((c) => c.titulo === categoria) || receitaAntiga.categoria,
          descricao: descricao || titulo,
          ingredientes: ingredientesFormatados,
          imagensURL: imagensParaSalvar,
          tempoDePreparacao: formatarHorario(Number(horas) || 0, Number(minutos) || 0),
          passos: passosFormatados,
          substituicoes: substituicoes.filter(Boolean),
          conselhos: conselhos.filter(Boolean),
          visaoGeral: descricao || titulo,
          porcoes: Number(porcoes) || 4,
          videoId: videoId,
        };

        localStorage.setItem('data', JSON.stringify(store));
        alert("¡Receta actualizada con éxito!");
        navigate(store.receitas[index].path);
      } else {
        alert("No se encontró la receta para actualizar.");
        navigate("/categorias");
      }
    } catch (err) {
      console.error("Error al actualizar la receta:", err);
      alert("Error al actualizar la receta: " + err);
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
          <h1>Editar receta</h1>
          <p className={styles.paragrafo}>Modifica las instrucciones, ingredientes o imágenes de tu receta.</p>
        </section>

        <div className={styles.linha_divisoria}></div>

        <section className={styles.adicionar_img_container}>
          <label className={styles.button_adicionar_img} htmlFor="botaoAdicionarImagemEdit">
            <ImagePlus size={20} />
            <span>Añadir más fotos</span>
            <input
              id="botaoAdicionarImagemEdit"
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
            <label className={styles.label_input}>Fotos ({imagePreviews.length})</label>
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
            <option value="">Selecciona una categoría</option>
            {data.categorias.map((cat) => (
              <option key={cat.titulo} value={cat.titulo}>
                {cat.titulo}
              </option>
            ))}
          </select>
        </section>

        <section className={styles.input_container}>
          <label className={styles.label_input}>Vídeo de YouTube (opcional)</label>
          <input
            type="text"
            value={link}
            placeholder="https://www.youtube.com/watch?v=..."
            onChange={(e) => setLink(e.target.value)}
            className={styles.input_titulo}
          />
        </section>

        <section className={styles.input_container}>
          <label className={styles.label_input}>Descripción *</label>
          <textarea
            rows={4}
            value={descricao}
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
              <Droppable droppableId="droppable-edit-ingredientes" direction="vertical">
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
              <Droppable droppableId="droppable-edit-passos" direction="vertical">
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

        <section className={styles.end_container}>
          <button type="button" className={`${styles.cancel_button} ${styles.button}`} onClick={handleCancel}>
            Cancelar
          </button>
          <button type="submit" className={`${styles.save_button} ${styles.button}`} disabled={isSubmitting}>
            {isSubmitting ? "Actualizando..." : "Actualizar receta"}
          </button>
        </section>
      </div>
    </form>
  );
}
