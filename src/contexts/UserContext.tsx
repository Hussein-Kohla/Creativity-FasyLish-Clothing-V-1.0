import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

interface UserContextType {
    isVIP: boolean;
    setIsVIP: (status: boolean) => void;
    wishlist: string[];
    addToWishlist: (id: string) => void;
    removeFromWishlist: (id: string) => void;
    toggleWishlist: (id: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();

    // Per-user localStorage keys
    const vipKey = user ? `isVIP_${user.id}` : null;
    const wishlistKey = user ? `wishlist_${user.id}` : null;

    const [isVIPState, setIsVIPState] = useState(false);
    const [wishlistState, setWishlistState] = useState<string[]>([]);

    // Reload from localStorage whenever the logged-in user changes
    useEffect(() => {
        if (!user || !vipKey || !wishlistKey) {
            // Not logged in — clear everything
            setIsVIPState(false);
            setWishlistState([]);
            return;
        }
        // Load this user's data
        const savedVIP = localStorage.getItem(vipKey);
        setIsVIPState(savedVIP === 'true');

        const savedWishlist = localStorage.getItem(wishlistKey);
        setWishlistState(savedWishlist ? JSON.parse(savedWishlist) : []);
    }, [user?.id]); // re-run only when the user id changes

    // Expose computed values (always false/empty when not logged in)
    const isVIP = user ? isVIPState : false;
    const wishlist = user ? wishlistState : [];

    const setIsVIP = (status: boolean) => {
        if (!user || !vipKey) return;
        setIsVIPState(status);
        localStorage.setItem(vipKey, String(status));
    };

    const addToWishlist = (id: string) => {
        if (!user || !wishlistKey) return;
        setWishlistState(prev => {
            const updated = [...prev, id];
            localStorage.setItem(wishlistKey, JSON.stringify(updated));
            return updated;
        });
    };

    const removeFromWishlist = (id: string) => {
        if (!user || !wishlistKey) return;
        setWishlistState(prev => {
            const updated = prev.filter(item => item !== id);
            localStorage.setItem(wishlistKey, JSON.stringify(updated));
            return updated;
        });
    };

    const toggleWishlist = (id: string) => {
        if (!user || !wishlistKey) return;
        setWishlistState(prev => {
            const updated = prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id];
            localStorage.setItem(wishlistKey, JSON.stringify(updated));
            return updated;
        });
    };

    return (
        <UserContext.Provider value={{ isVIP, setIsVIP, wishlist, addToWishlist, removeFromWishlist, toggleWishlist }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
}
