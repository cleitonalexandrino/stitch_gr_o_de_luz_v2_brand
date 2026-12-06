import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import GraoDeLuzLogo from '../../components/common/GraoDeLuzLogo';

export default function AdminLogin() {
  const { login, quickLoginAs, loading } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      await login(email, password);
      toast.show('Bem-vindo(a) ao Painel Grão de Luz!', 'success');
      navigate('/admin');
    } catch (err) {
      setErrorMsg(err.message || 'Falha na autenticação');
    }
  };

  const handleQuickLogin = (target) => {
    const user = quickLoginAs(target);
    const label = target === 'cleiton'
      ? 'Cleiton Alexandrino (Administrador)'
      : target === 'dona'
      ? 'Ludimilla Galo (Dona)'
      : 'Mariana Silva (Editora)';
    toast.show(`Entrando como ${label}`, 'info');
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link to="/" className="inline-flex items-center gap-2 group mb-4">
          <GraoDeLuzLogo size="lg" />
        </Link>
        <h2 className="font-serif text-3xl font-bold tracking-tight text-on-surface">
          Grão de Luz
        </h2>
        <p className="mt-1 text-sm text-on-surface-variant">
          Gestão Restrita do Ateliê & Catálogo
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-surface-container-low py-8 px-6 shadow-xl rounded-3xl border border-outline-variant/50 sm:px-10">
          
          {errorMsg && (
            <div className="mb-5 p-3 rounded-xl bg-error/10 border border-error/20 text-error text-xs flex items-center gap-2">
              <span className="material-symbols-outlined text-base">error</span>
              <span>{errorMsg}</span>
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
                E-mail Corporativo
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
                  mail
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="cleitonalexandrino@gmail.com ou dona@..."
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm focus:outline-hidden focus:ring-2 focus:ring-primary/40 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
                Senha de Acesso
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
                  lock
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm focus:outline-hidden focus:ring-2 focus:ring-primary/40 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 px-4 rounded-xl bg-primary hover:bg-primary/90 text-on-primary font-semibold text-sm shadow-md transition-all flex items-center justify-center gap-2 active:scale-98"
            >
              <span className="material-symbols-outlined text-lg">login</span>
              <span>{loading ? 'Verificando...' : 'Entrar no Painel'}</span>
            </button>
          </form>

          {/* Atalhos de Acesso Rápido exibidos apenas em ambiente local de desenvolvimento */}
          {import.meta.env.DEV && (
          <div className="mt-8 pt-6 border-t border-outline-variant/30 text-center">
            <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider block mb-3">
              ⚡ Acesso Rápido para Administradores
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('cleiton')}
                className="py-2.5 px-3 rounded-xl bg-primary/15 hover:bg-primary/25 text-on-surface text-xs font-semibold border border-primary/30 transition-all text-left flex flex-col shadow-xs"
              >
                <span className="flex items-center gap-1 text-[11px] font-bold text-primary">
                  <span className="material-symbols-outlined text-sm">verified_user</span>
                  Cleiton (Adm)
                </span>
                <span className="text-[10px] text-on-surface-variant mt-0.5 truncate">
                  cleitonalexandrino@
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('dona')}
                className="py-2.5 px-3 rounded-xl bg-amber-900/10 hover:bg-amber-900/20 text-amber-950 text-xs font-semibold border border-amber-900/20 transition-all text-left flex flex-col shadow-xs"
              >
                <span className="flex items-center gap-1 text-[11px] font-bold text-amber-800">
                  <span className="material-symbols-outlined text-sm">shield_person</span>
                  Ludimilla (Dona)
                </span>
                <span className="text-[10px] text-on-surface-variant mt-0.5 truncate">
                  dona@graodeluz...
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('editor')}
                className="py-2.5 px-3 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold border border-outline-variant/40 transition-all text-left flex flex-col shadow-xs"
              >
                <span className="flex items-center gap-1 text-[11px] font-bold text-on-surface">
                  <span className="material-symbols-outlined text-sm">edit_note</span>
                  Mariana (Editora)
                </span>
                <span className="text-[10px] text-on-surface-variant mt-0.5 truncate">
                  editor@graodeluz...
                </span>
              </button>
            </div>
          </div>
          )}

          <div className="mt-6 text-center">
            <Link
              to="/"
              className="text-xs text-on-surface-variant hover:text-primary transition-colors inline-flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              <span>Voltar para a Loja Pública</span>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

