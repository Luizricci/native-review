import { View, Text, StyleSheet, Button } from "react-native";
import { Link } from "expo-router";

export default function produtos() {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.titulo}>🛍️ Nossos Produtos</Text>
                <Text style={styles.subtitulo}>Descubra nossas soluções</Text>
            </View>
            
            <Link href="/sobre" asChild>
                <Button title="⬅️ Voltar" />
            </Link>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#667eea",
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
    },
    buttonText: {
        color: "#667eea",
        fontSize: 18,
        fontWeight: "600",
    },
});