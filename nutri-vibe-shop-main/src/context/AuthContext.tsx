import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  createdAt: string;
}

interface Address {
  id: string;
  type: 'home' | 'work' | 'other';
  firstName: string;
  lastName: string;
  address: string;
  apartment?: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  isDefault: boolean;
}

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  items: Array<{
    id: string;
    name: string;
    image: string;
    price: number;
    quantity: number;
    variant?: string;
  }>;
  total: number;
  shippingAddress: Address;
  paymentMethod: string;
  trackingNumber?: string;
}

interface AuthContextType {
  user: User | null;
  orders: Order[];
  addresses: Address[];
  wishlist: string[];
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: RegisterData) => Promise<boolean>;
  logout: () => void;
  updateProfile: (userData: Partial<User>) => Promise<boolean>;
  addAddress: (address: Omit<Address, 'id'>) => Promise<boolean>;
  updateAddress: (id: string, address: Partial<Address>) => Promise<boolean>;
  deleteAddress: (id: string) => Promise<boolean>;
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const storedUser = localStorage.getItem('nutri_user');
        const storedOrders = localStorage.getItem('nutri_orders');
        const storedAddresses = localStorage.getItem('nutri_addresses');
        const storedWishlist = localStorage.getItem('nutri_wishlist');

        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
        if (storedOrders) {
          setOrders(JSON.parse(storedOrders));
        }
        if (storedAddresses) {
          setAddresses(JSON.parse(storedAddresses));
        }
        if (storedWishlist) {
          setWishlist(JSON.parse(storedWishlist));
        }
      } catch (error) {
        console.error('Error loading auth data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('nutri_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('nutri_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('nutri_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('nutri_addresses', JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem('nutri_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Simulate API call - replace with actual MongoDB integration
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data - replace with actual API response
      const mockUser: User = {
        id: '1',
        email,
        firstName: 'John',
        lastName: 'Doe',
        phone: '+91 98765 43210',
        createdAt: new Date().toISOString(),
      };

      setUser(mockUser);
      
      // Mock orders data
      const mockOrders: Order[] = [
        {
          id: '1',
          orderNumber: 'NV001234',
          date: '2024-01-15',
          status: 'delivered',
          items: [
            {
              id: '1',
              name: 'Whey Protein Isolate',
              image: '/api/placeholder/80/80',
              price: 2499,
              quantity: 1,
              variant: '1kg Chocolate'
            }
          ],
          total: 2499,
          shippingAddress: {
            id: '1',
            type: 'home',
            firstName: 'John',
            lastName: 'Doe',
            address: '123 Main Street',
            city: 'Mumbai',
            state: 'Maharashtra',
            zipCode: '400001',
            phone: '+91 98765 43210',
            isDefault: true
          },
          paymentMethod: 'Credit Card',
          trackingNumber: 'TRK123456789'
        }
      ];
      
      setOrders(mockOrders);
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Simulate API call - replace with actual MongoDB integration
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser: User = {
        id: Date.now().toString(),
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        phone: userData.phone,
        createdAt: new Date().toISOString(),
      };

      setUser(newUser);
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setOrders([]);
    setAddresses([]);
    setWishlist([]);
    localStorage.removeItem('nutri_user');
    localStorage.removeItem('nutri_orders');
    localStorage.removeItem('nutri_addresses');
    localStorage.removeItem('nutri_wishlist');
  };

  const updateProfile = async (userData: Partial<User>): Promise<boolean> => {
    if (!user) return false;
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setUser({ ...user, ...userData });
      return true;
    } catch (error) {
      console.error('Profile update error:', error);
      return false;
    }
  };

  const addAddress = async (address: Omit<Address, 'id'>): Promise<boolean> => {
    try {
      const newAddress: Address = {
        ...address,
        id: Date.now().toString(),
      };
      
      setAddresses(prev => [...prev, newAddress]);
      return true;
    } catch (error) {
      console.error('Add address error:', error);
      return false;
    }
  };

  const updateAddress = async (id: string, addressData: Partial<Address>): Promise<boolean> => {
    try {
      setAddresses(prev => 
        prev.map(addr => addr.id === id ? { ...addr, ...addressData } : addr)
      );
      return true;
    } catch (error) {
      console.error('Update address error:', error);
      return false;
    }
  };

  const deleteAddress = async (id: string): Promise<boolean> => {
    try {
      setAddresses(prev => prev.filter(addr => addr.id !== id));
      return true;
    } catch (error) {
      console.error('Delete address error:', error);
      return false;
    }
  };

  const addToWishlist = (productId: string) => {
    setWishlist(prev => [...prev.filter(id => id !== productId), productId]);
  };

  const removeFromWishlist = (productId: string) => {
    setWishlist(prev => prev.filter(id => id !== productId));
  };

  const isInWishlist = (productId: string): boolean => {
    return wishlist.includes(productId);
  };

  const value: AuthContextType = {
    user,
    orders,
    addresses,
    wishlist,
    isLoading,
    login,
    register,
    logout,
    updateProfile,
    addAddress,
    updateAddress,
    deleteAddress,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
