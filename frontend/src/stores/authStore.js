import { create } from 'zustand';

const useAuthStore = create((set) => ({
    usuario: JSON.parse(localStorage.getItem('usuario') || 'null'),
    isAuthenticated: !!localStorage.getItem('accessToken'),

    login: (usuario, accessToken, refreshToken) => {
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
        localStorage.setItem('usuario', JSON.stringify(usuario));
        set({ usuario, isAuthenticated: true });
    },

    logout: () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('usuario');
        set({ usuario: null, isAuthenticated: false });
    },

    updateUsuario: (data) => {
        set((state) => {
            const updated = { ...state.usuario, ...data };
            localStorage.setItem('usuario', JSON.stringify(updated));
            return { usuario: updated };
        });
    }
}));

export default useAuthStore;
