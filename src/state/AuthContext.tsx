import React, { createContext, useContext, useState } from 'react';

import { auth } from "../Firebase/firebaseconfig";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { signInWithEmailAndPassword } from "firebase/auth";


export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}


interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (name: string, avatar?: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);


const login = async (email: string, password: string) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);

    setUser({
      id: result.user.uid,
      name: result.user.email?.split("@")[0] || "",
      email: result.user.email || "",
      avatar: result.user.photoURL || ""
    });
  } catch (error: any) {
    throw new Error(error.message || 'Login failed');
  }
};
      

const signup = async (name: string, email: string, password: string) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);

    setUser({
      id: result.user.uid,
      name,
      email: result.user.email || "",
      avatar: result.user.photoURL || ""
    });
  } catch (error: any) {
    throw new Error(error.message || 'Signup failed');
  }
};
      
  const logout = () => {
    setUser(null);
  };

  const updateProfile = (name: string, avatar?: string) => {
    if (user) {
      setUser({ ...user, name, avatar: avatar || user.avatar });
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
