import { AuthContext } from "@/contexts/AuthContext";
import { useContext, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const context = useContext(AuthContext);

    // context = {
    //         user,
    //         isLoading,
    //         login,
    //         register,
    //         logout
    // }

    const handleLogin = () => {
        console.log("Login:", { email, password });
        context.login(email, password)
    };

    const handleRegister = () => {
        console.log("Registro");
    };

    const handleForgotPassword = () => {
        console.log("Olvidé mi contraseña");
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Iniciar Sesión</Text>

            <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />

            <TextInput
                style={styles.input}
                placeholder="Contraseña"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={true}
            />

            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
                <Text style={styles.loginButtonText}>Iniciar Sesión</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
                <Text style={styles.registerButtonText}>Registrarse</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.forgotPasswordButton} onPress={handleForgotPassword}>
                <Text style={styles.forgotPasswordText}>Olvidé mi contraseña</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        backgroundColor: "#f5f5f5"
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 30,
        color: "#333"
    },
    input: {
        width: "100%",
        height: 50,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 15,
        backgroundColor: "white",
        fontSize: 16
    },
    loginButton: {
        width: "100%",
        height: 50,
        backgroundColor: "#007AFF",
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15
    },
    loginButtonText: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold"
    },
    registerButton: {
        width: "100%",
        height: 50,
        backgroundColor: "transparent",
        borderWidth: 2,
        borderColor: "#007AFF",
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15
    },
    registerButtonText: {
        color: "#007AFF",
        fontSize: 18,
        fontWeight: "bold"
    },
    forgotPasswordButton: {
        marginTop: 10
    },
    forgotPasswordText: {
        color: "#666",
        fontSize: 16,
        textDecorationLine: "underline"
    }
})