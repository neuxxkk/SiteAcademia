import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HiAcademicCap, HiCreditCard, HiCalendarDays } from 'react-icons/hi2';
import useAuthStore from '../../stores/authStore';
import api from '../../services/api';

export default function AlunoHome() {
    const { usuario } = useAuthStore();
    const [matriculas, setMatriculas] = useState([]);
    const [pagamentos, setPagamentos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            api.get('/matriculas/minhas').catch(() => ({ data: [] })),
            api.get('/pagamentos/meus').catch(() => ({ data: [] }))
        ]).then(([matRes, pagRes]) => {
            setMatriculas(matRes.data);
            setPagamentos(pagRes.data);
            setLoading(false);
        });
    }, []);

    const diasMap = { seg: 'Seg', ter: 'Ter', qua: 'Qua', qui: 'Qui', sex: 'Sex', sab: 'Sáb', dom: 'Dom' };
    const pagMesAtual = pagamentos[0];
    const statusColors = { pago: 'bg-success-400/20 text-success-600', pendente: 'bg-warning-400/20 text-warning-500', atrasado: 'bg-danger-400/20 text-danger-600' };

    if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" /></div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-surface-800">
                    Olá, <span className="text-primary-600">{usuario?.nome?.split(' ')[0]}</span> 👋
                </h1>
                <p className="text-surface-600 mt-1">Acompanhe suas turmas e pagamentos</p>
            </div>

            {/* Cards resumo */}
            <div className="grid sm:grid-cols-3 gap-6 mb-10">
                <div className="bg-white rounded-2xl p-6 shadow-md border border-surface-100">
                    <div className="flex items-center gap-4">
                        <div className="bg-primary-100 p-3 rounded-xl"><HiAcademicCap className="text-primary-600 text-xl" /></div>
                        <div>
                            <p className="text-sm text-surface-600">Turmas ativas</p>
                            <p className="text-2xl font-bold text-surface-800">{matriculas.length}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-md border border-surface-100">
                    <div className="flex items-center gap-4">
                        <div className="bg-accent-400/20 p-3 rounded-xl"><HiCreditCard className="text-accent-600 text-xl" /></div>
                        <div>
                            <p className="text-sm text-surface-600">Pagamento do mês</p>
                            <p className="text-lg font-bold">
                                {pagMesAtual ? (
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusColors[pagMesAtual.status]}`}>
                                        {pagMesAtual.status.charAt(0).toUpperCase() + pagMesAtual.status.slice(1)}
                                    </span>
                                ) : <span className="text-surface-200">—</span>}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-md border border-surface-100">
                    <div className="flex items-center gap-4">
                        <div className="bg-success-400/20 p-3 rounded-xl"><HiCalendarDays className="text-success-600 text-xl" /></div>
                        <div>
                            <p className="text-sm text-surface-600">Próxima aula</p>
                            <p className="text-sm font-semibold text-surface-800">
                                {matriculas[0]?.turma ? `${matriculas[0].turma.modalidade?.nome} ${matriculas[0].turma.horarioInicio}` : '—'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Turmas */}
            <div className="mb-6 flex justify-between items-center">
                <h2 className="text-xl font-bold text-surface-800">Minhas Turmas</h2>
                <Link to="/turmas" className="text-sm text-primary-600 hover:text-primary-700 font-medium">+ Ver turmas disponíveis</Link>
            </div>
            {matriculas.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-surface-100 shadow-sm">
                    <p className="text-surface-600 mb-4">Você ainda não está matriculado em nenhuma turma</p>
                    <Link to="/turmas" className="px-6 py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition">Explorar turmas</Link>
                </div>
            ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                    {matriculas.map(m => (
                        <div key={m.id} className="bg-white rounded-2xl p-6 shadow-md border border-surface-100 hover:shadow-lg transition group">
                            <div className="flex justify-between items-start mb-3">
                                <h3 className="text-lg font-bold text-surface-800">{m.turma?.modalidade?.nome}</h3>
                                <span className="px-3 py-1 bg-primary-100 text-primary-600 text-xs font-medium rounded-full">Ativa</span>
                            </div>
                            <p className="text-sm text-surface-600 mb-2">Prof. {m.turma?.professor?.nome}</p>
                            <div className="flex gap-1 mb-2">
                                {m.turma?.diasSemana?.map(d => (
                                    <span key={d} className="px-2 py-0.5 bg-surface-100 text-surface-600 text-xs rounded-md">{diasMap[d]}</span>
                                ))}
                            </div>
                            <p className="text-sm text-surface-700 font-mono">{m.turma?.horarioInicio} — {m.turma?.horarioFim}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
