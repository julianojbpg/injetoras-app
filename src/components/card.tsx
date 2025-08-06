import { Modal, Pressable, StyleSheet, Text, View, ScrollView } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useState } from "react";

// Definindo a interface Propriedade, que deve estar em ../../types
// Confirme se ela corresponde a isso ou ajuste conforme seu projeto
interface Propriedade {
  nome: string;
  numero: number;
  descricao?: string;
  associados: { nome: string; numero: number; descricao?: string }[];
  icon: string; // nome do ícone, ex: "box"
}

export default function Card(propriedade: Propriedade) {
  const { nome, numero, descricao, associados, icon } = propriedade;
  const [modalVisivel, setModalVisivel] = useState(false);

  return (
    <View style={css.container}>
      <View style={css.infoArea}>
        <Text style={css.texto}>Nome: {nome}</Text>
        <Text style={css.texto}>Número: {numero}</Text>
        {!!descricao && <Text style={css.texto}>Descrição: {descricao}</Text>}
      </View>

      <Pressable style={css.pressable} onPress={() => setModalVisivel(true)}>
        <Text style={css.pressableText}>Ver associados</Text>
        <Feather size={18} name={'box'} color="#fff" />
      </Pressable>

      {/* Modal */}
      <Modal visible={modalVisivel} transparent animationType="fade">
        <View style={css.modalContainer}>
          <View style={css.modalContent}>
            <Text style={css.modalTitle}>Associados</Text>

            {associados.length === 0 ? (
              <Text style={css.semDados}>Nenhum associado encontrado.</Text>
            ) : (
              <ScrollView style={css.scrollArea}>
                {associados.map((item, index) => (
                  <View key={index} style={css.cardMini}>
                    <Text style={css.cardMiniText}>🔹 Nome: {item.nome}</Text>
                    <Text style={css.cardMiniText}>🔸 Número: {item.numero}</Text>
                    {!!item.descricao && (
                      <Text style={css.cardMiniText}>📄 {item.descricao}</Text>
                    )}
                  </View>
                ))}
              </ScrollView>
            )}

            <Pressable
              style={css.modalButton}
              onPress={() => setModalVisivel(false)}
            >
              <Text style={{ color: "#fff", fontWeight: "bold" }}>Fechar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const css = StyleSheet.create({
  container: {
    backgroundColor: "#F5F7FA",
    marginVertical: 8,
    marginHorizontal: 12,
    borderRadius: 16,
    padding: 16,
    elevation: 4,
  },
  infoArea: {
    gap: 4,
    marginBottom: 12,
  },
  texto: {
    fontSize: 16,
    color: "#333",
    fontFamily: "Montserrat",
  },
  pressable: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#1E88E5",
    paddingVertical: 10,
    borderRadius: 10,
    alignSelf: "flex-start",
    paddingHorizontal: 16,
  },
  pressableText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    width: "85%",
    maxHeight: "80%",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
    color: "#1E88E5",
  },
  scrollArea: {
    width: "100%",
    marginBottom: 15,
  },
  cardMini: {
    backgroundColor: "#E3F2FD",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  cardMiniText: {
    fontSize: 14,
    color: "#212121",
  },
  semDados: {
    color: "#777",
    fontSize: 15,
    marginVertical: 10,
  },
  modalButton: {
    backgroundColor: "#1E88E5",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
});
