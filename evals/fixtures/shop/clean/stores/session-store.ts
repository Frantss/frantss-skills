import { useSyncExternalStore } from 'react';
import { readStorage, writeStorage } from '~/lib/storage';
import type { User } from '~/lib/types';

type SessionState = {
  user: User | null;
  token: string | null;
  ready: boolean;
};

const TOKEN_KEY = 'northwind.session-token';

const initialState: SessionState = {
  user: null,
  token: readStorage<string | null>(TOKEN_KEY, null),
  ready: false,
};

let state = initialState;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function commit(next: SessionState) {
  state = next;
  emit();
}

export const sessionStore = {
  get: () => state,
  setUser(user: User | null) {
    commit({ ...state, user, ready: true });
  },
  setToken(token: string | null) {
    writeStorage(TOKEN_KEY, token);
    commit({ ...state, token });
  },
  markReady() {
    commit({ ...state, ready: true });
  },
  clear() {
    writeStorage(TOKEN_KEY, null);
    commit({ user: null, token: null, ready: true });
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

export function useSession() {
  return useSyncExternalStore(sessionStore.subscribe, sessionStore.get, sessionStore.get);
}
