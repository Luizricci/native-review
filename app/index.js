import {View, Text, StyleSheet, Button} from "react-native"
import {Link} from "expo-router"

export default function Home() {
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.titulo}>Bem-vindo ao App!</Text>
                <Text style={styles.subtitulo}>Explore as funcionalidades</Text>
                
                <Link href="/sobre" asChild>
                    <Button title="📖 Sobre" />
                </Link>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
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
})