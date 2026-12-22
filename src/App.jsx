import { Suspense, lazy, useEffect } from 'react';
import Header from './components/header/Header.tsx';
import Footer from './components/footer/Footer.tsx';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from './components/ScrollToTop.tsx';
import { LanguageProvider } from './context/LanguageContext.tsx';
import { data } from './lib/data.js';
import { fetchBootstrap } from './lib/api.ts';

// Rotas com Lazy Loading para otimização de performance e chunk splitting
const PaginaPrincipal = lazy(() => import('./paginas/paginaprincipal/PaginaPrincipal.tsx'));
const Categorias = lazy(() => import('./paginas/categorias/Categorias.tsx'));
const Receitas = lazy(() => import('./paginas/receitas/Receitas.tsx'));
const Receita = lazy(() => import('./paginas/receita/Receita.tsx'));
const Ingredientes = lazy(() => import('./paginas/ingredientes/Ingredientes.tsx'));
const Ingrediente = lazy(() => import('./paginas/viewIngrediente/Ingrediente.tsx'));
const CriarReceitas = lazy(() => import('./paginas/CriarReceitas/Criar-receitas.tsx'));
const CriarIngredientes = lazy(() => import('./paginas/criaringredientes/CriarIngredientes.tsx'));
const EditarReceita = lazy(() => import('./paginas/EditarReceitas/EditarReceita.tsx'));
const EditarIngrediente = lazy(() => import('./paginas/editarIngrediente/EditarIngrediente.tsx'));
const Sobre = lazy(() => import('./paginas/sobre/Sobre.tsx'));

// Componente elegante de transição de rota
function PageLoader() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '55vh',
      gap: '1rem',
      color: '#64748b'
    }}>
      <div style={{
        width: '38px',
        height: '38px',
        border: '3px solid #e2e8f0',
        borderTop: '3px solid #dc2626',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite'
      }} />
      <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Cargando contenido...</span>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    const syncLocalFallback = () => {
      const storedData = localStorage.getItem('data');
      if (!storedData) {
        localStorage.setItem('data', JSON.stringify(data));
      } else {
        try {
          const parsed = JSON.parse(storedData);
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
    };

    // Garante dados imediatos mesmo antes da resposta da API ou em modo offline
    syncLocalFallback();

    let cancelled = false;
    fetchBootstrap().then((remoteData) => {
      if (!cancelled && remoteData) {
        localStorage.setItem('data', JSON.stringify(remoteData));
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <LanguageProvider>
      <Router>
        <ScrollToTop />
        <Header />
        <main>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<PaginaPrincipal />} />
              <Route path="/sobre" element={<Sobre />} />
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
          </Suspense>
        </main>
        <Footer />
      </Router>
    </LanguageProvider>
  );
}
