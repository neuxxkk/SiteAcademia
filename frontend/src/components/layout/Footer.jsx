import { FaDumbbell } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-surface-900 text-surface-200 mt-auto">
            <div className="max-w-7xl mx-auto px-6 py-10">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-2 rounded-xl">
                            <FaDumbbell className="text-white text-sm" />
                        </div>
                        <span className="text-lg font-bold text-white">Academia</span>
                    </div>
                    <p className="text-sm text-surface-200/60">
                        © {new Date().getFullYear()} Academia de Bairro. Todos os direitos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
}
