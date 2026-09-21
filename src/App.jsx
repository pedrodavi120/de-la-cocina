import Header from './components/header/Header.tsx';
import { useEffect } from 'react';
import Footer from './components/footer/Footer.tsx';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Categorias from './paginas/categorias/Categorias.tsx';
import PaginaPrincipal from './paginas/paginaprincipal/PaginaPrincipal.tsx';
import Receitas from './paginas/receitas/Receitas.tsx';
import Ingredientes from './paginas/ingredientes/Ingredientes.tsx';
import Sobre from './paginas/sobre/Sobre.tsx';
import CriarReceitas from './paginas/CriarReceitas/Criar-receitas.tsx';
import CriarIngredientes from './paginas/criaringredientes/CriarIngredientes.tsx';
import Receita from './paginas/receita/Receita.tsx';
import { data } from './lib/data.js';
import Ingrediente from './paginas/viewIngrediente/Ingrediente.tsx';
import EditarReceita from './paginas/EditarReceitas/EditarReceita.tsx';
import EditarIngrediente from './paginas/editarIngrediente/EditarIngrediente.tsx';
import ScrollToTop from './components/ScrollToTop.tsx';
import { LanguageProvider } from './context/LanguageContext.tsx';

export default function App() {
  useEffect(() => {
    const storedData = localStorage.getItem('data');
    if (!storedData) {
      localStorage.setItem('data', JSON.stringify(data));
    } else {
      try {
        const parsed = JSON.parse(storedData);
        // Se a quantidade de receitas default aumentou, sincroniza preservando receitas criadas pelo usuário
        if (!parsed.receitas || parsed.receitas.length < data.receitas.length) {
          const userCreated = (parsed.receitas || []).filter((r) => r.id > 100);
          localStorage.setItem('data', JSON.stringify({
            ...parsed,
            receitas: [...data.receitas, ...userCreated],
            ingredientes: data.ingredientes,
          }));
        }
      } catch {
        localStorage.setItem('data', JSON.stringify(data));
      }
    }
  }, []);

  return (
    <LanguageProvider>
      <Router>
        <ScrollToTop />
        <Header />
        <main>
          <Routes>
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/" element={<PaginaPrincipal />} />
            <Route path="/receitas/:nomeCategoria" element={<Receitas />} />
            <Route path="/receita/:nomeReceita" element={<Receita />} />
            <Route path="/categorias" element={<Categorias />} />
            <Route path="/ingredientes" element={<Ingredientes />} />
            <Route path="/criar-receitas" element={<CriarReceitas />} />
            <Route path="/criar-ingredientes" element={<CriarIngredientes />} />
            <Route path="/ingrediente/:pathIngrediente" element={<Ingrediente />} />
            <Route path="/editar-receita/:idReceita" element={<EditarReceita />} />
            <Route path="/editar-ingrediente/:idIngrediente" element={<EditarIngrediente />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </LanguageProvider>
  );
}
