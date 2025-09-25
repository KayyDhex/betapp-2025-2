import { supabase } from "@/utils/supabase";
import { createContext, useEffect, useState } from "react";

interface DataContextProps {
    chats: any,
    getUsers: () => Promise<any[]>,
    getChats: () => Promise<any[]>,
    getSingleChat: (id: string) => any
}

export const DataContext = createContext({} as DataContextProps);
// MessageContext
// ChatContext
// LoquequieranContext
// BETSCONTEXT


export const DataProvider = ({ children }: any) => {

    // Variables
    const [chats, setChats] = useState([] as any[]);


    // Funciones

    // LifeCycle components
    useEffect(() => {
        getUsers();
    }, [])

    const getUsers = async () => {
        try {
            const { data, error } = await supabase.from("profiles").select("*");

            if (!error) {

                return data
            }

        } catch (error) {
            console.log(error)
        }

        return []
    }

    const getChats = async () => {
        try {
            const { data, error } = await supabase
                .from("chats")
                .select("*, user:user_id(*), user1:user_id2(*),messages(*)");

            if (!error) {
                setChats(data);
                return data
            }
        } catch (error) {
            console.log(error)
        }
        return []
    }

    const getSingleChat = (id: string) => {
        const chat = chats.find(value => value.id == id)
        return chat
    }


    return <DataContext.Provider
        value={{
            chats,
            getUsers,
            getChats,
            getSingleChat
        }}
    >
        {children}
    </DataContext.Provider>

}