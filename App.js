import {Text, View, StyleSheet, TouchableOpacity, Button, TextInput} from "react-native";
import { useState } from "react";

export default function App() {
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [resultado, setResultado] = useState(null);

    function somar() {
        const res = parseFloat(num1) + parseFloat(num2);
        setResultado(res);
    }

    function subtrair() {
        const res = parseFloat(num1) - parseFloat(num2);
        setResultado(res);
    }

    function dividir() {
        if (parseFloat(num2) === 0) {
            setResultado("A divisão por zero não é possível");
        } else {
            const res = parseFloat(num1) / parseFloat(num2);
            setResultado(res);
        }
    }

    function multiplicar() {
        const res = parseFloat(num1) * parseFloat(num2);
        setResultado(res);
    }


    return (
        <View style={styles.container}>
            <Text style={styles.title}>Calculadora</Text>

            <TextInput
                style={styles.input}
                placeholder="Digite o primeiro numero"
                keyboardType="numeric"
                value={num1}
                onChangeText={setNum1}
                />

            <TextInput
                style={styles.input}
                placeholder="Digite o segundo numero"
                keyboardType="numeric"
                value={num2}
                onChangeText={setNum2}
                />

            <View style={styles.button}>
                <TouchableOpacity style={styles.botao} onPress={somar}>
                    <Text style={styles.botaoTexto}>Somar</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.botao} onPress={subtrair}>
                    <Text style={styles.botaoTexto}>Subtrair</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.button}>
                <TouchableOpacity style={styles.botao} onPress={dividir}>
                    <Text style={styles.botaoTexto}>Dividir</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.botao} onPress={multiplicar}>
                    <Text style={styles.botaoTexto}>Multiplicar</Text>
                </TouchableOpacity>
            </View>

            {resultado !== null && (
                <Text style={styles.resultado}>Resultado: {resultado}</Text>
            )}
        </View>
    );
}

// CSS
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#e6f4ea",
        padding: 16,
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        marginBottom: 24,
        color: "#2e7d32",
    },
    input: {
        width: "80%",
        height: 50,
        borderColor: "#66bb6a",
        borderWidth: 2,
        borderRadius: 10,
        marginBottom: 16,
        paddingHorizontal: 10,
        fontSize: 18,
        backgroundColor: "#ffffff",
    },
    button: {
        flexDirection: "row",
        justifyContent: "space-around",
        width: "80%",
        marginVertical: 10,
    },
    botao: {
        backgroundColor: "#43a047",
        padding: 12,
        borderRadius: 8,
        width: "45%",
        alignItems: "center",
    },
    botaoTexto: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },
    resultado: {
        fontSize: 24,
        marginTop: 20,
        color: "#1b5e20",
    },
});