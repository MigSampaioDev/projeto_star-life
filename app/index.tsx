import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useEffect, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { green } from 'react-native-reanimated/lib/typescript/Colors';

export default function HomeScreen() {
  const [tarefas, setTarefas] = useState([
    {
      id: 1,
      texto: 'Meditar por 10 min 🧘‍♂️',
      concluida: false,
    },
    {
      id: 2,
      texto: 'Ler algum livro por 25 min 📖',
      concluida: false,
    },
    {
      id: 3,
      texto: 'Pagar pelo almoço de algum morador de rua 🍖',
      concluida: false,
    },
  ]);

  const { novaTarefa } = useLocalSearchParams<{ novaTarefa?: string }>();

  useEffect(() => {
    if (novaTarefa) {
      const nova = {
        id: Date.now(),
        texto: String(novaTarefa),
        concluida: false,
      };

      setTarefas((tarefasAtuais) => [...tarefasAtuais, nova]);

      // Limpa apenas o parâmetro da rota sem recarregar a tela
      router.setParams({ novaTarefa: '' });
    }
  }, [novaTarefa]);

  function concluirTarefa(id: number) {
    setTarefas(
      tarefas.map((item) =>
        item.id === id ? { ...item, concluida: !item.concluida } : item
      )
    );
  }

  function excluirTarefa(id: number) {
    setTarefas(tarefas.filter((item) => item.id !== id));
  }

  const totalConcluidas = tarefas.filter((item) => item.concluida).length;

  return (
    <View style={styles.container}>
      <View style={styles.intro}>
        <Text style={styles.title}>Star Life</Text>

        <Text style={styles.introText}>Olá! Bem-vindo(a) ao Star Life, o aplicativo de rotina número um da galáxia! Aqui, poderá realizar atividades diárias, ajudar pessoas, e trabalhar para ser uma pessoa melhor a cada dia!{"\n"}{"\n"}

        Logo abaixo, verá suas tarefas diárias, viajante. Veja o que precisa fazer! 
        </Text>
      </View>

        <View style={styles.taskbar}>
          <TouchableOpacity
        style={styles.botaoAdicionar}
        onPress={() => router.push('/nova-tarefa')}
      >
        <Ionicons
          name="add-circle"
          size={20}
          color="#fff"
          style={{ marginRight: 6 }}
        />
        <Text style={styles.botaoAdicionarTexto}>NOVA TAREFA</Text>
      </TouchableOpacity>

          <ScrollView>
          {tarefas.length === 0 && (
            <View style={styles.vazioContainer}>
              <Ionicons name="happy-outline" size={40} color="#bdbdbd" />
              <Text style={styles.vazioTexto}>Nenhuma tarefa por aqui!</Text>
            </View>
          ) }

          {tarefas.map((item) => (
            <View key={item.id} style={styles.itemContainer}>
              <TouchableOpacity
                style={styles.itemTexto}
                onPress={() => concluirTarefa(item.id)}
              >
                <Ionicons
                  name={item.concluida ? 'checkmark-circle' : 'ellipse-outline'}
                  size={22}
                  color={item.concluida ? '#2e7d32' : '#2196f3'}
                  style={{ marginRight: 8 }}
                />
                <Text
                  style={[
                    styles.item,
                    item.concluida && styles.itemConcluido,
                  ]}
                >
                  {item.texto}
                </Text>
              </TouchableOpacity  >

              <TouchableOpacity onPress={() => excluirTarefa(item.id)}>
                <Ionicons name="trash-outline" size={20} color="#e53935" />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
        
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#001d3d',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 4,
    alignItems: 'center',
    gap: 3,
    maxWidth: 2,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: 4,
    gap: 4,
  },
  title: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 32,
    marginBottom: 12,
    color: '#fff'
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: 3,
    alignSelf: 'stretch',
    paddingHorizontal: 3,
    paddingVertical: 4,
    borderRadius: 4,
  },
  intro: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 500,         
    marginBottom: 24,
    backgroundColor: '#5c0aa8',
    padding: 35,
    borderRadius: 45,
  },
  introText: {
    textAlign: 'center',
    color: '#fff'
  },
  taskbar: {

  },
  vazioContainer: {
    alignItems: 'center',
    marginTop: 30,
  },
  item: {
    fontSize: 16,
    color: '#212121',
    flexShrink: 1,
  },
  itemConcluido: {
    textDecorationLine: 'line-through',
    color: '#9e9e9e',
  },
  vazioTexto: {
    color: '#9e9e9e',
    marginTop: 8,
  },
  itemTexto: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  botaoAdicionar: {
    backgroundColor: '#2196f3',
    borderRadius: 8,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  botaoAdicionarTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
