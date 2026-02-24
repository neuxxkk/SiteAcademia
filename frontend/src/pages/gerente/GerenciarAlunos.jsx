import { useEffect, useState } from 'react';
import { HiCheck, HiMagnifyingGlass } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function GerenciarAlunos() {
    const [alunos, setAlunos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [busca, setBusca] = useState('');
    const [filtroStatus, setFiltroStatus] = useState('');

    const statusConfig = {
        pago: { label: 'Pago', css: 'bg-success-400/20 text-success-600' },
        pendente: { label: 'Pendente', css: 'bg-warning-400/20 text-warning-500' },
        atrasado: { label: 'Atrasado', css: 'bg-danger-400/20 text-danger-600' },
        sem_registro: { label: 'Sem registro', css: 'bg-surface-100 text-surface-600' }
    };

    useEffect(() => { loadAlunos(); }, [busca, filtroStatus]);

    const loadAlunos = async () => {
        try {
            const params = {};
            if (busca) params.busca = busca;
            if (filtroStatus) params.status = filtroStatus;
            const { data } = await api.get('/alunos', { params });
            setAlunos(data);
        } catch { toast.error('Erro ao carregar alunos'); }
        finally { setLoading(false); }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-surface-800 mb-8">Gerenciar Alunos</h1>

            {/* Filtros */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                    <HiMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-200" />
                    <input
                        type="text"
                        placeholder="Buscar por nome ou e-mail..."
                        value={busca}
                        onChange={e => setBusca(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-white border border-surface-200 rounded-xl text-surface-800 focus:border-primary-400 transition"
                    />
                </div>
                <select
                    value={filtroStatus}
                    onChange={e => setFiltroStatus(e.target.value)}
                    className="px-4 py-3 bg-white border border-surface-200 rounded-xl text-surface-700 focus:border-primary-400 transition"
                >
                    <option value="">Todos os status</option>
                    <option value="pago">Pago</option>
                    <option value="pendente">Pendente</option>
                    <option value="atrasado">Atrasado</option>
                </select>
            </div>

            {/* Tabela */}
            <div className="bg-white rounded-2xl shadow-md border border-surface-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-surface-50 border-b border-surface-100">
                                <th className="text-left px-6 py-4 text-sm font-semibold text-surface-600">Nome</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-surface-600">E-mail</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-surface-600">Turma(s)</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-surface-600">Pagamento</th>
                            </tr>
                        </thead>
                        <tbody>
                            {alunos.map(a => (
                                <tr key={a.id} className="border-b border-surface-100 hover:bg-surface-50/50 transition">
                                    <td className="px-6 py-4 font-medium text-surface-800">{a.nome}</td>
                                    <td className="px-6 py-4 text-surface-600 text-sm">{a.email}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-1 flex-wrap">
                                            {a.matriculas?.map(m => (
                                                <span key={m.id} className="px-2 py-1 bg-primary-50 text-primary-700 text-xs rounded-md">{m.turma?.modalidade?.nome}</span>
                                            ))}
                                            {(!a.matriculas || a.matriculas.length === 0) && <span className="text-surface-200 text-sm">—</span>}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusConfig[a.statusPagamentoMes]?.css}`}>
                                            {statusConfig[a.statusPagamentoMes]?.label}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {alunos.length === 0 && (
                                <tr><td colSpan={4} className="text-center py-12 text-surface-600">Nenhum aluno encontrado</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
