import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaDumbbell } from 'react-icons/fa';
import { HiEye, HiEyeSlash } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import api from '../../services/api';
import useAuthStore from '../../stores/authStore';

export default function RegisterPage() {
    const [form, setForm] = useState({ nome: '', email: '', telefone: '', senha: '', confirmarSenha: '' });
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuthStore();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (form.senha !== form.confirmarSenha) {
            return toast.error('As senhas não coincidem');
        }
        if (form.senha.length < 8) {
            return toast.error('A senha deve ter pelo menos 8 caracteres');
        }

        setLoading(true);
        try {
            const { data } = await api.post('/auth/register', {
                nome: form.nome,
                email: form.email,
                telefone: form.telefone || undefined,
                senha: form.senha
            });
            login(data.usuario, data.accessToken, data.refreshToken);
            toast.success('Conta criada com sucesso! 🎉');
            navigate('/aluno');
        } catch (err) {
            toast.error(err.response?.data?.error || 'Erro ao criar conta');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-surface-50 via-primary-50/30 to-surface-50">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="inline-flex bg-gradient-to-br from-primary-500 to-primary-700 p-4 rounded-2xl shadow-xl shadow-primary-500/20 mb-4">
                        <FaDumbbell className="text-white text-2xl" />
                    </div>
                    <h1 className="text-2xl font-bold text-surface-800">Criar sua conta</h1>
                    <p className="text-surface-600 mt-1">Comece sua jornada fitness</p>
                </div>

                <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl shadow-surface-200/50 border border-surface-100 p-8 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-surface-700 mb-1.5">Nome completo</label>
                        <input
                            type="text" required
                            value={form.nome}
                            onChange={e => setForm({ ...form, nome: e.target.value })}
                            className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl text-surface-800 placeholder-surface-200 focus:bg-white focus:border-primary-400 transition-all"
                            placeholder="Seu nome"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-surface-700 mb-1.5">E-mail</label>
                        <input
                            type="email" required
                            value={form.email}
                            onChange={e => setForm({ ...form, email: e.target.value })}
                            className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl text-surface-800 placeholder-surface-200 focus:bg-white focus:border-primary-400 transition-all"
                            placeholder="seu@email.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-surface-700 mb-1.5">Telefone <span className="text-surface-200">(opcional)</span></label>
                        <input
                            type="tel"
                            value={form.telefone}
                            onChange={e => setForm({ ...form, telefone: e.target.value })}
                            className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl text-surface-800 placeholder-surface-200 focus:bg-white focus:border-primary-400 transition-all"
                            placeholder="(11) 99999-9999"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-surface-700 mb-1.5">Senha</label>
                        <div className="relative">
                            <input
                                type={showPass ? 'text' : 'password'} required
                                value={form.senha}
                                onChange={e => setForm({ ...form, senha: e.target.value })}
                                className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl text-surface-800 placeholder-surface-200 focus:bg-white focus:border-primary-400 transition-all pr-12"
                                placeholder="Mínimo 8 caracteres"
                            />
                            <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-surface-200 hover:text-surface-600">
                                {showPass ? <HiEyeSlash size={20} /> : <HiEye size={20} />}
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-surface-700 mb-1.5">Confirmar senha</label>
                        <input
                            type="password" required
                            value={form.confirmarSenha}
                            onChange={e => setForm({ ...form, confirmarSenha: e.target.value })}
                            className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl text-surface-800 placeholder-surface-200 focus:bg-white focus:border-primary-400 transition-all"
                            placeholder="Repita a senha"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 mt-2"
                    >
                        {loading ? (
                            <span className="inline-flex items-center gap-2">
                                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                                Criando...
                            </span>
                        ) : 'Criar conta'}
                    </button>
                </form>

                <p className="text-center mt-6 text-sm text-surface-600">
                    Já tem conta?{' '}
                    <Link to="/login" className="text-primary-600 font-semibold hover:text-primary-700 transition">
                        Entrar
                    </Link>
                </p>
            </div>
        </div>
    );
}
