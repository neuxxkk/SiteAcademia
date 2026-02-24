import { useEffect, useState } from 'react';
import { FaDumbbell } from 'react-icons/fa';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function TurmasDisponiveis() {
    const [turmas, setTurmas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(null);

    const diasMap = { seg: 'Seg', ter: 'Ter', qua: 'Qua', qui: 'Qui', sex: 'Sex', sab: 'Sáb', dom: 'Dom' };

    useEffect(() => {
        loadTurmas();
    }, []);

    const loadTurmas = async () => {
        try {
            const { data } = await api.get('/turmas');
            setTurmas(data);
        } catch { toast.error('Erro ao carregar turmas'); }
        finally { setLoading(false); }
    };

    const handleMatricular = async (turmaId) => {
        setEnrolling(turmaId);
        try {
            await api.post('/matriculas', { turmaId });
            toast.success('Matrícula realizada com sucesso! 🎉');
            loadTurmas();
        } catch (err) {
            toast.error(err.response?.data?.error || 'Erro ao matricular');
        } finally { setEnrolling(null); }
    };

    if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" /></div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-surface-800">Turmas Disponíveis</h1>
                <p className="text-surface-600 mt-1">Escolha uma turma e matricule-se</p>
            </div>

            {turmas.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-surface-100">
                    <p className="text-surface-600">Nenhuma turma disponível no momento</p>
                </div>
            ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {turmas.map(t => (
                        <div key={t.id} className="bg-white rounded-2xl shadow-md border border-surface-100 overflow-hidden hover:shadow-lg transition-all group">
                            <div className="bg-gradient-to-r from-primary-600 to-primary-700 p-5">
                                <div className="flex items-center gap-3">
                                    <div className="bg-white/20 p-2 rounded-xl"><FaDumbbell className="text-white" /></div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">{t.modalidade?.nome}</h3>
                                        <p className="text-primary-100 text-sm">Prof. {t.professor?.nome}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="p-5">
                                <div className="flex gap-1 mb-3 flex-wrap">
                                    {t.diasSemana?.map(d => (
                                        <span key={d} className="px-2 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded-md">{diasMap[d]}</span>
                                    ))}
                                </div>
                                <p className="text-sm text-surface-700 font-mono mb-3">{t.horarioInicio} — {t.horarioFim}</p>
                                <div className="flex justify-between items-center">
                                    <span className={`text-sm font-bold ${t.vagasDisponiveis > 0 ? 'text-success-600' : 'text-danger-600'}`}>
                                        {t.vagasDisponiveis > 0 ? `${t.vagasDisponiveis}/${t.capacidadeMaxima} vagas` : 'Lotada'}
                                    </span>
                                    <button
                                        onClick={() => handleMatricular(t.id)}
                                        disabled={t.vagasDisponiveis <= 0 || enrolling === t.id}
                                        className="px-5 py-2 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {enrolling === t.id ? 'Matriculando...' : 'Matricular'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
