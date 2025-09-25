import { DataContext } from '@/contexts/DataContext';
import AntDesign from '@expo/vector-icons/AntDesign';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useContext, useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// Users List -> profiles

const fakeUsers = [
    { name: "hans correa", url_image: "https://cdn.dribbble.com/userupload/16957239/file/original-c811aa1b57e5b6aa443f6c0ebc36f470.jpg?resize=400x0" },
    { name: "hans correa1", url_image: "https://cdn.dribbble.com/userupload/16957239/file/original-c811aa1b57e5b6aa443f6c0ebc36f470.jpg?resize=400x0" },
    { name: "hans correa2", url_image: "https://cdn.dribbble.com/userupload/16957239/file/original-c811aa1b57e5b6aa443f6c0ebc36f470.jpg?resize=400x0" },
    { name: "hans correa3", url_image: "https://cdn.dribbble.com/userupload/16957239/file/original-c811aa1b57e5b6aa443f6c0ebc36f470.jpg?resize=400x0" }
];

const fakeChats = [
    { chatId: "" }
]

const currentUser = {
    "id": "226af760-96f1-4987-89eb-4bd13e235efe",
    "bio": "HOLA!",
    "name": "Hans",
    "role": "CLIENT",
    "email": "hans@test.com",
    "phone": null,
    "gender": null,
    "points": 0,
    "website": null,
    "location": null,
    "username": "hanscoca",
    "avatar_url": "https://cdn.dribbble.com/userupload/16957239/file/original-c811aa1b57e5b6aa443f6c0ebc36f470.jpg?resize=400x0",
    "birth_date": null,
    "created_at": "2025-09-25T20:43:12.469018+00:00",
    "updated_at": "2025-09-25T20:43:12.469018+00:00",
    "is_verified": false,
    "last_active": null
}

interface PayloadChat {
    chatId?: string,
    userId?: string,
}

const blurhash =
    '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';

export default function Chat() {

    const [users, setUsers] = useState([] as any[]);
    const [chats, setChats] = useState([] as any[]);
    const { getUsers, getChats } = useContext(DataContext)
    const router = useRouter();


    useEffect(() => {
        initProfiles()
        initChats()
    }, [])

    const initProfiles = async () => {
        try {
            const response = await getUsers();
            setUsers(response.filter(value => value.id != currentUser.id));
        } catch (error) {
            console.log(error)
        }
    }

    const initChats = async () => {
        try {
            const response = await getChats();
            setChats(response);
        } catch (error) {
            console.log(error)
        }
    }

    const handleGoToChat = (payload: PayloadChat) => {
        // check if chatIdEXist -> Create chat

        console.log({
            payload
        })

        if (payload.chatId) {
            router.navigate({
                pathname: "/main/chats/chat/[id]",
                params: { id: payload.chatId }
            })
        } else {
            // Create chat
        }

    }

    const Button = ({ value }: any) => (<TouchableOpacity
        style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
        }}
        onPress={() => handleGoToChat(value.messages ? { chatId: value.id } : { userId: value.id })}
    >
        <View
            style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 10
            }}
        >
            <Image
                style={{
                    width: 50,
                    height: 50,
                    borderRadius: 50
                }}
                source={value.avatar_url}
                placeholder={{ blurhash }}
                contentFit="cover"
                transition={1000}
            />
            <View
                style={{
                    gap: 10
                }}
            >
                <Text
                    style={{
                        fontWeight: "semibold",
                        fontSize: 16
                    }}
                >{value.name}</Text>
                {
                    value.messages && value.messages.length > 0 ?
                        <Text
                            style={{
                                fontWeight: "semibold",
                                fontSize: 16
                            }}
                        >{value?.messages[0].text}</Text>
                        : null
                }
            </View>
        </View>
        <AntDesign name="right" size={24} color="black" />
    </TouchableOpacity>)

    return (
        <View
            style={{
                gap: 20,
                padding: 20
            }}
        >
            <Text
                style={styles.title}
            >Users</Text>
            {
                users?.map((value, index) => <Button key={index} value={value} />)
            }
            <Text
                style={styles.title}
            >Chats</Text>
            {
                chats?.map((value, index) => <Button key={index} value={value} />)
            }
        </View>
    )
}

const styles = StyleSheet.create({
    title: {
        fontWeight: "bold",
        fontSize: 24
    }
})