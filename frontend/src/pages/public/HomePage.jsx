import { Link } from 'react-router-dom';
import { FaDumbbell, FaUsers, FaClock, FaArrowRight } from 'react-icons/fa';
import { HiSparkles, HiShieldCheck, HiCreditCard } from 'react-icons/hi2';
import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function HomePage() {
    const [modalidades, setModalidades] = useState([]);
    const [turmas, setTurmas] = useState([]);

    useEffect(() => {
        Promise.all([
            api.get('/modalidades').catch(() => ({ data: [] })),
            api.get('/turmas').catch(() => ({ data: [] }))
        ]).then(([modRes, turRes]) => {
            setModalidades(modRes.data);
            setTurmas(turRes.data);
        });
    }, []);

    const diasMap = { seg: 'Seg', ter: 'Ter', qua: 'Qua', qui: 'Qui', sex: 'Sex', sab: 'Sáb', dom: 'Dom' };

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-surface-900 via-primary-900 to-surface-950 text-white">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE0VjBoLTJ2MTRIMjBWMGgtMnYxNEgwdjJoMTR2MTRIMHYyaDE0djE0aDJ2LTE0aDE0djE0aDJ2LTE0aDE0di0yaC0xNFYxNmgxNHYtMkgzNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-50" />
                <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
                    <div className="text-center max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-8 border border-white/20">
                            <HiSparkles className="text-accent-400" />
                            <span>Sua academia do bairro</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6">
                            Transforme seu
                            <span className="bg-gradient-to-r from-accent-400 to-accent-500 bg-clip-text text-transparent"> corpo </span>
                            e sua
                            <span className="bg-gradient-to-r from-primary-300 to-primary-400 bg-clip-text text-transparent"> mente</span>
                        </h1>
                        <p className="text-lg md:text-xl text-surface-200/80 mb-10 max-w-2xl mx-auto">
                            Oferecemos diversas modalidades com professores qualificados. Matricule-se e comece sua jornada hoje mesmo!
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/cadastro"
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-500 to-accent-600 text-white font-bold rounded-2xl shadow-2xl shadow-accent-500/30 hover:shadow-accent-500/50 hover:scale-105 transition-all duration-300 text-lg"
                            >
                                Começar agora
                                <FaArrowRight />
                            </Link>
                            <Link
                                to="/turmas"
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 text-lg"
                            >
                                Ver turmas
                            </Link>
                        </div>
                    </div>
                </div>
                {/* Wave divider */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 100" className="w-full h-auto fill-surface-50">
                        <path d="M0,60 C360,100 720,0 1080,50 C1260,75 1380,60 1440,60 L1440,100 L0,100 Z" />
                    </svg>
                </div>
            </section>

            {/* Features */}
            <section className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-surface-800 mb-4">Por que escolher a gente?</h2>
                        <p className="text-surface-600 max-w-xl mx-auto">Tudo o que você precisa para alcançar seus objetivos</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: <FaUsers className="text-2xl" />, title: 'Professores Qualificados', desc: 'Time de profissionais experientes prontos para te guiar' },
                            { icon: <FaClock className="text-2xl" />, title: 'Horários Flexíveis', desc: 'Diversas opções de turmas para encaixar na sua rotina' },
                            { icon: <HiCreditCard className="text-2xl" />, title: 'Preços Acessíveis', desc: 'Planos que cabem no seu bolso, sem surpresas' }
                        ].map((f, i) => (
                            <div key={i} className="bg-white rounded-2xl p-8 shadow-lg shadow-surface-200/50 border border-surface-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                                <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-4 rounded-xl w-fit mb-5 group-hover:from-primary-100 group-hover:to-primary-200 transition-colors">
                                    <span className="text-primary-600">{f.icon}</span>
                                </div>
                                <h3 className="text-xl font-bold text-surface-800 mb-3">{f.title}</h3>
                                <p className="text-surface-600">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Modalidades */}
            {modalidades.length > 0 && (
                <section className="py-20 px-6 bg-gradient-to-b from-surface-50 to-white">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-surface-800 mb-4">Nossas Modalidades</h2>
                            <p className="text-surface-600">Encontre a disciplina que mais combina com você</p>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {modalidades.map((mod) => (
                                <div key={mod.id} className="bg-white rounded-2xl p-6 shadow-md border border-surface-100 hover:shadow-lg hover:border-primary-200 transition-all duration-300">
                                    <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-3 rounded-xl w-fit mb-4">
                                        <FaDumbbell className="text-white text-lg" />
                                    </div>
                                    <h3 className="text-lg font-bold text-surface-800 mb-2">{mod.nome}</h3>
                                    {mod.descricao && <p className="text-sm text-surface-600">{mod.descricao}</p>}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Turmas */}
            {turmas.length > 0 && (
                <section className="py-20 px-6">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-surface-800 mb-4">Horários das Turmas</h2>
                            <p className="text-surface-600">Escolha o melhor horário para você</p>
                        </div>
                        <div className="overflow-x-auto rounded-2xl shadow-lg border border-surface-100">
                            <table className="w-full bg-white">
                                <thead>
                                    <tr className="bg-gradient-to-r from-primary-600 to-primary-700 text-white">
                                        <th className="text-left px-6 py-4 font-semibold">Modalidade</th>
                                        <th className="text-left px-6 py-4 font-semibold">Professor</th>
                                        <th className="text-left px-6 py-4 font-semibold">Dias</th>
                                        <th className="text-left px-6 py-4 font-semibold">Horário</th>
                                        <th className="text-left px-6 py-4 font-semibold">Vagas</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {turmas.map((t, i) => (
                                        <tr key={t.id} className={`border-b border-surface-100 hover:bg-primary-50/50 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-surface-50/50'}`}>
                                            <td className="px-6 py-4 font-medium text-surface-800">{t.modalidade?.nome}</td>
                                            <td className="px-6 py-4 text-surface-600">{t.professor?.nome}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex gap-1 flex-wrap">
                                                    {t.diasSemana?.map(d => (
                                                        <span key={d} className="px-2 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-md">
                                                            {diasMap[d] || d}
                                                        </span>
                                                    ))}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-surface-700 font-mono text-sm">{t.horarioInicio} - {t.horarioFim}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${t.vagasDisponiveis > 0 ? 'bg-success-400/20 text-success-600' : 'bg-danger-400/20 text-danger-600'}`}>
                                                    {t.vagasDisponiveis > 0 ? `${t.vagasDisponiveis} vagas` : 'Lotada'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>
            )}

            {/* CTA */}
            <section className="py-20 px-6">
                <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 rounded-3xl p-12 text-center text-white shadow-2xl shadow-primary-500/20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0VjBoLTJ2MTRIMjBWMGgtMnYxNEgwdjJoMTR2MTRIMHYyaDE0djE0aDJ2LTE0aDE0djE0aDJ2LTE0aDE0di0yaC0xNFYxNmgxNHYtMkgzNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />
                    <div className="relative">
                        <HiShieldCheck className="text-5xl text-accent-400 mx-auto mb-4" />
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Pronto para começar?</h2>
                        <p className="text-lg text-primary-100 mb-8 max-w-xl mx-auto">
                            Cadastre-se gratuitamente e escolha a turma ideal para você
                        </p>
                        <Link
                            to="/cadastro"
                            className="inline-flex items-center gap-2 px-10 py-4 bg-white text-primary-700 font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 text-lg"
                        >
                            Criar minha conta <FaArrowRight />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
