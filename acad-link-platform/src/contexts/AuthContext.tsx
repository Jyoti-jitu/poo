import React, { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "student" | "teacher" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => void;
  signup: (name: string, email: string, password: string, role: UserRole) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Demo users
const demoUsers: Record<string, User> = {
  "student@campus.edu": { id: "1", name: "Alex Johnson", email: "student@campus.edu", role: "student", department: "Computer Science" },
  "teacher@campus.edu": { id: "2", name: "Dr. Sarah Chen", email: "teacher@campus.edu", role: "teacher", department: "Computer Science" },
  "admin@campus.edu": { id: "3", name: "Admin User", email: "admin@campus.edu", role: "admin" },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, _password: string) => {
    const found = demoUsers[email];
    if (found) {
      setUser(found);
    } else {
      // Create a default student user
      setUser({ id: Date.now().toString(), name: email.split("@")[0], email, role: "student" });
    }
  };

  const signup = (name: string, email: string, _password: string, role: UserRole) => {
    setUser({ id: Date.now().toString(), name, email, role, department: "General" });
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
