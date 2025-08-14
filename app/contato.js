import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";

export default function Contato() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Text style={styles.titulo}>📞 Fale Conosco</Text>
                    <Text style={styles.subtitulo}>Entre em contato conosco</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>📧 Email</Text>
                    <Text style={styles.texto}>contato@meuapp.com</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>📱 Telefone</Text>
                    <Text style={styles.texto}>(11) 99999-9999</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>📍 Endereço</Text>
                    <Text style={styles.texto}>
                        Rua da Inovação, 123{'\n'}
                        Centro - São Paulo/SP{'\n'}
                        CEP: 01000-000
                    </Text>
                </View>

                <TouchableOpacity 
                    style={styles.button}
                    onPress={() => router.back()}
                >
                    <Text style={styles.buttonText}>⬅️ Voltar</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#667eea",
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
    card: {
        backgroundColor: "rgba(255,255,255,0.95)",
        borderRadius: 15,
        padding: 20,
        marginBottom: 20,
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#667eea",
        marginBottom: 12,
    },
    texto: {
        fontSize: 16,
        color: "#333",
        lineHeight: 24,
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
    }
});
