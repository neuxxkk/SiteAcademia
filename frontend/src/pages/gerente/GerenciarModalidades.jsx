import { useEffect, useState } from 'react';
import { HiPlus, HiPencil } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function GerenciarModalidades() {
    const [modalidades, setModalidades] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ nome: '', descricao: '' });

    useEffect(() => { load(); }, []);

    const load = async () => {
        try {
            const { data } = await api.get('/modalidades');
            setModalidades(data);
        } catch { toast.error('Erro ao carregar'); }
        finally { setLoading(false); }
    };

    const openModal = (mod = null) => {
        setEditing(mod?.id || null);
        setForm({ nome: mod?.nome || '', descricao: mod?.descricao || '' });
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editing) {
                await api.put(`/modalidades/${editing}`, form);
                toast.success('Modalidade atualizada');
            } else {
                await api.post('/modalidades', form);
                toast.success('Modalidade criada');
            }
            setShowModal(false); load();
        } catch (err) { toast.error(err.response?.data?.error || 'Erro'); }
    };

    const handleDesativar = async (id) => {
        if (!window.confirm('Desativar esta modalidade?')) return;
        try {
            await api.patch(`/modalidades/${id}/desativar`);
            toast.success('Modalidade desativada'); load();
        } catch (err) { toast.error(err.response?.data?.error || 'Erro'); }
    };

    if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" /></div>;

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-surface-800">Modalidades</h1>
                <button onClick={() => openModal()} className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition shadow-lg shadow-primary-500/20">
                    <HiPlus /> Nova
                </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {modalidades.map(m => (
                    <div key={m.id} className="bg-white rounded-2xl p-6 shadow-md border border-surface-100 flex justify-between items-start">
                        <div>
                            <h3 className="font-bold text-surface-800">{m.nome}</h3>
                            {m.descricao && <p className="text-sm text-surface-600 mt-1">{m.descricao}</p>}
                        </div>
                        <div className="flex gap-1">
                            <button onClick={() => openModal(m)} className="p-2 text-surface-200 hover:text-primary-600 rounded-lg transition"><HiPencil /></button>
                        </div>
                    </div>
                ))}
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8" onClick={e => e.stopPropagation()}>
                        <h2 className="text-xl font-bold text-surface-800 mb-6">{editing ? 'Editar Modalidade' : 'Nova Modalidade'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-surface-700 mb-1">Nome</label>
                                <input type="text" required value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl" placeholder="Ex: Jiu-Jitsu" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-surface-700 mb-1">Descrição</label>
                                <textarea value={form.descricao} onChange={e => setForm({ ...form, descricao: e.target.value })} className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl" rows={3} />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 bg-surface-100 text-surface-700 font-semibold rounded-xl hover:bg-surface-200 transition">Cancelar</button>
                                <button type="submit" className="flex-1 py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition">{editing ? 'Salvar' : 'Criar'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
