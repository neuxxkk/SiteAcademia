import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function MinhasTurmas() {
  const [matriculas, setMatriculas] = useState([]);
  const [loading, setLoading] = useState(true);

  const diasMap = { seg: 'Seg', ter: 'Ter', qua: 'Qua', qui: 'Qui', sex: 'Sex', sab: 'Sáb', dom: 'Dom' };

  useEffect(() => { loadMatriculas(); }, []);

  const loadMatriculas = async () => {
    try {
      const { data } = await api.get('/matriculas/minhas');
      setMatriculas(data);
    } catch { toast.error('Erro ao carregar matrículas'); }
    finally { setLoading(false); }
  };

  const handleCancelar = async (id) => {
    if (!window.confirm('Tem certeza que deseja cancelar esta matrícula?')) return;
    try {
      await api.delete(`/matriculas/${id}`);
      toast.success('Matrícula cancelada');
      loadMatriculas();
    } catch (err) { toast.error(err.response?.data?.error || 'Erro ao cancelar'); }
  };

  if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" /></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-surface-800 mb-8">Minhas Turmas</h1>

      {matriculas.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-surface-100">
          <p className="text-surface-600">Nenhuma matrícula ativa</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-6">
          {matriculas.map(m => (
            <div key={m.id} className="bg-white rounded-2xl p-6 shadow-md border border-surface-100">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-surface-800">{m.turma?.modalidade?.nome}</h3>
                  <p className="text-surface-600">Prof. {m.turma?.professor?.nome}</p>
                </div>
                <span className="px-3 py-1 bg-success-400/20 text-success-600 text-xs font-bold rounded-full">Ativa</span>
              </div>
              <div className="flex gap-1 mb-3 flex-wrap">
                {m.turma?.diasSemana?.map(d => (
                  <span key={d} className="px-2 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded-md">{diasMap[d]}</span>
                ))}
              </div>
              <p className="text-sm text-surface-700 font-mono mb-4">{m.turma?.horarioInicio} — {m.turma?.horarioFim}</p>
              <button
                onClick={() => handleCancelar(m.id)}
                className="text-sm text-danger-500 hover:text-danger-600 font-medium hover:bg-danger-50 px-4 py-2 rounded-lg transition"
              >
                Cancelar matrícula
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
