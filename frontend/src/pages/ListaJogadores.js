import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPlayers, deletePlayer, createPlayer, updatePlayer } from '../services/api';
import { formatarValor } from '../utils';
import PlayerForm from '../components/PlayerForm';

const PER_PAGE = 8;

export default function ListaJogadores() {
  const navigate = useNavigate();
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [page, setPage] = useState(1);
  const [alert, setAlert] = useState(null);
  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const fetchPlayers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getPlayers(search);
      setPlayers(res.data);
      setPage(1);
    } catch (err) {
      showAlert('error', 'Erro ao carregar jogadores. Verifique se o backend está rodando.');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => { fetchPlayers(); }, [fetchPlayers]);

  function showAlert(type, msg) {
    setAlert({ type, msg });
    setTimeout(() => setAlert(null), 4000);
  }

  function handleSearch(e) { e.preventDefault(); setSearch(searchInput); }

  function abrirModalNovo() { setEditando(null); setModalAberto(true); }
  function abrirModalEditar(player, e) { e.stopPropagation(); setEditando(player); setModalAberto(true); }
  function fecharModal() { setModalAberto(false); setEditando(null); }

  async function handleSubmitForm(data) {
    setFormLoading(true);
    try {
      if (editando) {
        await updatePlayer(editando.id, data);
        showAlert('success', `${data.nome} atualizado com sucesso!`);
      } else {
        await createPlayer(data);
        showAlert('success', `${data.nome} cadastrado com sucesso!`);
      }
      fecharModal();
      fetchPlayers();
    } catch (err) {
      showAlert('error', err.response?.data?.error || 'Erro ao salvar jogador.');
    } finally {
      setFormLoading(false);
    }
  }

  async function handleDelete(id, nome) {
    setConfirmDelete(null);
    try {
      await deletePlayer(id);
      showAlert('success', `${nome} removido com sucesso.`);
      fetchPlayers();
    } catch (err) {
      showAlert('error', 'Erro ao remover jogador.');
    }
  }

  const totalPages = Math.ceil(players.length / PER_PAGE);
  const paginated = players.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="page-container">
      <h1 className="page-title">JOGADORES <span>EM DESTAQUE</span></h1>
      <p className="page-subtitle">{players.length} jogador{players.length !== 1 ? 'es' : ''} cadastrado{players.length !== 1 ? 's' : ''}</p>

      {alert && (
        <div className={`alert alert-${alert.type}`}>
          {alert.type === 'success' ? '✓' : '⚠'} {alert.msg}
        </div>
      )}

      <form className="search-bar" onSubmit={handleSearch}>
        <div className="search-input-wrap">
          <span className="search-icon">🔍</span>
          <input className="form-input" placeholder="Buscar por nome, clube ou nacionalidade..." value={searchInput} onChange={(e) => setSearchInput(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-primary">Buscar</button>
        {search && (
          <button type="button" className="btn btn-secondary" onClick={() => { setSearch(''); setSearchInput(''); }}>Limpar</button>
        )}
        <button type="button" className="btn btn-outline" onClick={abrirModalNovo}>+ Novo Jogador</button>
      </form>

      {loading ? (
        <div className="loading"><div className="spinner" /><span>Carregando jogadores...</span></div>
      ) : paginated.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">⚽</div>
          <p>Nenhum jogador encontrado.</p>
        </div>
      ) : (
        <div className="players-grid">
          {paginated.map((player) => (
            <div key={player.id} className="player-card" onClick={() => navigate(`/jogadores/${player.id}`)}>
              <div className="player-card-body">
                <div className="player-card-posicao-badge">{player.posicao}</div>
                <div className="player-card-nome">{player.nome}</div>
                <div className="player-card-info">🏟 {player.clube}</div>
                <div className="player-card-info">🌍 {player.nacionalidade} • {player.idade} anos</div>
                <div className="player-card-valor">{formatarValor(player.valor_mercado)}</div>
              </div>
              <div className="player-card-actions">
                <button className="btn btn-outline" onClick={(e) => abrirModalEditar(player, e)}>✏ Editar</button>
                <button className="btn btn-danger" onClick={(e) => { e.stopPropagation(); setConfirmDelete(player); }}>🗑 Excluir</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '2rem' }}>
          <button className="btn btn-secondary" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>← Anterior</button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button key={n} className={`btn ${n === page ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setPage(n)}>{n}</button>
          ))}
          <button className="btn btn-secondary" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>Próxima →</button>
        </div>
      )}

      {modalAberto && (
        <div className="modal-overlay" onClick={fecharModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">{editando ? '✏ EDITAR JOGADOR' : '+ NOVO JOGADOR'}</span>
              <button className="modal-close" onClick={fecharModal}>✕</button>
            </div>
            <div className="modal-body">
              <PlayerForm player={editando} onSubmit={handleSubmitForm} onCancel={fecharModal} loading={formLoading} />
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="modal" style={{ maxWidth: 380 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title" style={{ color: 'var(--vermelho)' }}>⚠ CONFIRMAR EXCLUSÃO</span>
              <button className="modal-close" onClick={() => setConfirmDelete(null)}>✕</button>
            </div>
            <div className="modal-body">
              <p style={{ color: 'var(--cinza-texto)' }}>
                Deseja remover <strong style={{ color: 'var(--branco)' }}>{confirmDelete.nome}</strong> permanentemente?
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setConfirmDelete(null)}>Cancelar</button>
              <button className="btn btn-danger" onClick={() => handleDelete(confirmDelete.id, confirmDelete.nome)}>Sim, excluir</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
