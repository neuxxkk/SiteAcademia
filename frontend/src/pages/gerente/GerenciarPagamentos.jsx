import { useEffect, useState } from 'react';
import { HiCheck, HiXMark } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function GerenciarPagamentos() {
    const [pagamentos, setPagamentos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [mes, setMes] = useState(() => {
        const d = new Date();
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    });

    const statusConfig = {
        pago: { label: 'Pago', css: 'bg-success-400/20 text-success-600' },
        pendente: { label: 'Pendente', css: 'bg-warning-400/20 text-warning-500' },
        atrasado: { label: 'Atrasado', css: 'bg-danger-400/20 text-danger-600' }
    };

    useEffect(() => { loadPagamentos(); }, [mes]);

    const loadPagamentos = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/pagamentos', { params: { mes } });
            setPagamentos(data);
        } catch { toast.error('Erro ao carregar'); }
        finally { setLoading(false); }
    };

    const handleConfirmar = async (id) => {
        try {
            await api.put(`/pagamentos/${id}/confirmar`);
            toast.success('Pagamento confirmado ✅');
            loadPagamentos();
        } catch (err) { toast.error(err.response?.data?.error || 'Erro'); }
    };

    const handleCancelar = async (id) => {
        try {
            await api.put(`/pagamentos/${id}/cancelar`);
            toast.success('Confirmação revertida');
            loadPagamentos();
        } catch (err) { toast.error(err.response?.data?.error || 'Erro'); }
    };

    const handleGerar = async () => {
        try {
            const { data } = await api.post('/pagamentos/gerar');
            toast.success(data.message);
            loadPagamentos();
        } catch (err) { toast.error(err.response?.data?.error || 'Erro'); }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <h1 className="text-3xl font-bold text-surface-800">Pagamentos</h1>
                <div className="flex gap-3">
                    <input type="month" value={mes} onChange={e => setMes(e.target.value)} className="px-4 py-2.5 bg-white border border-surface-200 rounded-xl text-surface-700" />
                    <button onClick={handleGerar} className="px-4 py-2.5 bg-accent-500 text-white font-semibold rounded-xl hover:bg-accent-600 transition text-sm">Gerar Mensais</button>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-md border border-surface-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-surface-50 border-b border-surface-100">
                                <th className="text-left px-6 py-4 text-sm font-semibold text-surface-600">Aluno</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-surface-600">Valor</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-surface-600">Status</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-surface-600">Confirmado por</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-surface-600">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pagamentos.map(p => (
                                <tr key={p.id} className="border-b border-surface-100 hover:bg-surface-50/50 transition">
                                    <td className="px-6 py-4">
                                        <div>
                                            <p className="font-medium text-surface-800">{p.aluno?.nome}</p>
                                            <p className="text-xs text-surface-600">{p.aluno?.email}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-surface-700">R$ {parseFloat(p.valor).toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusConfig[p.status]?.css}`}>
                                            {statusConfig[p.status]?.label}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-surface-600 text-sm">{p.gerente?.nome || '—'}</td>
                                    <td className="px-6 py-4">
                                        {p.status !== 'pago' ? (
                                            <button onClick={() => handleConfirmar(p.id)} className="flex items-center gap-1 px-3 py-1.5 bg-success-400/20 text-success-600 text-xs font-bold rounded-lg hover:bg-success-400/30 transition">
                                                <HiCheck /> Confirmar
                                            </button>
                                        ) : (
                                            <button onClick={() => handleCancelar(p.id)} className="flex items-center gap-1 px-3 py-1.5 bg-surface-100 text-surface-600 text-xs font-medium rounded-lg hover:bg-surface-200 transition">
                                                <HiXMark /> Reverter
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {pagamentos.length === 0 && !loading && (
                                <tr><td colSpan={5} className="text-center py-12 text-surface-600">Nenhum pagamento para este mês</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
