import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Check for stored token on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // setIsLoading(true);

      // // Mock API call - replace with real API
      // await new Promise(resolve => setTimeout(resolve, 1000));

      // // Mock response based on email
      // let mockUser: User;
      // if (email === 'admin@bookstore.com') {
      //   mockUser = { id: '1', email, name: 'Admin User', role: 'admin' };
      // } else {
      //   mockUser = { id: '2', email, name: 'John Doe', role: 'user' };
      // }

      // const mockToken = 'mock-jwt-token';

      // localStorage.setItem('token', mockToken);
      // localStorage.setItem('user', JSON.stringify(mockUser));
      // setUser(mockUser);


      setIsLoading(true);
      const res = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        headers: {

          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);



      toast({
        title: "Welcome back!",
        description: `Logged in as ${data.user.name}!`,
      });

      return true;
    } catch (error) {
      toast({
        title: "Login failed",
        description: "Please check your credentials and try again.",
        variant: "destructive",
      });
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // const register = async (email: string, password: string, name: string): Promise<boolean> => {
  //   try {
  //     setIsLoading(true);

  //     // Mock API call
  //     await new Promise(resolve => setTimeout(resolve, 1000));

  //     const mockUser: User = { id: Date.now().toString(), email, name, role: 'user' };
  //     const mockToken = 'mock-jwt-token';

  //     localStorage.setItem('token', mockToken);
  //     localStorage.setItem('user', JSON.stringify(mockUser));
  //     setUser(mockUser);

  //     toast({
  //       title: "Account created!",
  //       description: `Welcome to our bookstore, ${name}!`,
  //     });

  //     return true;
  //   } catch (error) {
  //     toast({
  //       title: "Registration failed",
  //       description: "Please try again.",
  //       variant: "destructive",
  //     });
  //     return false;
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };
  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    try {
      setIsLoading(true);

      const res = await fetch('http://localhost:8000/api/auth/register', {
        method: 'POST',
        headers: {

          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, name }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      // localStorage.setItem('token', data.token);
      // localStorage.setItem('user', JSON.stringify(data.user));
      // setUser(data.user);

      toast({
        title: "Account created!",
        description: `Welcome to our bookstore, ${data.user.name}!`,
      });

      return true;
    } catch (error) {
      toast({
        title: "Registration failed",
        description: (error as Error).message,
        variant: "destructive",
      });
      return false;
    } finally {
      setIsLoading(false);
    }
  };
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    toast({
      title: "Logged out",
      description: "Come back soon!",
    });
  };

  const value = {
    user,
    login,
    register,
    logout,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};