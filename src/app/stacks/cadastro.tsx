import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useState } from "react";

export default function CadastroInjetora() {

  // Estados para os inputs
  const [nome, setNome] = useState("");
  const [numero, setNumero] = useState("");
  const [descricao, setDescricao] = useState("");

  // Função para validar e cadastrar
  function validarECadastrar() {
    if (!nome.trim() || !numero.trim() || !descricao.trim()) {
      Alert.alert("Atenção", "Por favor, preencha todos os campos.");
      return;
    }
    // Aqui você pode colocar a lógica de cadastro real depois

    Alert.alert("Sucesso", "Cadastrado com sucesso!");
    // Limpar campos (opcional)
    setNome("");
    setNumero("");
    setDescricao("");
  }

  return (
    <View style={css.container}>
      <View style={css.formContainer}>
        <View style={css.formGroup}>
          <Text style={css.label}>Nome</Text>
          <TextInput
            style={css.input}
            placeholder="Digite o nome"
            placeholderTextColor="#999"
            value={nome}
            onChangeText={setNome}
          />
        </View>

        <View style={css.formGroup}>
          <Text style={css.label}>Número</Text>
          <TextInput
            style={css.input}
            placeholder="Digite o número"
            placeholderTextColor="#999"
            keyboardType="numeric"
            value={numero}
            onChangeText={setNumero}
          />
        </View>

        <View style={css.formGroup}>
          <Text style={css.label}>Descrição</Text>
          <TextInput
            style={[css.input, css.textArea]}
            placeholder="Digite uma descrição"
            placeholderTextColor="#999"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            value={descricao}
            onChangeText={setDescricao}
          />
        </View>
      </View>

      <View style={css.footer}>
        <Pressable
          style={[css.button, css.buttonSecondary]}
          
        >
          <Text style={[css.buttonText, css.buttonTextSecondary]}>Voltar</Text>
        </Pressable>

        <Pressable style={css.button} onPress={validarECadastrar}>
          <Text style={css.buttonText}>Cadastrar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const css = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "#f9f9f9",
  },
  formContainer: {
    flex: 1,
    justifyContent: "center",
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: "#444",
    marginBottom: 6,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 8,
    fontSize: 16,
    color: "#333",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  textArea: {
    height: 100,
  },
  footer: {
    paddingVertical: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingHorizontal: 20,
  },
  button: {
    flex: 1,
    height: 45,
    backgroundColor: "#1E88E5",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    marginHorizontal: 5,
  },
  buttonSecondary: {
    backgroundColor: "#888",
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
  buttonTextSecondary: {
    color: "#ddd",
  },
});
