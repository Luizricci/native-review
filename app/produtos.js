import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";


export default function produtos(){
    const router = useRouter();

    return(
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Text style={styles.titulo}>🛍️ Nossos Produtos</Text>
                    <Text style={styles.subtitulo}>Descubra nossas soluções</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>📱 App Mobile</Text>
                    <Text style={styles.texto}>
                        Aplicativo nativo com interface moderna e funcionalidades avançadas 
                        para melhorar sua experiência digital.
                    </Text>
                    <Text style={styles.preco}>💰 Gratuito</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>☁️ Serviços Cloud</Text>
                    <Text style={styles.texto}>
                        Soluções em nuvem para backup, sincronização e acesso remoto 
                        aos seus dados de qualquer lugar.
                    </Text>
                    <Text style={styles.preco}>💰 R$ 29,90/mês</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>🎯 Consultoria</Text>
                    <Text style={styles.texto}>
                        Consultoria especializada em desenvolvimento mobile e 
                        estratégias digitais para seu negócio.
                    </Text>
                    <Text style={styles.preco}>💰 Sob consulta</Text>
                </View>

                <TouchableOpacity 
                    style={styles.button}
                    onPress={() => router.back()}
                >
                    <Text style={styles.buttonText}>⬅️ Voltar</Text>
                </TouchableOpacity>

                <View style={styles.decoracao}>
                    <View style={styles.circulo1} />
                    <View style={styles.circulo2} />
                    <View style={styles.circulo3} />
                </View>
            </ScrollView>
        </View>
    )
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
        textAlign: "justify",
        marginBottom: 10,
    },
    preco: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#667eea",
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
    decoracao: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: -1,
    },
    circulo1: {
        position: "absolute",
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: "rgba(255,255,255,0.1)",
        top: 50,
        right: -30,
    },
    circulo2: {
        position: "absolute",
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "rgba(255,255,255,0.08)",
        bottom: 200,
        left: -20,
    },
    circulo3: {
        position: "absolute",
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: "rgba(255,255,255,0.05)",
        bottom: 50,
        right: 20,
    }
});