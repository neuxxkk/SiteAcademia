import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/shared/ProtectedRoute';

// Public
import HomePage from './pages/public/HomePage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';

// Aluno
import AlunoHome from './pages/aluno/AlunoHome';
import TurmasDisponiveis from './pages/aluno/TurmasDisponiveis';
import MinhasTurmas from './pages/aluno/MinhasTurmas';
import MeusPagamentos from './pages/aluno/MeusPagamentos';

// Gerente
import Dashboard from './pages/gerente/Dashboard';
import GerenciarAlunos from './pages/gerente/GerenciarAlunos';
import GerenciarTurmas from './pages/gerente/GerenciarTurmas';
import GerenciarProfessores from './pages/gerente/GerenciarProfessores';
import GerenciarModalidades from './pages/gerente/GerenciarModalidades';
import GerenciarPagamentos from './pages/gerente/GerenciarPagamentos';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Routes>
            {/* Públicas */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/cadastro" element={<RegisterPage />} />
            <Route path="/turmas" element={<TurmasDisponiveis />} />

            {/* Aluno */}
            <Route path="/aluno" element={<ProtectedRoute requiredRole="aluno"><AlunoHome /></ProtectedRoute>} />
            <Route path="/aluno/turmas" element={<ProtectedRoute requiredRole="aluno"><MinhasTurmas /></ProtectedRoute>} />
            <Route path="/aluno/pagamentos" element={<ProtectedRoute requiredRole="aluno"><MeusPagamentos /></ProtectedRoute>} />

            {/* Gerente */}
            <Route path="/gerente" element={<ProtectedRoute requiredRole="gerente"><Dashboard /></ProtectedRoute>} />
            <Route path="/gerente/alunos" element={<ProtectedRoute requiredRole="gerente"><GerenciarAlunos /></ProtectedRoute>} />
            <Route path="/gerente/turmas" element={<ProtectedRoute requiredRole="gerente"><GerenciarTurmas /></ProtectedRoute>} />
            <Route path="/gerente/professores" element={<ProtectedRoute requiredRole="gerente"><GerenciarProfessores /></ProtectedRoute>} />
            <Route path="/gerente/modalidades" element={<ProtectedRoute requiredRole="gerente"><GerenciarModalidades /></ProtectedRoute>} />
            <Route path="/gerente/pagamentos" element={<ProtectedRoute requiredRole="gerente"><GerenciarPagamentos /></ProtectedRoute>} />
          </Routes>
        </main>
        <Footer />
      </div>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: { background: '#1e293b', color: '#f8fafc', borderRadius: '12px', padding: '14px 20px' }
        }}
      />
    </BrowserRouter>
  );
}
