import React, { useState } from 'react';
import { cmsService } from '../../../services/cmsService';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';

export default function TeamTab() {
  const { currentUser, isDona } = useAuth();
  const toast = useToast();

  const [users, setUsers] = useState(() => cmsService.getUsers());
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState('editor');

  const handleAddUser = (e) => {
    e.preventDefault();
    if (!isDona) {
      toast.show('Apenas a Dona do site pode convidar colaboradores.', 'error');
      return;
    }

    try {
      const updated = cmsService.addUser({
        name: newName,
        email: newEmail,
        role: newRole
      }, currentUser);
      setUsers(updated);
      setNewName('');
      setNewEmail('');
      toast.show(`Colaborador(a) ${newName} adicionado(a) com sucesso!`, 'success');
    } catch (err) {
      toast.show(err.message, 'error');
    }
  };

  const handleDelete = (userToDelete) => {
    if (userToDelete.role === 'dona' && users.filter(u => u.role === 'dona').length <= 1) {
      toast.show('Não é possível remover a única conta de Dona do ateliê.', 'error');
      return;
    }

    if (window.confirm(`Deseja remover o acesso de ${userToDelete.name}?`)) {
      try {
        const updated = cmsService.deleteUser(userToDelete.id, currentUser);
        setUsers(updated);
        toast.show('Acesso removido.', 'info');
      } catch (err) {
        toast.show(err.message, 'error');
      }
    }
  };

  if (!isDona) {
    return (
      <div className="p-8 text-center bg-surface-container-low rounded-2xl border border-outline-variant/40 space-y-3">
        <span className="material-symbols-outlined text-4xl text-amber-700">lock</span>
        <h3 className="font-serif text-lg font-bold text-on-surface">
          Acesso Restrito à Dona
        </h3>
        <p className="text-xs text-on-surface-variant max-w-md mx-auto">
          Apenas a proprietária principal do ateliê tem permissão para adicionar, remover colaboradores ou delegar cargos na equipe.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="pb-4 border-b border-outline-variant/30">
        <h2 className="font-serif text-2xl font-bold text-on-surface">
          Gestão da Equipe & Permissões
        </h2>
        <p className="text-xs text-on-surface-variant">
          Controle quem pode editar o site. Colaboradores comuns só alteram o Rascunho. Apenas você (Dona) tem autorização para publicar as alterações no ar.
        </p>
      </div>

      {/* Formulário para Convidar Colaborador */}
      <form onSubmit={handleAddUser} className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/40 space-y-4">
        <div className="flex items-center gap-2 text-primary font-semibold text-sm">
          <span className="material-symbols-outlined text-lg">person_add</span>
          <span>Liberar Acesso para Novo Usuário</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              Nome do Colaborador
            </label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Ex: Mariana Silva"
              required
              className="w-full px-3 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-xs sm:text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              E-mail de Acesso
            </label>
            <input
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="mariana@graodeluz.com.br"
              required
              className="w-full px-3 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-xs sm:text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              Nível de Permissão
            </label>
            <select
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-xs sm:text-sm"
            >
              <option value="editor">Editor (Edita apenas Rascunho)</option>
              <option value="dona">Dona / Co-Admin (Pode Publicar no Ar)</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-primary hover:bg-primary/90 text-on-primary font-semibold text-xs shadow-sm flex items-center gap-1.5 transition-transform active:scale-95"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            <span>Adicionar à Equipe</span>
          </button>
        </div>
      </form>

      {/* Lista de Membros da Equipe */}
      <div className="bg-surface-container-low rounded-2xl border border-outline-variant/40 overflow-hidden">
        <div className="p-4 bg-surface-container font-semibold text-xs text-on-surface uppercase tracking-wider border-b border-outline-variant/40">
          Membros Autorizados ({users.length})
        </div>

        <div className="divide-y divide-outline-variant/20">
          {users.map((u) => (
            <div key={u.id} className="p-4 flex items-center justify-between gap-4 hover:bg-surface-container/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                  u.role === 'dona'
                    ? 'bg-amber-800 text-amber-100'
                    : 'bg-surface-container-highest text-on-surface'
                }`}>
                  {u.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-on-surface">
                      {u.name}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      u.role === 'dona'
                        ? 'bg-amber-100 text-amber-900 border border-amber-300'
                        : 'bg-surface border border-outline-variant/50 text-on-surface-variant'
                    }`}>
                      {u.role === 'dona' ? 'Dona (Super Admin)' : 'Editor (Rascunho)'}
                    </span>
                  </div>
                  <span className="text-xs text-on-surface-variant">
                    {u.email}
                  </span>
                </div>
              </div>

              {u.id !== currentUser?.id && (
                <button
                  onClick={() => handleDelete(u)}
                  className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
                  title="Revogar acesso"
                >
                  <span className="material-symbols-outlined text-base">person_remove</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Guia de Permissões para Transparência */}
      <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 space-y-2 text-xs text-on-surface">
        <span className="font-bold text-primary flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
          <span className="material-symbols-outlined text-sm">verified_user</span>
          Como funcionam as permissões:
        </span>
        <ul className="space-y-1 text-on-surface-variant list-disc pl-5">
          <li><strong>Dona (Super Admin):</strong> Tem o botão mágico "Publicar no Site", gerencia colaboradores, edita tudo e define o WhatsApp/Pix de recebimento.</li>
          <li><strong>Editor (Assistente/Agência):</strong> Pode redigir novos pitches, cadastrar velas, trocar banners e testar tudo em visualização privada. Suas alterações ficam salvas em <em>Rascunho</em> e NUNCA vão para o ar até que a Dona aprove e clique em "Publicar".</li>
        </ul>
      </div>
    </div>
  );
}

