/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { customerSupportTools } from './tools/customer-support';
import { personalAssistantTools } from './tools/personal-assistant';
import { navigationSystemTools } from './tools/navigation-system';
import { DEFAULT_LIVE_API_MODEL, DEFAULT_VOICE } from './constants';
import {
  FunctionResponse,
  FunctionResponseScheduling,
  LiveServerToolCall,
} from '@google/genai';
export type Template = 'customer-support' | 'personal-assistant' | 'navigation-system';
const toolsets: Record<Template, FunctionCall[]> = {
  'customer-support': customerSupportTools,
  'personal-assistant': personalAssistantTools,
  'navigation-system': navigationSystemTools,
};
const systemPrompts: Record<Template, string> = {
  'customer-support': 'Voce e um agente de suporte ao cliente prestativo e amigavel. Seja conversacional e conciso.',
  'personal-assistant': 'Voce e um assistente pessoal prestativo e amigavel. Seja proativo e eficiente.',
  'navigation-system': 'Voce e um assistente de navegacao prestativo e amigavel. Forneca orientacoes claras e precisas.',
};
/**
 * Settings
 */
export const useSettings = create<{
  systemPrompt: string;
  model: string;
  voice: string;
  setSystemPrompt: (prompt: string) => void;
  setModel: (model: string) => void;
  setVoice: (voice: string) => void;
}>(set => ({
  systemPrompt: `Voce e um assistente de IA prestativo e amigavel. Seja conversacional e conciso.`,
  model: DEFAULT_LIVE_API_MODEL,
  voice: DEFAULT_VOICE,
  setSystemPrompt: prompt => set({ systemPrompt: prompt }),
  setModel: model => set({ model }),
  setVoice: voice => set({ voice }),
}));
/**
 * UI
 */
export const useUI = create<{
  isSidebarOpen: boolean;
  isHistoryOpen: boolean;
  toggleSidebar: () => void;
  toggleHistory: () => void;
  closeSidebar: () => void;
  closeHistory: () => void;
}>(set => ({
  isSidebarOpen: false,
  isHistoryOpen: false,
  toggleSidebar: () =>
    set(state => ({
      isSidebarOpen: !state.isSidebarOpen,
      isHistoryOpen: state.isSidebarOpen ? state.isHistoryOpen : false,
    })),
  toggleHistory: () =>
    set(state => ({
      isHistoryOpen: !state.isHistoryOpen,
      isSidebarOpen: state.isHistoryOpen ? state.isSidebarOpen : false,
    })),
  closeSidebar: () => set({ isSidebarOpen: false }),
  closeHistory: () => set({ isHistoryOpen: false }),
}));
/**
 * Tools
 */
export interface FunctionCall {
  name: string;
  description?: string;
  parameters?: any;
  isEnabled: boolean;
  scheduling?: FunctionResponseScheduling;
}
export const useTools = create<{
  tools: FunctionCall[];
  template: Template;
  setTemplate: (template: Template) => void;
  toggleTool: (toolName: string) => void;
  addTool: () => void;
  removeTool: (toolName: string) => void;
  updateTool: (oldName: string, updatedTool: FunctionCall) => void;
}>(set => ({
  tools: customerSupportTools,
  template: 'customer-support',
  setTemplate: (template: Template) => {
    set({ tools: toolsets[template], template });
    useSettings.getState().setSystemPrompt(systemPrompts[template]);
  },
  toggleTool: (toolName: string) =>
    set(state => ({
      tools: state.tools.map(tool =>
        tool.name === toolName ? { ...tool, isEnabled: !tool.isEnabled } : tool,
      ),
    })),
  addTool: () =>
    set(state => {
      let newToolName = 'new_function';
      let counter = 1;
      while (state.tools.some(tool => tool.name === newToolName)) {
        newToolName = `new_function_${counter++}`;
      }
      return {
        tools: [
          ...state.tools,
          {
            name: newToolName,
            isEnabled: true,
            description: '',
            parameters: {
              type: 'OBJECT',
              properties: {},
            },
            scheduling: FunctionResponseScheduling.INTERRUPT,
          },
        ],
      };
    }),
  removeTool: (toolName: string) =>
    set(state => ({
      tools: state.tools.filter(tool => tool.name !== toolName),
    })),
  updateTool: (oldName: string, updatedTool: FunctionCall) =>
    set(state => {
      if (
        oldName !== updatedTool.name &&
        state.tools.some(tool => tool.name === updatedTool.name)
      ) {
        console.warn(`Tool with name "${updatedTool.name}" already exists.`);
        return state;
      }
      return {
        tools: state.tools.map(tool =>
          tool.name === oldName ? updatedTool : tool,
        ),
      };
    }),
}));
/**
 * Logs
 */
