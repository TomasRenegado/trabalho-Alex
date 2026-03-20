import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Keyboard,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

const STORAGE_KEY = "@nomes_v1";

// 1. Atualizamos a tipagem para incluir o telefone
type ItemNome = {
  id: number;
  nome: string;
  telefone: string;
};

export default function Home() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState(""); // Estado para o telefone
  const [nomes, setNomes] = useState<ItemNome[]>([]);

  useEffect(() => {
    carregar();
  }, []);

  const carregar = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        setNomes(JSON.parse(data));
      }
    } catch (error) {
      Alert.alert("Erro", "Não carregou os dados.");
    }
  };

  const salvar = async () => {
    // Validação básica para ambos os campos
    if (!nome.trim() || !telefone.trim()) {
      Alert.alert("Aviso", "Preencha o nome e o telefone!");
      return;
    }

    // 2. Criamos o novo objeto com o telefone
    const novoItem: ItemNome = { 
      id: Date.now(), 
      nome, 
      telefone 
    };
    
    const novaLista = [...nomes, novoItem];

    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(novaLista));
      setNomes(novaLista); // Atualiza a lista na tela
      
      // Limpa os campos e fecha o teclado
      setNome("");
      setTelefone("");
      Keyboard.dismiss();
    } catch (error) {
      Alert.alert("Erro", "Não foi possível salvar.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Cadastro de Contatos</Text>

      <TextInput
        placeholder="Digite o nome"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TextInput
        placeholder="Digite o telefone"
        value={telefone}
        onChangeText={setTelefone}
        style={styles.input}
        keyboardType="phone-pad" // Melhora a experiência do usuário
      />

      <TouchableOpacity style={styles.button} onPress={salvar}>
        <Text style={styles.buttonText}>Salvar Contato</Text>
      </TouchableOpacity>

      <FlatList
        data={nomes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Text style={styles.itemName}>{item.nome}</Text>
            <Text style={styles.itemPhone}>{item.telefone}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: 'center' },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: 'bold' },
  itemContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#007AFF',
    elevation: 2, // Sombra no Android
    shadowColor: '#000', // Sombra no iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
  },
  itemName: { fontSize: 18, fontWeight: "bold" },
  itemPhone: { fontSize: 14, color: "#666", marginTop: 4 },
});