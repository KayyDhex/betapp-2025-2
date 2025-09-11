import { createContext, useState } from "react";

interface AuthContextProps {
    user: any,
    isLoading: boolean,
    login: (email:string, password:string) => Promise<void>,
    register: () => void, // To fix
    logout: () => void
}

export const AuthContext = createContext({} as AuthContextProps);

export const AuthProvider = ({ children }: any) => {

    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const login = async (email:string, password:string) => {

    }

    const register = async () => {

    }

    const logout = async () => {
        setUser(null);
    }

    return <AuthContext.Provider
        value={{
            user,
            isLoading,
            login,
            register,
            logout
        }}
    >
        {children}
    </AuthContext.Provider>
}