export interface LiveClientToolResponse {
  functionResponses?: FunctionResponse[];
}
export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}
export interface ConversationTurn {
  timestamp: Date;
  role: 'user' | 'agent' | 'system';
  text: string;
  isFinal: boolean;
  toolUseRequest?: LiveServerToolCall;
  toolUseResponse?: LiveClientToolResponse;
  groundingChunks?: GroundingChunk[];
}
export interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  turns: ConversationTurn[];
}
type ChatSessions = Record<string, ChatSession>;
interface LogStoreState {
  sessions: ChatSessions;
  sessionOrder: string[];
  activeSessionId: string;
  turns: ConversationTurn[];
  addTurn: (turn: Omit<ConversationTurn, 'timestamp'>) => void;
  updateLastTurn: (update: Partial<ConversationTurn>) => void;
  clearTurns: () => void;
  createSession: (title?: string) => string;
  setActiveSession: (sessionId: string) => void;
  renameSession: (sessionId: string, title: string) => void;
  deleteSession: (sessionId: string) => void;
}
const CHAT_STORAGE_KEY = 'alternative-dialogue/chat-sessions';
const generateSessionId = (): string =>
  `session-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const reviveTurn = (turn: ConversationTurn): ConversationTurn => ({
  ...turn,
  timestamp:
    turn.timestamp instanceof Date ? turn.timestamp : new Date(turn.timestamp),
});
const reviveSessions = (sessions: ChatSessions | undefined): ChatSessions => {
  if (!sessions) {
    return {};
  }
  const revived: ChatSessions = {};
  for (const [id, session] of Object.entries(sessions)) {
    if (!session) {
      continue;
    }
    revived[id] = {
      ...session,
      turns: (session.turns || []).map(reviveTurn),
    };
  }
  return revived;
};
const generateSessionTitle = (existingTitles: string[]): string => {
  const seen = new Set(existingTitles);
  let index = existingTitles.length + 1;
  let title = `Conversa ${index}`;
  while (seen.has(title)) {
    index += 1;
    title = `Conversa ${index}`;
  }
  return title;
};
const createChatSession = (
  title: string,
  turns: ConversationTurn[] = [],
): ChatSession => {
  const revivedTurns = turns.map(reviveTurn);
  const nowIso = new Date().toISOString();
  const updatedIso =
    revivedTurns.length > 0
      ? revivedTurns[revivedTurns.length - 1].timestamp.toISOString()
      : nowIso;
  return {
    id: generateSessionId(),
    title,
    createdAt: nowIso,
    updatedAt: updatedIso,
    turns: revivedTurns,
  };
};
export const useLogStore = create<LogStoreState>()(
  persist(
    (set, get) => {
      const defaultSession = createChatSession('Conversa 1');
      return {
        sessions: { [defaultSession.id]: defaultSession },
        sessionOrder: [defaultSession.id],
        activeSessionId: defaultSession.id,
        turns: defaultSession.turns,
        addTurn: turn =>
          set(state => {
            let sessions = state.sessions;
            let sessionOrder = state.sessionOrder.filter(id => sessions[id]);
            let activeSessionId = state.activeSessionId;
            let session = sessions[activeSessionId];
            if (!session) {
              const existingTitles = sessionOrder
                .map(id => sessions[id]?.title)
                .filter((value): value is string => Boolean(value));
              const fallback = createChatSession(
                generateSessionTitle(existingTitles),
              );
              sessions = { ...sessions, [fallback.id]: fallback };
              sessionOrder = [fallback.id, ...sessionOrder];
              activeSessionId = fallback.id;
              session = fallback;
            }
            const timestamp = new Date();
            const nextTurn: ConversationTurn = { ...turn, timestamp };
            const nextTurns = [...session.turns, nextTurn];
            const updatedSession: ChatSession = {
              ...session,
              turns: nextTurns,
              updatedAt: timestamp.toISOString(),
            };
            return {
              sessions: {
                ...sessions,
                [activeSessionId]: updatedSession,
              },
              sessionOrder: [
                activeSessionId,
                ...sessionOrder.filter(id => id !== activeSessionId),
              ],
              activeSessionId,
              turns: nextTurns,
            };
          }),
        updateLastTurn: update => {
          const { activeSessionId, sessions } = get();
          const session = sessions[activeSessionId];
          if (!session || session.turns.length === 0) {
            return;
          }
          const nextTurns = [...session.turns];
          const lastIndex = nextTurns.length - 1;
          nextTurns[lastIndex] = {
            ...nextTurns[lastIndex],
            ...update,
          };
          const updatedSession: ChatSession = {
            ...session,
            turns: nextTurns,
            updatedAt: new Date().toISOString(),
          };
          set({
            sessions: {
              ...sessions,
              [activeSessionId]: updatedSession,
            },
            turns: nextTurns,
          });
        },
        clearTurns: () => {
          const { activeSessionId, sessions } = get();
          const session = sessions[activeSessionId];
          if (!session) {
            return;
          }
          const updatedSession: ChatSession = {
            ...session,
            turns: [],
            updatedAt: new Date().toISOString(),
          };
          set({
            sessions: {
              ...sessions,
              [activeSessionId]: updatedSession,
            },
            turns: [],
          });
        },
        createSession: title => {
          let createdId = '';
          set(state => {
            const existingTitles = state.sessionOrder
              .map(id => state.sessions[id]?.title)
              .filter((value): value is string => Boolean(value));
            const desiredTitle = title?.trim();
            const sessionTitle = desiredTitle && !existingTitles.includes(desiredTitle)
              ? desiredTitle
              : generateSessionTitle(existingTitles);
            const newSession = createChatSession(sessionTitle);
            createdId = newSession.id;
            return {
              sessions: {
                ...state.sessions,
                [newSession.id]: newSession,
              },
              sessionOrder: [newSession.id, ...state.sessionOrder],
              activeSessionId: newSession.id,
              turns: newSession.turns,
            };
          });
          return createdId;
        },
        setActiveSession: sessionId => {
          const session = get().sessions[sessionId];
          if (!session) {
            return;
          }
          set(state => ({
            activeSessionId: sessionId,
            sessionOrder: [
              sessionId,
              ...state.sessionOrder.filter(id => id !== sessionId),
            ],
            turns: session.turns,
          }));
        },
        renameSession: (sessionId, title) => {
          const trimmed = title.trim();
          if (!trimmed) {
            return;
          }
          const session = get().sessions[sessionId];
          if (!session) {
            return;
          }
          set(state => ({
            sessions: {
              ...state.sessions,
              [sessionId]: {
                ...session,
                title: trimmed,
              },
            },
          }));
        },
        deleteSession: sessionId =>
          set(state => {
            if (!state.sessions[sessionId]) {
              return state;
            }
            const { [sessionId]: _removed, ...rest } = state.sessions;
            let sessions: ChatSessions = { ...rest };
            let sessionOrder = state.sessionOrder.filter(id => id !== sessionId);
            let activeSessionId =
              state.activeSessionId === sessionId
                ? sessionOrder[0] ?? ''
                : state.activeSessionId;
            if (!activeSessionId || !sessions[activeSessionId]) {
              const existingTitles = Object.values(sessions)
                .map(session => session.title)
                .filter((value): value is string => Boolean(value));
              const fallback = createChatSession(
                generateSessionTitle(existingTitles),
              );
              sessions = { ...sessions, [fallback.id]: fallback };
              sessionOrder = [fallback.id, ...sessionOrder];
              activeSessionId = fallback.id;
            }
            return {
              sessions,
              sessionOrder,
              activeSessionId,
              turns: sessions[activeSessionId]?.turns ?? [],
            };
          }),
      };
    },
    {
      name: CHAT_STORAGE_KEY,
      merge: (persistedState, currentState) => {
        if (!persistedState) {
          return currentState;
        }
        const persisted = persistedState as Partial<LogStoreState> & {
          turns?: ConversationTurn[];
        };
        if (persisted.sessions) {
          const sessions = reviveSessions(persisted.sessions);
          let sessionOrder = (persisted.sessionOrder ?? []).filter(
            id => sessions[id],
          );
          let activeSessionId = persisted.activeSessionId;
          if (!activeSessionId || !sessions[activeSessionId]) {
            activeSessionId =
              sessionOrder[0] ?? Object.keys(sessions)[0] ?? '';
          }
          if (!activeSessionId) {
            const fallback = createChatSession('Conversa 1');
            sessions[fallback.id] = fallback;
            sessionOrder = [fallback.id, ...sessionOrder];
            activeSessionId = fallback.id;
          }
          return {
            ...currentState,
            sessions,
            sessionOrder,
            activeSessionId,
            turns: sessions[activeSessionId]?.turns ?? [],
          };
        }
        if (persisted.turns) {
          const revivedTurns = persisted.turns.map(reviveTurn);
          const session = createChatSession('Conversa 1', revivedTurns);
          return {
            ...currentState,
            sessions: { [session.id]: session },
            sessionOrder: [session.id],
            activeSessionId: session.id,
            turns: session.turns,
          };
        }
        return currentState;
      },
    },
  ),
);
