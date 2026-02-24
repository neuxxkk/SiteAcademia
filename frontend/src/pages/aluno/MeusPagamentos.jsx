import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function MeusPagamentos() {
    const [pagamentos, setPagamentos] = useState([]);
    const [loading, setLoading] = useState(true);

    const statusConfig = {
        pago: { label: 'Pago', css: 'bg-success-400/20 text-success-600' },
        pendente: { label: 'Pendente', css: 'bg-warning-400/20 text-warning-500' },
        atrasado: { label: 'Atrasado', css: 'bg-danger-400/20 text-danger-600' }
    };

    useEffect(() => {
        api.get('/pagamentos/meus')
            .then(res => setPagamentos(res.data))
            .catch(() => toast.error('Erro ao carregar pagamentos'))
            .finally(() => setLoading(false));
    }, []);

    const formatMes = (dateStr) => {
        const d = new Date(dateStr);
        return d.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    };

    if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" /></div>;

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-surface-800 mb-8">Meus Pagamentos</h1>

            {pagamentos.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-surface-100">
                    <p className="text-surface-600">Nenhum pagamento registrado</p>
                </div>
            ) : (
                <div className="bg-white rounded-2xl shadow-md border border-surface-100 overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-surface-50 border-b border-surface-100">
                                <th className="text-left px-6 py-4 text-sm font-semibold text-surface-600">Mês</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-surface-600">Valor</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-surface-600">Status</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-surface-600">Pago em</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pagamentos.map(p => (
                                <tr key={p.id} className="border-b border-surface-100 hover:bg-surface-50/50 transition">
                                    <td className="px-6 py-4 font-medium text-surface-800 capitalize">{formatMes(p.mesReferencia)}</td>
                                    <td className="px-6 py-4 text-surface-700">R$ {parseFloat(p.valor).toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusConfig[p.status]?.css}`}>
                                            {statusConfig[p.status]?.label}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-surface-600 text-sm">
                                        {p.dataPagamento ? new Date(p.dataPagamento).toLocaleDateString('pt-BR') : '—'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
