import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPlayer } from '../services/api';
import PlayerForm from '../components/PlayerForm';

export default function NovoJogador() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  async function handleSubmit(data) {
    setLoading(true);
    setAlert(null);
    try {
      await createPlayer(data);
      navigate('/', { state: { created: data.nome } });
    } catch (err) {
      const msg = err.response?.data?.error || 'Erro ao cadastrar jogador.';
      setAlert({ type: 'error', msg });
      setLoading(false);
    }
  }

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => navigate('/')}>
        ← Voltar para lista
      </button>

      <h1 className="page-title">
        NOVO <span>JOGADOR</span>
      </h1>
      <p className="page-subtitle">Preencha os dados do jogador abaixo.</p>

      {alert && (
        <div className={`alert alert-${alert.type}`}>
          ⚠ {alert.msg}
        </div>
      )}

      <div className="detail-section" style={{ maxWidth: 720 }}>
        <PlayerForm
          player={null}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/')}
          loading={loading}
        />
      </div>
    </div>
  );
}
