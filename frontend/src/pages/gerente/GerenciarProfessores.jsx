import { useEffect, useState } from 'react';
import { HiPlus, HiPencil } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function GerenciarProfessores() {
    const [professores, setProfessores] = useState([]);
    const [modalidades, setModalidades] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ nome: '', telefone: '', modalidadeIds: [] });

    useEffect(() => { loadAll(); }, []);

    const loadAll = async () => {
        try {
            const [pRes, mRes] = await Promise.all([api.get('/professores'), api.get('/modalidades')]);
            setProfessores(pRes.data); setModalidades(mRes.data);
        } catch { toast.error('Erro ao carregar dados'); }
        finally { setLoading(false); }
    };

    const openModal = (prof = null) => {
        if (prof) {
            setEditing(prof.id);
            setForm({
                nome: prof.nome, telefone: prof.telefone || '',
                modalidadeIds: prof.modalidades?.map(m => m.modalidade.id) || []
            });
        } else {
            setEditing(null);
            setForm({ nome: '', telefone: '', modalidadeIds: [] });
        }
        setShowModal(true);
    };

    const toggleMod = (id) => {
        setForm(f => ({
            ...f,
            modalidadeIds: f.modalidadeIds.includes(id)
                ? f.modalidadeIds.filter(m => m !== id)
                : [...f.modalidadeIds, id]
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editing) {
                await api.put(`/professores/${editing}`, form);
                toast.success('Professor atualizado');
            } else {
                await api.post('/professores', form);
                toast.success('Professor cadastrado');
            }
            setShowModal(false); loadAll();
        } catch (err) { toast.error(err.response?.data?.error || 'Erro ao salvar'); }
    };

    const handleDesativar = async (id) => {
        if (!window.confirm('Desativar este professor?')) return;
        try {
            await api.patch(`/professores/${id}/desativar`);
            toast.success('Professor desativado'); loadAll();
        } catch (err) { toast.error(err.response?.data?.error || 'Erro'); }
    };

    if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" /></div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-surface-800">Gerenciar Professores</h1>
                <button onClick={() => openModal()} className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition shadow-lg shadow-primary-500/20">
                    <HiPlus /> Novo Professor
                </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {professores.map(p => (
                    <div key={p.id} className="bg-white rounded-2xl p-6 shadow-md border border-surface-100">
                        <div className="flex justify-between items-start mb-3">
                            <h3 className="text-lg font-bold text-surface-800">{p.nome}</h3>
                            <button onClick={() => openModal(p)} className="p-2 text-surface-200 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition"><HiPencil /></button>
                        </div>
                        {p.telefone && <p className="text-sm text-surface-600 mb-3">{p.telefone}</p>}
                        <div className="flex gap-1 flex-wrap mb-3">
                            {p.modalidades?.map(m => (
                                <span key={m.modalidade.id} className="px-2 py-1 bg-accent-400/20 text-accent-600 text-xs font-medium rounded-md">{m.modalidade.nome}</span>
                            ))}
                        </div>
                        <button onClick={() => handleDesativar(p.id)} className="text-xs text-danger-500 hover:text-danger-600 font-medium">Desativar</button>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8" onClick={e => e.stopPropagation()}>
                        <h2 className="text-xl font-bold text-surface-800 mb-6">{editing ? 'Editar Professor' : 'Novo Professor'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-surface-700 mb-1">Nome</label>
                                <input type="text" required value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-surface-700 mb-1">Telefone</label>
                                <input type="tel" value={form.telefone} onChange={e => setForm({ ...form, telefone: e.target.value })} className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-surface-700 mb-2">Modalidades</label>
                                <div className="flex gap-2 flex-wrap">
                                    {modalidades.map(m => (
                                        <button key={m.id} type="button" onClick={() => toggleMod(m.id)}
                                            className={`px-3 py-2 rounded-lg text-sm font-medium transition ${form.modalidadeIds.includes(m.id) ? 'bg-accent-500 text-white' : 'bg-surface-100 text-surface-600 hover:bg-surface-200'}`}>
                                            {m.nome}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 bg-surface-100 text-surface-700 font-semibold rounded-xl hover:bg-surface-200 transition">Cancelar</button>
                                <button type="submit" className="flex-1 py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition">{editing ? 'Salvar' : 'Cadastrar'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
