import { DataContext } from '@/contexts/DataContext';
import { supabase } from '@/utils/supabase';
import { Image } from 'expo-image';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import React, { useContext, useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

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

const blurhash =
    '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';

export default function ChatDetails() {

    const { id } = useLocalSearchParams();
    const { getSingleChat } = useContext(DataContext);
    const chat = getSingleChat(id as string);
    const [messages, setMessages] = useState(chat.messages ?? [])
    const navigation = useNavigation();
    const title = chat.user.id == currentUser.id ? chat.user1.name : chat.user.name

    // RealTime -> listener changes IN DB
    useEffect(() => {
        const channel = supabase
            .channel(id as string)
            .on('postgres_changes', { event: "*", schema: "public", table: "messages" },
                (payload) => {
                    console.log("CAMBIO: ", { payload })
                    setMessages((prev: any) => [...prev, payload.new])
                }
            ).subscribe((status, error) => console.log({ status, error }))

        return () => {
            supabase.removeChannel(channel);
        }

    }, [])

    useEffect(() => {
        navigation.setOptions({
            title
        })
    }, [])

    const getMessageSender = (sentBy: string) => {
        if (sentBy === currentUser.id) {
            return currentUser;
        }
        return sentBy === chat?.user?.id ? chat.user : chat?.user1;
    };

    const isCurrentUserMessage = (sentBy: string) => {
        return sentBy === currentUser.id;
    };

    return (
        <View style={styles.container}>
            <ScrollView style={styles.messagesContainer}>
                {messages.map((message: any, index: number) => {
                    const sender = getMessageSender(message.sent_by);
                    const isOwn = isCurrentUserMessage(message.sent_by);

                    return (
                        <View key={index} style={[styles.messageWrapper, isOwn ? styles.ownMessage : styles.otherMessage]}>
                            {!isOwn && (
                                <Image
                                    style={styles.avatar}
                                    source={sender?.avatar_url}
                                    placeholder={{ blurhash }}
                                    contentFit="cover"
                                    transition={1000}
                                />
                            )}
                            <View style={[styles.messageBubble, isOwn ? styles.ownBubble : styles.otherBubble]}>
                                {!isOwn && (
                                    <Text style={styles.senderName}>{sender?.name || 'Usuario'}</Text>
                                )}
                                <Text style={[styles.messageText, isOwn ? styles.ownText : styles.otherText]}>
                                    {message.text}
                                </Text>
                            </View>
                            {isOwn && (
                                <Image
                                    source={{ uri: currentUser.avatar_url }}
                                    style={styles.avatar}
                                />
                            )}
                        </View>
                    );
                })}
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    messagesContainer: {
        flex: 1,
        padding: 16,
    },
    messageWrapper: {
        flexDirection: 'row',
        marginBottom: 16,
        alignItems: 'flex-end',
    },
    ownMessage: {
        justifyContent: 'flex-end',
    },
    otherMessage: {
        justifyContent: 'flex-start',
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginHorizontal: 8,
    },
    messageBubble: {
        maxWidth: '70%',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 18,
    },
    ownBubble: {
        backgroundColor: '#007AFF',
    },
    otherBubble: {
        backgroundColor: '#E5E5EA',
    },
    messageText: {
        fontSize: 16,
        lineHeight: 20,
    },
    ownText: {
        color: '#FFFFFF',
    },
    otherText: {
        color: '#000000',
    },
    senderName: {
        fontSize: 12,
        fontWeight: '600',
        color: '#666666',
        marginBottom: 4,
    },
});