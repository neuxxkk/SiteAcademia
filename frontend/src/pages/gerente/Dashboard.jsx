import { useEffect, useState } from 'react';
import { HiUsers, HiCreditCard, HiExclamationTriangle, HiCurrencyDollar } from 'react-icons/hi2';
import api from '../../services/api';

export default function Dashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/dashboard')
            .then(res => setStats(res.data))
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" /></div>;

    const cards = [
        { icon: HiUsers, label: 'Alunos Ativos', value: stats?.totalAlunos || 0, color: 'from-primary-500 to-primary-600', iconBg: 'bg-primary-100', iconColor: 'text-primary-600' },
        { icon: HiCreditCard, label: 'Pagamentos do Mês', value: stats?.pagamentos?.pagos || 0, suffix: ' pagos', color: 'from-success-500 to-success-600', iconBg: 'bg-success-400/20', iconColor: 'text-success-600' },
        { icon: HiExclamationTriangle, label: 'Pendentes / Atrasados', value: `${stats?.pagamentos?.pendentes || 0} / ${stats?.pagamentos?.atrasados || 0}`, color: 'from-warning-400 to-warning-500', iconBg: 'bg-warning-400/20', iconColor: 'text-warning-500' },
        { icon: HiCurrencyDollar, label: 'Receita do Mês', value: `R$ ${(stats?.pagamentos?.receitaMes || 0).toFixed(2)}`, color: 'from-accent-500 to-accent-600', iconBg: 'bg-accent-400/20', iconColor: 'text-accent-600' }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-surface-800">Dashboard</h1>
                <p className="text-surface-600 mt-1">Visão geral da academia</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((c, i) => (
                    <div key={i} className="bg-white rounded-2xl p-6 shadow-md border border-surface-100 hover:shadow-lg transition group">
                        <div className="flex items-center gap-4">
                            <div className={`${c.iconBg} p-3 rounded-xl group-hover:scale-110 transition`}>
                                <c.icon className={`${c.iconColor} text-xl`} />
                            </div>
                            <div>
                                <p className="text-sm text-surface-600">{c.label}</p>
                                <p className="text-2xl font-bold text-surface-800">{c.value}{c.suffix || ''}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
