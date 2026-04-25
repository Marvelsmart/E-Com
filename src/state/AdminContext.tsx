import React, { createContext, useContext, useState } from 'react';

export interface AdminUser {
  id: string;
  username: string;
  email: string;
}

interface AdminContextType {
  admin: AdminUser | null;
  isAdminLoggedIn: boolean;
  adminLogin: (username: string, password: string) => Promise<void>;
  adminLogout: () => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);

  const adminLogin = async (username: string, password: string) => {
    // Temporary admin login - will be replaced with Firebase later
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Simple validation - you can replace this with Firebase later
    if (username && password.length >= 6) {
      setAdmin({
        id: '1',
        username,
        email: `${username}@admin.com`
      });
    } else {
      throw new Error('Invalid admin credentials');
    }
  };

  const adminLogout = () => {
    setAdmin(null);
  };

  return (
    <AdminContext.Provider value={{ admin, isAdminLoggedIn: !!admin, adminLogin, adminLogout }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider');
  }
  return context;
}
