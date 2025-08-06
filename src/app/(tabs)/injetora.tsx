import Card from "@/components/card";
import { Link } from "expo-router";
import React, { useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";


interface Molde {
  id: string;
  nome: string;
  numero: number;
  descricao: string;
}

interface Injetora {
  id: string;
  nome: string;
  numero: number;
  descricao: string;
  associados: Molde[];
  icon: string;
}

export default function TelaInjetoras() {

  // Moldes fake para associar
  const moldesFake: Molde[] = [
    { id: "1", nome: "Molde Alfa", numero: 101, descricao: "Molde para peças pequenas" },
    { id: "2", nome: "Beta Molde", numero: 55, descricao: "Molde de alta resistência" },
    { id: "3", nome: "Gamma Molde", numero: 12, descricao: "Molde para peças grandes" },
    { id: "4", nome: "Delta Molde", numero: 88, descricao: "Molde com alta precisão" },
  ];

  // Injetoras fake com moldes associados
  const injetorasFake: Injetora[] = [
    {
      id: "1",
      nome: "Injetora Alfa",
      numero: 25,
      descricao: "Injetora rápida",
      associados: [moldesFake[0], moldesFake[1]],
      icon: "box",
    },
    {
      id: "2",
      nome: "Beta Injetora",
      numero: 12,
      descricao: "Para plásticos",
      associados: [moldesFake[2]],
      icon: "box",
    },
    {
      id: "3",
      nome: "Gamma Equipamentos",
      numero: 7,
      descricao: "Alta precisão",
      associados: [],
      icon: "box",
    },
    {
      id: "4",
      nome: "Delta Máquina",
      numero: 25,
      descricao: "Nova geração",
      associados: [moldesFake[3]],
      icon: "box",
    },
  ];

  const [busca, setBusca] = useState("");
  const [listaFiltrada, setListaFiltrada] = useState(injetorasFake);

  function filtrarLista(text: string) {
    setBusca(text);

    if (text.trim() === "") {
      setListaFiltrada(injetorasFake);
      return;
    }

    const textoMinusculo = text.toLowerCase();

    const filtradas = injetorasFake.filter((item) => {
      const nomeMatch = item.nome.toLowerCase().includes(textoMinusculo);
      const numeroMatch = item.numero.toString().includes(text);
      return nomeMatch || numeroMatch;
    });

    setListaFiltrada(filtradas);
  }

  return (
    <View style={css.container}>
      <View style={css.buscaContainer}>
        <TextInput
          style={css.buscaInput}
          placeholder="Buscar por nome ou número"
          placeholderTextColor="#999"
          value={busca}
          onChangeText={filtrarLista}
        />
      </View>

      <View style={css.listaContainer}>
        {listaFiltrada.length === 0 ? (
          <Text style={{ textAlign: "center", marginTop: 20, color: "#666" }}>
            Nenhuma injetora encontrada
          </Text>
        ) : (
          <FlatList
            data={listaFiltrada}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Card
                key={item.id}
                nome={item.nome}
                numero={item.numero}
                descricao={item.descricao}
                associados={item.associados}
                icon={'box'}
              />
            )}
          />
        )}
      </View>

      <Link href={"/stacks/cadastro"} style={css.pressable} >
        <Text style={css.text}>Cadastrar Injetora</Text>
      </Link>
    </View>
  );
}

const css = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    backgroundColor: "#f5f5f5",
  },
  buscaContainer: {
    padding: 15,
    width: "100%",
  },
  buscaInput: {
    backgroundColor: "white",
    paddingLeft: 15,
    paddingVertical: 12,
    borderRadius: 25,
    elevation: 3,
    fontSize: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  listaContainer: {
    flex: 1,
    paddingHorizontal: 10,
    paddingTop: 10,
  },
  pressable: {
    width: 200,
    height: 50,
    backgroundColor: "#1E88E5",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 15,
    alignSelf: "center",
    elevation: 4,
    shadowColor: "#1E88E5",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
  },
  text: {
    fontSize: 18,
    color: "white",
    fontWeight: "600",
  },
});
