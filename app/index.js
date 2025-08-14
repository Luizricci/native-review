import {View, Text, StyleSheet, TouchableOpacity} from "react-native"
import {useRouter} from "expo-router"

export default function Home() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.titulo}>Bem-vindo ao App!</Text>
                <Text style={styles.subtitulo}>Explore as funcionalidades</Text>
                
                <TouchableOpacity 
                    style={styles.button}
                    onPress={() => router.push("/sobre")}
                >
                    <Text style={styles.buttonText}>📖 Sobre Nós</Text>
                </TouchableOpacity>
                
                <View style={styles.decoracao}>
                    <View style={styles.circulo1} />
                    <View style={styles.circulo2} />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        backgroundColor: "#667eea",
    },
    content: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
    },
    titulo: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#fff",
        textAlign: "center",
        marginBottom: 10,
        textShadowColor: "rgba(0,0,0,0.3)",
        textShadowOffset: {width: 2, height: 2},
        textShadowRadius: 4,
    },
    subtitulo: {
        fontSize: 18,
        color: "#e8e8e8",
        textAlign: "center",
        marginBottom: 40,
        opacity: 0.9,
    },
    button: {
        backgroundColor: "#fff",
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 25,
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        minWidth: 200,
        alignItems: "center",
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
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: "rgba(255,255,255,0.1)",
        top: -50,
        right: -50,
    },
    circulo2: {
        position: "absolute",
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: "rgba(255,255,255,0.05)",
        bottom: -30,
        left: -30,
    }
})