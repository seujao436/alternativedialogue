/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { useUI } from '@/lib/state';

export default function Header() {
  const { toggleSidebar, toggleHistory } = useUI();

  return (
    <header>
      <div className="header-left">
        <h1>
          <span className="header-title-full">Sandbox de Chamadas de Função com Áudio Nativo</span>
          <span className="header-title-short">Gemini Live API</span>
        </h1>
        <p className="header-subtitle">Experimente conversas por voz em tempo real com IA e chamadas de função personalizáveis.</p>
      </div>
      <div className="header-right">
        <button
          className="history-button header-action-btn"
          onClick={toggleHistory}
          aria-label="Histórico de conversas"
          title="Histórico de conversas"
        >
          <span className="icon">history</span>
        </button>
        <button
          className="settings-button header-action-btn"
          onClick={toggleSidebar}
          aria-label="Configurações"
          title="Configurações"
        >
          <span className="icon">tune</span>
        </button>
      </div>
    </header>
  );
}
