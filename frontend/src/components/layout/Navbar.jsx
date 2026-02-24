import { Link, useNavigate, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaDumbbell } from 'react-icons/fa';
import { useState } from 'react';
import useAuthStore from '../../stores/authStore';
import api from '../../services/api';

export default function Navbar() {
    const { isAuthenticated, usuario, logout } = useAuthStore();
    const navigate = useNavigate();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = async () => {
        try {
            const refreshToken = localStorage.getItem('refreshToken');
            await api.post('/auth/logout', { refreshToken });
        } catch { /* ignore */ }
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    const navLinkClass = (path) =>
        `px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${isActive(path)
            ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30'
            : 'text-surface-700 hover:bg-primary-50 hover:text-primary-600'
        }`;

    return (
        <nav className="bg-white/80 backdrop-blur-xl border-b border-surface-200/50 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-2 rounded-xl shadow-lg shadow-primary-500/20 group-hover:shadow-primary-500/40 transition-all duration-300">
                            <FaDumbbell className="text-white text-lg" />
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                            Academia
                        </span>
                    </Link>

                    {/* Desktop nav */}
                    <div className="hidden md:flex items-center gap-2">
                        <Link to="/" className={navLinkClass('/')}>Início</Link>
                        <Link to="/turmas" className={navLinkClass('/turmas')}>Turmas</Link>

                        {isAuthenticated && usuario?.role === 'aluno' && (
                            <>
                                <Link to="/aluno" className={navLinkClass('/aluno')}>Meu Painel</Link>
                                <Link to="/aluno/turmas" className={navLinkClass('/aluno/turmas')}>Minhas Turmas</Link>
                                <Link to="/aluno/pagamentos" className={navLinkClass('/aluno/pagamentos')}>Pagamentos</Link>
                            </>
                        )}

                        {isAuthenticated && usuario?.role === 'gerente' && (
                            <>
                                <Link to="/gerente" className={navLinkClass('/gerente')}>Dashboard</Link>
                                <Link to="/gerente/alunos" className={navLinkClass('/gerente/alunos')}>Alunos</Link>
                                <Link to="/gerente/turmas" className={navLinkClass('/gerente/turmas')}>Turmas</Link>
                                <Link to="/gerente/professores" className={navLinkClass('/gerente/professores')}>Professores</Link>
                            </>
                        )}
                    </div>

                    {/* Auth buttons */}
                    <div className="hidden md:flex items-center gap-3">
                        {isAuthenticated ? (
                            <div className="flex items-center gap-3">
                                <span className="text-sm text-surface-600">
                                    Olá, <strong className="text-primary-600">{usuario?.nome?.split(' ')[0]}</strong>
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="px-4 py-2 text-sm font-medium text-danger-500 hover:bg-danger-500/10 rounded-lg transition-all"
                                >
                                    Sair
                                </button>
                            </div>
                        ) : (
                            <>
                                <Link to="/login" className="px-4 py-2 text-sm font-medium text-surface-700 hover:text-primary-600 transition">
                                    Entrar
                                </Link>
                                <Link to="/cadastro" className="px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 hover:scale-105 transition-all duration-300">
                                    Cadastrar
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile toggle */}
                    <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-surface-600">
                        {menuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
                    </button>
                </div>

                {/* Mobile menu */}
                {menuOpen && (
                    <div className="md:hidden pb-4 space-y-1 animate-in slide-in-from-top">
                        <Link to="/" className="block px-4 py-2 rounded-lg text-sm text-surface-700 hover:bg-primary-50" onClick={() => setMenuOpen(false)}>Início</Link>
                        <Link to="/turmas" className="block px-4 py-2 rounded-lg text-sm text-surface-700 hover:bg-primary-50" onClick={() => setMenuOpen(false)}>Turmas</Link>
                        {isAuthenticated && usuario?.role === 'aluno' && (
                            <>
                                <Link to="/aluno" className="block px-4 py-2 rounded-lg text-sm text-surface-700 hover:bg-primary-50" onClick={() => setMenuOpen(false)}>Meu Painel</Link>
                                <Link to="/aluno/turmas" className="block px-4 py-2 rounded-lg text-sm text-surface-700 hover:bg-primary-50" onClick={() => setMenuOpen(false)}>Minhas Turmas</Link>
                                <Link to="/aluno/pagamentos" className="block px-4 py-2 rounded-lg text-sm text-surface-700 hover:bg-primary-50" onClick={() => setMenuOpen(false)}>Pagamentos</Link>
                            </>
                        )}
                        {isAuthenticated && usuario?.role === 'gerente' && (
                            <>
                                <Link to="/gerente" className="block px-4 py-2 rounded-lg text-sm text-surface-700 hover:bg-primary-50" onClick={() => setMenuOpen(false)}>Dashboard</Link>
                                <Link to="/gerente/alunos" className="block px-4 py-2 rounded-lg text-sm text-surface-700 hover:bg-primary-50" onClick={() => setMenuOpen(false)}>Alunos</Link>
                                <Link to="/gerente/turmas" className="block px-4 py-2 rounded-lg text-sm text-surface-700 hover:bg-primary-50" onClick={() => setMenuOpen(false)}>Turmas</Link>
                                <Link to="/gerente/professores" className="block px-4 py-2 rounded-lg text-sm text-surface-700 hover:bg-primary-50" onClick={() => setMenuOpen(false)}>Professores</Link>
                            </>
                        )}
                        <hr className="border-surface-200 my-2" />
                        {isAuthenticated ? (
                            <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="block w-full text-left px-4 py-2 rounded-lg text-sm text-danger-500 hover:bg-danger-50">
                                Sair
                            </button>
                        ) : (
                            <>
                                <Link to="/login" className="block px-4 py-2 rounded-lg text-sm text-surface-700 hover:bg-primary-50" onClick={() => setMenuOpen(false)}>Entrar</Link>
                                <Link to="/cadastro" className="block px-4 py-2 rounded-lg text-sm font-semibold text-primary-600 hover:bg-primary-50" onClick={() => setMenuOpen(false)}>Cadastrar</Link>
                            </>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
}
