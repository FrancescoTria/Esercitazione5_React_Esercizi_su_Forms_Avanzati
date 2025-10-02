import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  useEffect,
} from "react";

export type User = { name: string; loggedIn: boolean } | null;

type UserContextValue = {
  user: User;
  login: (name: string) => void;
  logout: () => void;
};

const UserContext = createContext<UserContextValue | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User>(() => {
    try {
      const stored = localStorage.getItem("app_user");
      return stored ? (JSON.parse(stored) as User) : null;
    } catch {
      return null;
    }
  });

  const login = (name: string) => {
    const trimmedName = name.trim();
    if (trimmedName.length === 0) return;
    setUser({ name: trimmedName, loggedIn: true });
  };

  const logout = () => setUser(null);

  const value = useMemo(() => ({ user, login, logout }), [user]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem("app_user", JSON.stringify(user));
      } else {
        localStorage.removeItem("app_user");
      }
    } catch {
      // ignore persistence errors
    }
  }, [user]);

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within a UserProvider");
  return ctx;
}
