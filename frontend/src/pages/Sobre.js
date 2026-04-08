import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Sobre() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => navigate('/')}>
        ← Voltar
      </button>

      <h1 className="page-title">SOBRE O <span>SISTEMA</span></h1>

      <div className="detail-section" style={{ maxWidth: 720 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          <div style={{
            background: 'var(--verde-escuro)',
            borderRadius: 'var(--radius)',
            padding: '2rem',
            textAlign: 'center',
            border: '1px solid var(--verde-claro)',
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '0.8rem' }}>👨‍💻</div>
            <p style={{ color: 'var(--cinza-texto)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.3rem' }}>
              Desenvolvido por
            </p>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2.5rem',
              letterSpacing: '3px',
              color: 'var(--verde-neon)',
            }}>
              LUÍS TOZZI
            </h2>
            <p style={{ color: 'var(--cinza-texto)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
              Trabalho de Desenvolvimento Web
            </p>
          </div>

          <div>
            <h3 className="detail-section-title">SOBRE O PROJETO</h3>
            <p style={{ color: 'var(--cinza-texto)', lineHeight: 1.7 }}>
              Sistema web inspirado no <strong style={{ color: 'var(--branco)' }}>Transfermarkt</strong>, o principal
              site de estatísticas e valores de mercado do futebol mundial. Permite gerenciar
              jogadores com dados como valor de mercado, clube, posição, carreira e muito mais.
            </p>
          </div>

          <div>
            <h3 className="detail-section-title">TECNOLOGIAS UTILIZADAS</h3>
            <div className="detail-stats-grid">
              {[
                { label: 'Frontend', value: 'React 18' },
                { label: 'Backend', value: 'Node.js + Express' },
                { label: 'Banco de Dados', value: 'MySQL' },
                { label: 'HTTP Client', value: 'Axios' },
                { label: 'Roteamento', value: 'React Router v6' },
                { label: 'Arquitetura', value: 'REST API' },
              ].map((item) => (
                <div key={item.label} className="detail-stat">
                  <div className="detail-stat-label">{item.label}</div>
                  <div className="detail-stat-value" style={{ fontSize: '0.95rem' }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="detail-section-title">FUNCIONALIDADES</h3>
            <ul style={{ color: 'var(--cinza-texto)', lineHeight: 2, paddingLeft: '1.2rem' }}>
              <li>✅ Listagem de jogadores com paginação</li>
              <li>✅ Busca por nome, clube ou nacionalidade</li>
              <li>✅ Cadastro de novos jogadores</li>
              <li>✅ Edição de jogadores existentes</li>
              <li>✅ Exclusão com confirmação</li>
              <li>✅ Visualização detalhada de cada jogador</li>
              <li>✅ Validações no frontend e backend</li>
              <li>✅ Mensagens de erro e sucesso</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}
