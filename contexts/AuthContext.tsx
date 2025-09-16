import { supabase } from "@/utils/supabase";
import { createContext, useState } from "react";

/**
 * AuthContext interface defining the authentication and user management methods
 */
interface AuthContextProps {
    /** Current authenticated user object or null if not logged in */
    user: any | null,
    /** Authenticate user with email and password */
    login: (email: string, password: string) => Promise<boolean>,
    /** Register new user with profile data and password */
    register: (user: any, password: string) => Promise<boolean>,
    /** Update user profile information */
    updateProfile: (profileData: Partial<any>) => Promise<boolean>,
    /** Set user state manually */
    setUser: (user: any | null) => void
}

/**
 * Authentication Context for managing user state and auth operations
 * Provides login, registration, and profile update functionality
 */
export const AuthContext = createContext({} as AuthContextProps);

/**
 * AuthProvider component that wraps the app with authentication context
 * @param children - React children components
 */
export const AuthProvider = ({ children }: any) => {

    /** Current user state - contains user profile data when authenticated */
    const [user, setUser] = useState(null as any);

    /**
     * Authenticate user with email and password
     * Fetches complete user profile from database after successful auth
     * @param email - any's email address
     * @param password - any's password
     * @returns Promise<boolean> - True if login successful, false otherwise
     */
    const login = async (email: string, password: string) => {
        try {
            // Authenticate with Supabase Auth
            const { data, error } = await supabase.auth.signInWithPassword({ email, password });

            if (error) {
                console.error('Login error:', error.message);
                return false;
            }

            if (data.user) {
                // Fetch complete user profile from profiles table
                const { data: profileData, error: profileError } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', data.user.id)
                    .single();

                if (profileError) {
                    console.error('Profile fetch error:', profileError.message);
                    // Fallback: use basic auth data if profile fetch fails
                    setUser({
                        id: data.user.id,
                        email: data.user.email!,
                        name: data.user.user_metadata.name || data.user.email!.split('@')[0]
                    });
                } else {
                    // Set complete profile data
                    setUser(profileData);
                }

                return true;
            }

            return false;
        } catch (error) {
            console.error('Login error:', error);
            return false;
        }
    }

    const register = async (user: any, password: string) => {
        try {
            const { data, error } = await supabase.auth.signUp({
                email: user.email,
                password,
                options: {
                    data: {
                        name: user.name
                    }
                }
            });

            if (error) {
                console.error('Registration error:', error.message);
                throw new Error(error.message);
            }

            if (data.user) {
                const { error: profileError } = await supabase
                    .from('profiles')
                    .insert({
                        id: data.user.id,
                        email: user.email,
                        name: user.name,
                        username: user.email.split('@')[0]
                    });

                if (profileError) {
                    console.error('Profile creation error:', profileError.message);
                    throw new Error(`Error creando perfil: ${profileError.message}`);
                }

                setUser({
                    id: data.user.id,
                    email: data.user.email!,
                    name: user.name
                });
                return true;
            }

            return false;
        } catch (error) {
            console.error('Registration error:', error);
            return false;
        }
    }

    const updateProfile = async (profileData: Partial<any>) => {
        if (!user?.id) {
            console.error('No user ID available');
            return false;
        }

        try {
            const { error } = await supabase
                .from('profiles')
                .update({
                    ...profileData,
                    updated_at: new Date().toISOString()
                })
                .eq('id', user.id);

            if (error) {
                console.error('Update profile error:', error.message);
                throw new Error(error.message);
            }

            setUser({
                ...user,
                ...profileData
            });

            return true;
        } catch (error) {
            console.error('Update profile error:', error);
            return false;
        }
    };

    return <AuthContext.Provider
        value={{
            user,
            login,
            register,
            updateProfile,
            setUser,
        }}
    >
        {children}
    </AuthContext.Provider>

}