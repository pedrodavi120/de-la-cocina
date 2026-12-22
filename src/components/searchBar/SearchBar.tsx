import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import styles from './searchBar.module.css';
import { Search } from "lucide-react";
import { Receitas } from "../../lib/types";
import { safeImageUrl } from "../../lib/utils";
import { useLanguage } from "../../context/LanguageContext";

export default function SearchBar() {
  const [busca, setBusca] = useState("");
  const [resultado, setResultado] = useState<Receitas[]>([]);
  const [exibirResultados, setExibirResultados] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const rawData = localStorage.getItem('data');
    if (!rawData) return;
    
    let receitasData: Receitas[] = [];
    try {
      receitasData = JSON.parse(rawData).receitas || [];
    } catch {
      receitasData = [];
    }

    const timeoutId = setTimeout(() => {
      if (busca.trim()) {
        const termo = busca.toLowerCase();
        const resultadosFiltrados = receitasData.filter((receita) =>
          receita.nome.toLowerCase().includes(termo) ||
          receita.categoria?.titulo.toLowerCase().includes(termo) ||
          receita.descricao.toLowerCase().includes(termo)
        );
        setResultado(resultadosFiltrados);
        setExibirResultados(true);
        setSelectedIndex(-1);
      } else {
        setResultado([]);
        setExibirResultados(false);
      }
    }, 250);

    return () => clearTimeout(timeoutId);
  }, [busca]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setExibirResultados(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelectRecipe = (path: string) => {
    setBusca("");
    setExibirResultados(false);
    navigate(path);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!exibirResultados || resultado.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, resultado.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter" && selectedIndex >= 0) {
      e.preventDefault();
      handleSelectRecipe(resultado[selectedIndex].path);
    } else if (e.key === "Escape") {
      setExibirResultados(false);
    }
  };

  const { t } = useLanguage();

  return (
    <div className={styles.search_wrapper} ref={containerRef}>
      <div className={styles.search_container}>
        <input
          type="text"
          placeholder={t('nav.searchPlaceholder')}
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          ref={inputRef}
          onKeyDown={handleKeyDown}
          onFocus={() => { if (resultado.length > 0) setExibirResultados(true); }}
          className={styles.input}
        />
        <Search className={styles.search_icon} size={18} />
      </div>

      {exibirResultados && resultado.length > 0 && (
        <ul className={styles.ul_encontrado}>
          {resultado.map((receita, index) => (
            <li
              key={receita.id || index}
              className={`${styles.li_encontrado} ${selectedIndex === index ? styles.selected : ''}`}
              onClick={() => handleSelectRecipe(receita.path)}
            >
              <div className={styles.description_container}>
                <span className={styles.recipe_name}>{receita.nome}</span>
                <span className={styles.recipe_category}>{receita.categoria?.titulo}</span>
              </div>
              {receita.imagensURL && receita.imagensURL[0] && (
                <img src={safeImageUrl(receita.imagensURL[0])} alt={receita.nome} className={styles.imagem_receita} />
              )}
            </li>
          ))}
        </ul>
      )}

      {exibirResultados && resultado.length === 0 && busca.trim() !== "" && (
        <ul className={styles.ul_nao_encontrado}>
          <li className={styles.li_nao_encontrado}>
            No se encontraron recetas para "{busca}"
          </li>
        </ul>
      )}
    </div>
  );
}