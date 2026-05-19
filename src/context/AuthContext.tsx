import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type UserRole = 'client' | 'vendor' | null;

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  location?: string;
  bio?: string;
  createdAt: string;
}

export interface VendorProfile extends UserProfile {
  shopName: string;
  yearsOfExperience: number;
  specialties: string[];
  portfolioImages: string[];
  pricing: Record<string, { min: number; max: number }>;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
}

interface AuthContextType {
  user: UserProfile | VendorProfile | null;
  role: UserRole;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (data: SignupData) => Promise<boolean>;
  logout: () => void;
  updateUser: (data: Partial<UserProfile>) => void;
}

export interface SignupData {
  email: string;
  password: string;
  fullName: string;
  phone: string;
  role: 'client' | 'vendor';
  shopName?: string;
  yearsOfExperience?: number;
  specialties?: string[];
  location?: string;
  bio?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_USERS: (UserProfile | VendorProfile)[] = [
  {
    id: 'client-1',
    email: 'client@fitnaija.com',
    fullName: 'Chinedu Okonkwo',
    phone: '+234 801 234 5678',
    role: 'client',
    avatar: '/vendor-1.jpg',
    location: 'Lagos, Nigeria',
    createdAt: '2024-01-15',
  },
  {
    id: 'vendor-1',
    email: 'vendor@fitnaija.com',
    fullName: 'Adebayo Johnson',
    phone: '+234 802 345 6789',
    role: 'vendor',
    avatar: '/vendor-1.jpg',
    location: 'Ikeja, Lagos',
    bio: 'Master tailor with over 15 years of experience in bespoke menswear. Specializing in traditional Nigerian attire and modern fusion wear.',
    shopName: "Adebayo's Atelier",
    yearsOfExperience: 15,
    specialties: ['Agbada', 'Senator', 'Suit', 'Kaftan'],
    portfolioImages: ['/portfolio-1.jpg', '/portfolio-2.jpg', '/portfolio-4.jpg', '/portfolio-7.jpg'],
    pricing: {
      Senator: { min: 15000, max: 50000 },
      Agbada: { min: 25000, max: 80000 },
      Suit: { min: 30000, max: 100000 },
      Kaftan: { min: 12000, max: 40000 },
    },
    rating: 4.8,
    reviewCount: 124,
    isVerified: true,
    createdAt: '2023-06-01',
  },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | VendorProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('fitnaija_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('fitnaija_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string, _password: string): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 800));
    const found = DEMO_USERS.find(u => u.email === email);
    if (found) {
      setUser(found);
      localStorage.setItem('fitnaija_user', JSON.stringify(found));
      return true;
    }
    // Auto-create a user for any email
    const newUser: UserProfile = {
      id: `user-${Date.now()}`,
      email,
      fullName: email.split('@')[0],
      role: 'client',
      createdAt: new Date().toISOString(),
    };
    setUser(newUser);
    localStorage.setItem('fitnaija_user', JSON.stringify(newUser));
    return true;
  }, []);

  const signup = useCallback(async (data: SignupData): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 1000));
    const baseProfile: UserProfile = {
      id: `user-${Date.now()}`,
      email: data.email,
      fullName: data.fullName,
      phone: data.phone,
      role: data.role,
      location: data.location || '',
      createdAt: new Date().toISOString(),
    };

    if (data.role === 'vendor') {
      const vendorProfile: VendorProfile = {
        ...baseProfile,
        shopName: data.shopName || `${data.fullName}'s Atelier`,
        yearsOfExperience: data.yearsOfExperience || 0,
        specialties: data.specialties || [],
        portfolioImages: [],
        pricing: {},
        rating: 0,
        reviewCount: 0,
        isVerified: false,
      };
      setUser(vendorProfile);
      localStorage.setItem('fitnaija_user', JSON.stringify(vendorProfile));
    } else {
      setUser(baseProfile);
      localStorage.setItem('fitnaija_user', JSON.stringify(baseProfile));
    }
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('fitnaija_user');
  }, []);

  const updateUser = useCallback((data: Partial<UserProfile>) => {
    setUser(prev => {
      if (!prev) return prev;
      const updated = { ...prev, ...data };
      localStorage.setItem('fitnaija_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || null,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
