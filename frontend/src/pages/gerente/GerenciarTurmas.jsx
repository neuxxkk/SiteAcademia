import { useEffect, useState } from 'react';
import { HiPlus, HiPencil } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function GerenciarTurmas() {
    const [turmas, setTurmas] = useState([]);
    const [modalidades, setModalidades] = useState([]);
    const [professores, setProfessores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ modalidadeId: '', professorId: '', diasSemana: [], horarioInicio: '', horarioFim: '', capacidadeMaxima: '' });

    const diasOptions = [
        { value: 'seg', label: 'Seg' }, { value: 'ter', label: 'Ter' }, { value: 'qua', label: 'Qua' },
        { value: 'qui', label: 'Qui' }, { value: 'sex', label: 'Sex' }, { value: 'sab', label: 'Sáb' }
    ];

    useEffect(() => { loadAll(); }, []);

    const loadAll = async () => {
        try {
            const [tRes, mRes, pRes] = await Promise.all([
                api.get('/turmas'), api.get('/modalidades'), api.get('/professores')
            ]);
            setTurmas(tRes.data); setModalidades(mRes.data); setProfessores(pRes.data);
        } catch { toast.error('Erro ao carregar dados'); }
        finally { setLoading(false); }
    };

    const openModal = (turma = null) => {
        if (turma) {
            setEditing(turma.id);
            setForm({
                modalidadeId: turma.modalidadeId, professorId: turma.professorId,
                diasSemana: turma.diasSemana, horarioInicio: turma.horarioInicio,
                horarioFim: turma.horarioFim, capacidadeMaxima: turma.capacidadeMaxima
            });
        } else {
            setEditing(null);
            setForm({ modalidadeId: '', professorId: '', diasSemana: [], horarioInicio: '', horarioFim: '', capacidadeMaxima: '' });
        }
        setShowModal(true);
    };

    const handleDia = (dia) => {
        setForm(f => ({
            ...f,
            diasSemana: f.diasSemana.includes(dia)
                ? f.diasSemana.filter(d => d !== dia)
                : [...f.diasSemana, dia]
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = { ...form, modalidadeId: parseInt(form.modalidadeId), professorId: parseInt(form.professorId), capacidadeMaxima: parseInt(form.capacidadeMaxima) };
        try {
            if (editing) {
                await api.put(`/turmas/${editing}`, payload);
                toast.success('Turma atualizada');
            } else {
                await api.post('/turmas', payload);
                toast.success('Turma criada');
            }
            setShowModal(false);
            loadAll();
        } catch (err) { toast.error(err.response?.data?.error || 'Erro ao salvar'); }
    };

    const handleDesativar = async (id) => {
        if (!window.confirm('Desativar esta turma?')) return;
        try {
            await api.patch(`/turmas/${id}/desativar`);
            toast.success('Turma desativada');
            loadAll();
        } catch (err) { toast.error(err.response?.data?.error || 'Erro'); }
    };

    if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" /></div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-surface-800">Gerenciar Turmas</h1>
                <button onClick={() => openModal()} className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition shadow-lg shadow-primary-500/20">
                    <HiPlus /> Nova Turma
                </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {turmas.map(t => (
                    <div key={t.id} className="bg-white rounded-2xl p-6 shadow-md border border-surface-100">
                        <div className="flex justify-between items-start mb-3">
                            <h3 className="text-lg font-bold text-surface-800">{t.modalidade?.nome}</h3>
                            <button onClick={() => openModal(t)} className="p-2 text-surface-200 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition">
                                <HiPencil />
                            </button>
                        </div>
                        <p className="text-sm text-surface-600 mb-2">Prof. {t.professor?.nome}</p>
                        <div className="flex gap-1 mb-2 flex-wrap">
                            {t.diasSemana?.map(d => <span key={d} className="px-2 py-0.5 bg-primary-50 text-primary-700 text-xs rounded-md">{d}</span>)}
                        </div>
                        <p className="text-sm font-mono text-surface-700 mb-3">{t.horarioInicio} — {t.horarioFim}</p>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-surface-600">{t.vagasOcupadas}/{t.capacidadeMaxima} alunos</span>
                            <button onClick={() => handleDesativar(t.id)} className="text-xs text-danger-500 hover:text-danger-600 font-medium">Desativar</button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8" onClick={e => e.stopPropagation()}>
                        <h2 className="text-xl font-bold text-surface-800 mb-6">{editing ? 'Editar Turma' : 'Nova Turma'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-surface-700 mb-1">Modalidade</label>
                                <select value={form.modalidadeId} onChange={e => setForm({ ...form, modalidadeId: e.target.value })} required className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl">
                                    <option value="">Selecione</option>
                                    {modalidades.map(m => <option key={m.id} value={m.id}>{m.nome}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-surface-700 mb-1">Professor</label>
                                <select value={form.professorId} onChange={e => setForm({ ...form, professorId: e.target.value })} required className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl">
                                    <option value="">Selecione</option>
                                    {professores.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-surface-700 mb-2">Dias da Semana</label>
                                <div className="flex gap-2 flex-wrap">
                                    {diasOptions.map(d => (
                                        <button key={d.value} type="button" onClick={() => handleDia(d.value)}
                                            className={`px-3 py-2 rounded-lg text-sm font-medium transition ${form.diasSemana.includes(d.value) ? 'bg-primary-600 text-white' : 'bg-surface-100 text-surface-600 hover:bg-surface-200'}`}>
                                            {d.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1">Início</label>
                                    <input type="time" value={form.horarioInicio} onChange={e => setForm({ ...form, horarioInicio: e.target.value })} required className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-surface-700 mb-1">Fim</label>
                                    <input type="time" value={form.horarioFim} onChange={e => setForm({ ...form, horarioFim: e.target.value })} required className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-surface-700 mb-1">Capacidade Máxima</label>
                                <input type="number" min="1" value={form.capacidadeMaxima} onChange={e => setForm({ ...form, capacidadeMaxima: e.target.value })} required className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl" />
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
