import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPlayerById, deletePlayer, updatePlayer } from '../services/api';
import { formatarValor } from '../utils';
import PlayerForm from '../components/PlayerForm';

export default function DetalheJogador() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [alert, setAlert] = useState(null);
  const [editando, setEditando] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => { fetchPlayer(); }, [id]); // eslint-disable-line

  async function fetchPlayer() {
    setLoading(true);
    setError('');
    try {
      const res = await getPlayerById(id);
      setPlayer(res.data);
    } catch (err) {
      setError(err.response?.status === 404 ? 'Jogador não encontrado.' : 'Erro ao carregar jogador.');
    } finally {
      setLoading(false);
    }
  }

  function showAlert(type, msg) {
    setAlert({ type, msg });
    setTimeout(() => setAlert(null), 4000);
  }

  async function handleUpdate(data) {
    setFormLoading(true);
    try {
      await updatePlayer(id, data);
      showAlert('success', 'Jogador atualizado com sucesso!');
      setEditando(false);
      fetchPlayer();
    } catch (err) {
      showAlert('error', err.response?.data?.error || 'Erro ao atualizar.');
    } finally {
      setFormLoading(false);
    }
  }

  async function handleDelete() {
    try {
      await deletePlayer(id);
      navigate('/');
    } catch (err) {
      showAlert('error', 'Erro ao remover jogador.');
    }
  }

  if (loading) return <div className="page-container"><div className="loading"><div className="spinner" /><span>Carregando...</span></div></div>;
  if (error) return <div className="page-container"><div className="alert alert-error">⚠ {error}</div><button className="btn btn-secondary" onClick={() => navigate('/')}>← Voltar</button></div>;

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => navigate('/')}>← Voltar para lista</button>

      {alert && (
        <div className={`alert alert-${alert.type}`}>{alert.type === 'success' ? '✓' : '⚠'} {alert.msg}</div>
      )}

      {!editando ? (
        <>
          <div className="detail-header">
            {/* Ícone de posição no lugar da foto */}
            <div className="detail-avatar">
              <span className="detail-avatar-icon">👤</span>
            </div>
            <div>
              <h1 className="detail-nome">{player.nome}</h1>
              <div className="detail-valor">{formatarValor(player.valor_mercado)}</div>
              <div className="detail-tags">
                <span className="badge badge-green">{player.posicao}</span>
                <span className="badge badge-yellow">🌍 {player.nacionalidade}</span>
                <span className="badge badge-green">🏟 {player.clube}</span>
                <span className="badge badge-yellow">🎂 {player.idade} anos</span>
              </div>
              <div className="detail-actions">
                <button className="btn btn-primary" onClick={() => setEditando(true)}>✏ Editar jogador</button>
                <button className="btn btn-danger" onClick={() => setConfirmDelete(true)}>🗑 Excluir</button>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h2 className="detail-section-title">ESTATÍSTICAS</h2>
            <div className="detail-stats-grid">
              {[
                { label: 'Posição', value: player.posicao },
                { label: 'Idade', value: `${player.idade} anos` },
                { label: 'Nacionalidade', value: player.nacionalidade },
                { label: 'Clube Atual', value: player.clube },
                { label: 'Valor de Mercado', value: formatarValor(player.valor_mercado), green: true },
                { label: 'Cadastrado em', value: player.criado_em ? new Date(player.criado_em).toLocaleDateString('pt-BR') : '—' },
              ].map((s) => (
                <div key={s.label} className="detail-stat">
                  <div className="detail-stat-label">{s.label}</div>
                  <div className="detail-stat-value" style={s.green ? { color: 'var(--verde-neon)' } : {}}>{s.value}</div>
                </div>
              ))}
            </div>
          </div>

          {player.carreira && (
            <div className="detail-section">
              <h2 className="detail-section-title">HISTÓRICO DE CARREIRA</h2>
              <p style={{ color: 'var(--cinza-texto)', lineHeight: 1.7 }}>{player.carreira}</p>
            </div>
          )}
        </>
      ) : (
        <div className="detail-section">
          <h2 className="detail-section-title" style={{ marginBottom: '1.5rem' }}>✏ EDITAR: {player.nome}</h2>
          <PlayerForm player={player} onSubmit={handleUpdate} onCancel={() => setEditando(false)} loading={formLoading} />
        </div>
      )}

      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(false)}>
          <div className="modal" style={{ maxWidth: 380 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title" style={{ color: 'var(--vermelho)' }}>⚠ CONFIRMAR EXCLUSÃO</span>
              <button className="modal-close" onClick={() => setConfirmDelete(false)}>✕</button>
            </div>
            <div className="modal-body">
              <p style={{ color: 'var(--cinza-texto)' }}>
                Deseja remover <strong style={{ color: 'var(--branco)' }}>{player.nome}</strong> permanentemente?
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setConfirmDelete(false)}>Cancelar</button>
              <button className="btn btn-danger" onClick={handleDelete}>Sim, excluir</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
