import { View, Text, StyleSheet, ScrollView, Button } from "react-native";
import { Link } from "expo-router";


export default function Sobre() {
    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Text style={styles.titulo}>📱 Sobre Nós</Text>
                    <Text style={styles.subtitulo}>Conheça nossa história</Text>
                </View>
                
                <Link href="/" asChild>
                    <Button title="🏠 Voltar para Home" style={styles.button} />
                </Link>
                
                <Link href="/contato" asChild>
                    <Button title="📞 Fale Conosco" style={styles.button} />
                </Link>
                
                <Link href="/produtos" asChild>
                    <Button title="🛍️ Nossos Produtos" style={styles.button} />
                </Link>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#764ba2",
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingVertical: 40,
    },
    header: {
        alignItems: "center",
        marginBottom: 30,
    },
    titulo: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#fff",
        textAlign: "center",
        marginBottom: 10,
        textShadowColor: "rgba(0,0,0,0.3)",
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 4,
    },
    subtitulo: {
        fontSize: 18,
        color: "#e8e8e8",
        textAlign: "center",
        opacity: 0.9,
    },
    button: {
        backgroundColor: "#fff",
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 25,
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        alignItems: "center",
        marginTop: 20,
        marginBottom: 40,
    },
    buttonText: {
        color: "#764ba2",
        fontSize: 18,
        fontWeight: "600",
    },
});