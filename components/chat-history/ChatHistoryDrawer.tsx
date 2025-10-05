import { useMemo } from 'react';
import cn from 'classnames';
import { useLogStore, useUI } from '@/lib/state';
import type { ChatSession } from '@/lib/state';

const pad = (value: number): string => value.toString().padStart(2, '0');

const timestampLabel = (iso: string): string => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return 'Agora';
  }

  const diff = Date.now() - date.getTime();
  if (diff < 60_000) {
    return 'Agora';
  }
  if (diff < 3_600_000) {
    return Math.floor(diff / 60_000) + ' min';
  }
  if (diff < 86_400_000) {
    return Math.floor(diff / 3_600_000) + ' h';
  }

  return (
    pad(date.getDate()) +
    '/' +
    pad(date.getMonth() + 1) +
    ' ' +
    pad(date.getHours()) +
    ':' +
    pad(date.getMinutes())
  );
};

const ChatHistoryDrawer = () => {
  const sessionOrder = useLogStore(state => state.sessionOrder);
  const sessions = useLogStore(state => state.sessions);
  const activeSessionId = useLogStore(state => state.activeSessionId);
  const createSession = useLogStore(state => state.createSession);
  const setActiveSession = useLogStore(state => state.setActiveSession);
  const renameSession = useLogStore(state => state.renameSession);
  const deleteSession = useLogStore(state => state.deleteSession);

  const { isHistoryOpen, toggleHistory, closeHistory } = useUI();

  const items = useMemo(
    () =>
      sessionOrder
        .map(id => sessions[id])
        .filter((session): session is ChatSession => Boolean(session)),
    [sessionOrder, sessions],
  );

  const handleCreate = () => {
    createSession();
  };

  const handleRename = (session: ChatSession) => {
    const nextTitle = window.prompt('Renomear conversa', session.title);
    if (!nextTitle) {
      return;
    }
    renameSession(session.id, nextTitle);
  };

  const handleDelete = (session: ChatSession) => {
    const confirmed = window.confirm('Remover conversa selecionada?');
    if (!confirmed) {
      return;
    }
    deleteSession(session.id);
  };

  const handleSelect = (sessionId: string) => {
    setActiveSession(sessionId);
    closeHistory();
  };

  return (
    <>
      <aside
        className={cn('history-drawer', { open: isHistoryOpen })}
        aria-hidden={!isHistoryOpen}
      >
        <div className="chat-sessions-panel">
          <header className="chat-sessions-header">
            <span className="chat-sessions-title">Conversas</span>
            <div className="chat-sessions-controls">
              <button
                type="button"
                className="chat-sessions-new"
                onClick={handleCreate}
              >
                <span className="material-symbols-outlined">add</span>
                <span>Novo chat</span>
              </button>
              <button
                type="button"
                className="chat-sessions-close"
                aria-label="Fechar historico"
                onClick={toggleHistory}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
          </header>
          <ul className="chat-session-list">
            {items.map(session => (
              <li
                key={session.id}
                className={cn('chat-session-item', {
                  active: session.id === activeSessionId,
                })}
                onClick={() => handleSelect(session.id)}
              >
                <div className="chat-session-row">
                  <span className="chat-session-title">{session.title}</span>
                  <div className="chat-session-actions">
                    <button
                      type="button"
                      className="chat-session-action"
                      title="Renomear conversa"
                      onClick={event => {
                        event.stopPropagation();
                        handleRename(session);
                      }}
                    >
                      <span className="material-symbols-outlined">edit</span>
                    </button>
                    <button
                      type="button"
                      className="chat-session-action"
                      title="Excluir conversa"
                      onClick={event => {
                        event.stopPropagation();
                        handleDelete(session);
                      }}
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </div>
                <div className="chat-session-meta">
                  <span>{session.turns.length} turnos</span>
                  <span className="divider">•</span>
                  <span>{timestampLabel(session.updatedAt)}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </aside>
      {isHistoryOpen ? (
        <div
          className="history-overlay"
          role="presentation"
          onClick={toggleHistory}
        />
      ) : null}
    </>
  );
};

export default ChatHistoryDrawer;

