import React, { useState, useEffect } from 'react';
import { POSICOES } from '../utils';

const CLUBES_SUGESTOES = [
  'Real Madrid', 'Barcelona', 'Manchester City', 'Manchester United',
  'Liverpool', 'Arsenal', 'Chelsea', 'Tottenham',
  'Bayern de Munique', 'Borussia Dortmund', 'RB Leipzig',
  'Paris Saint-Germain', 'Olympique de Marseille',
  'Juventus', 'Inter de Milão', 'AC Milan', 'Napoli', 'Roma',
  'Atlético de Madrid', 'Sevilla', 'Valencia',
  'Flamengo', 'Palmeiras', 'São Paulo', 'Corinthians', 'Santos',
  'Grêmio', 'Internacional', 'Cruzeiro', 'Atlético Mineiro', 'Botafogo',
  'Boca Juniors', 'River Plate', 'Benfica', 'Porto', 'Sporting CP',
  'Ajax', 'PSV', 'Feyenoord', 'Galatasaray', 'Fenerbahçe',
  'Celtic', 'Rangers', 'Shakhtar Donetsk', 'Sem clube',
];

const camposIniciais = {
  nome: '',
  idade: '',
  nacionalidade: '',
  clube: '',
  valor_mercado: '',
  posicao: '',
  carreira: '',
};

export default function PlayerForm({ player, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(camposIniciais);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (player) {
      setForm({
        nome: player.nome || '',
        idade: player.idade || '',
        nacionalidade: player.nacionalidade || '',
        clube: player.clube || '',
        valor_mercado: player.valor_mercado || '',
        posicao: player.posicao || '',
        carreira: player.carreira || '',
      });
    }
  }, [player]);

  function validate() {
    const errs = {};
    if (!form.nome.trim()) errs.nome = 'Nome é obrigatório.';
    if (!form.idade || isNaN(form.idade) || form.idade < 15 || form.idade > 50)
      errs.idade = 'Idade deve ser entre 15 e 50.';
    if (!form.nacionalidade.trim()) errs.nacionalidade = 'Nacionalidade é obrigatória.';
    if (!form.clube.trim()) errs.clube = 'Clube é obrigatório.';
    if (!form.valor_mercado || isNaN(form.valor_mercado) || Number(form.valor_mercado) < 0)
      errs.valor_mercado = 'Valor de mercado inválido.';
    if (!form.posicao) errs.posicao = 'Posição é obrigatória.';
    return errs;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSubmit({ ...form, idade: Number(form.idade), valor_mercado: Number(form.valor_mercado) });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-group full-width">
          <label className="form-label">Nome completo *</label>
          <input className="form-input" name="nome" value={form.nome} onChange={handleChange} placeholder="Ex: Vinicius Junior" />
          {errors.nome && <span className="form-error">{errors.nome}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Idade *</label>
          <input className="form-input" type="number" name="idade" value={form.idade} onChange={handleChange} placeholder="Ex: 24" min="15" max="50" />
          {errors.idade && <span className="form-error">{errors.idade}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Posição *</label>
          <select className="form-select" name="posicao" value={form.posicao} onChange={handleChange}>
            <option value="">Selecione...</option>
            {POSICOES.map((p) => (<option key={p} value={p}>{p}</option>))}
          </select>
          {errors.posicao && <span className="form-error">{errors.posicao}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Nacionalidade *</label>
          <input className="form-input" name="nacionalidade" value={form.nacionalidade} onChange={handleChange} placeholder="Ex: Brasileira" />
          {errors.nacionalidade && <span className="form-error">{errors.nacionalidade}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Clube atual *</label>
          <input className="form-input" name="clube" value={form.clube} onChange={handleChange} placeholder="Ex: Real Madrid" list="clubes-list" autoComplete="off" />
          <datalist id="clubes-list">
            {CLUBES_SUGESTOES.map((c) => (<option key={c} value={c} />))}
          </datalist>
          {errors.clube && <span className="form-error">{errors.clube}</span>}
        </div>

        <div className="form-group full-width">
          <label className="form-label">Valor de mercado (€) *</label>
          <input className="form-input" type="number" name="valor_mercado" value={form.valor_mercado} onChange={handleChange} placeholder="Ex: 180000000" min="0" />
          {errors.valor_mercado && <span className="form-error">{errors.valor_mercado}</span>}
        </div>

        <div className="form-group full-width">
          <label className="form-label">Histórico de carreira</label>
          <textarea className="form-textarea" name="carreira" value={form.carreira} onChange={handleChange} placeholder="Ex: Clube A (2015-2018) → Clube B (2018-presente)..." />
        </div>
      </div>

      <div className="modal-footer" style={{ paddingLeft: 0, paddingRight: 0 }}>
        <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>Cancelar</button>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Salvando...' : player ? '✓ Salvar alterações' : '✓ Cadastrar jogador'}
        </button>
      </div>
    </form>
  );
}
