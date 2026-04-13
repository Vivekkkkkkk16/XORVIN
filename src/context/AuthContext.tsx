/**
 * AuthContext — Frontend-only mock authentication
 *
 * PERFORMANCE CONTRACTS:
 * - Context value is stable — avoids unnecessary consumer re-renders
 * - No localStorage (per constraints) — session-only state via useState
 * - login/logout are stable references via useCallback
 */
import { createContext, useContext, useState, useCallback, ReactNode } from "react";

export type UserRole = "student" | "school";

export interface AuthUser {
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextValue {
  user: AuthUser | null;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  login: async () => false,
  logout: () => {},
  isAuthenticated: false,
});

export const useAuth = () => useContext(AuthContext);

// Mock user database
const MOCK_USERS: Record<string, { password: string; name: string; role: UserRole }> = {
  "student@xorvin.in": { password: "demo123", name: "Aryan Mehta",     role: "student" },
  "school@xorvin.in":  { password: "demo123", name: "Westfield Academy", role: "school"  },
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);

  const login = useCallback(async (email: string, password: string, role: UserRole): Promise<boolean> => {
    // Simulate network delay
    await new Promise(r => setTimeout(r, 600));
    const found = MOCK_USERS[email.toLowerCase()];
    if (found && found.password === password && found.role === role) {
      setUser({ name: found.name, email, role: found.role });
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};
