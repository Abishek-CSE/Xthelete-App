import React, { createContext, useCallback, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [toast, setToast] = useState(null);
  const [registeredIds, setRegisteredIds] = useState([]);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signup'); // 'login' | 'signup'
  const [user, setUser] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 3400 ? null : prev));
    }, 3600);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const openAuth = useCallback((mode = 'login') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  }, []);

  const closeAuth = useCallback(() => setAuthModalOpen(false), []);

  const completeAuth = useCallback(
    (profile) => {
      setUser(profile);
      setAuthModalOpen(false);
      showToast(`Welcome to Xthlete, ${profile.name}!`);
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    showToast('Signed out of Xthlete.', 'info');
  }, [showToast]);

  const registerTournament = useCallback(
    (tournamentId, title) => {
      setRegisteredIds((prev) => (prev.includes(tournamentId) ? prev : [...prev, tournamentId]));
      showToast(`Registration confirmed for ${title}! Fixtures will be sent to your phone.`);
    },
    [showToast]
  );

  return (
    <AppContext.Provider
      value={{
        toast,
        showToast,
        dismissToast,
        registeredIds,
        registerTournament,
        authModalOpen,
        authMode,
        setAuthMode,
        openAuth,
        closeAuth,
        user,
        completeAuth,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
