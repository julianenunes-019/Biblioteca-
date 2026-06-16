import React from 'react';
import {View,Text,StyleSheet,TouchableOpacity,Image,ScrollView} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function Funcionalidades({ navigation }) {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >

      <View style={styles.circuloAzul} />
      <View style={styles.circuloAzulB} />

      {/* VOLTAR */}
      <TouchableOpacity
        style={styles.botaoVoltar}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textoVoltar}>←</Text>
      </TouchableOpacity>

      {/* LOGO */}
      <Image
        source={require('../assets/logo.png')}
        style={styles.logo}
      />

      <Text style={styles.titulo}>
        Funcionalidades
      </Text>

      <Text style={styles.subtitulo}>
        Recursos disponíveis para gerenciar suas leituras
      </Text>
{/* CARD 1 */}
<View style={styles.card}>
  <View style={styles.linhaColorida} />

  <View style={[styles.circuloIcone, { backgroundColor: '#4CAF50' }]}>
  <MaterialCommunityIcons
    name="book-plus"
    size={28}
    color="#FFF"
  />
</View>

  <View style={styles.infoCard}>
    <Text style={styles.cardTitulo}>
      Cadastrar Livros
    </Text>

    <Text style={styles.texto}>
      Adicione livros à biblioteca de forma rápida e organizada.
    </Text>
  </View>
</View>

{/* CARD 2 */}
<View style={styles.card}>
  <View style={styles.linhaColorida} />
<View style={[styles.circuloIcone, { backgroundColor: '#2196F3' }]}>
  <MaterialCommunityIcons
    name="book-search"
    size={28}
    color="#FFF"
  />
</View>

  <View style={styles.infoCard}>
    <Text style={styles.cardTitulo}>
      Consultar Livros
    </Text>

    <Text style={styles.texto}>
      Visualize todos os livros cadastrados no sistema.
    </Text>
  </View>
</View>

{/* CARD 3 */}
<View style={styles.card}>
  <View style={styles.linhaColorida} />

  <View style={[styles.circuloIcone, { backgroundColor: '#FF9800' }]}>
  <MaterialCommunityIcons
    name="pencil"
    size={28}
    color="#FFF"
  />
</View>

  <View style={styles.infoCard}>
    <Text style={styles.cardTitulo}>
      Editar Livros
    </Text>

    <Text style={styles.texto}>
      Atualize informações dos livros cadastrados.
    </Text>
  </View>
</View>

{/* CARD 4 */}
<View style={styles.card}>
  <View style={styles.linhaColorida} />
<View style={[styles.circuloIcone, { backgroundColor: '#F44336' }]}>
  <MaterialCommunityIcons
    name="delete-outline"
    size={28}
    color="#FFF"
  />
</View>

  <View style={styles.infoCard}>
    <Text style={styles.cardTitulo}>
      Excluir Livros
    </Text>

    <Text style={styles.texto}>
      Remova livros da biblioteca quando desejar.
    </Text>
  </View>
</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#92c3ff',
    paddingTop: 20,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },

  circuloAzul: {
    position: 'absolute',
    top: -100,
    right: -50,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#1565C0',
    opacity: 0.4,
  },

  circuloAzulB: {
    position: 'absolute',
    bottom: -100,
    left: -50,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#1565C0',
    opacity: 0.3,
  },

  botaoVoltar: {
    backgroundColor: '#FFFFFF',
    alignSelf: 'flex-start',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 12,
    marginTop: 20,
  },

  textoVoltar: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1565C0',
  },

  logo: {
    width: 140,
    height: 140,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: -20,
    marginBottom: -10,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  subtitulo: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 25,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 5,
    paddingVertical: 15,
  },

  linhaColorida: {
    width: 6,
    alignSelf: 'stretch',
    backgroundColor: '#1565C0',
  },

  circuloIcone: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: '#1565C0',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 15,
  },

  infoCard: {
    flex: 1,
    paddingRight: 15,
  },

  cardTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1565C0',
    marginBottom: 4,
  },

  texto: {
    fontSize: 14,
    color: '#444',
    lineHeight: 20,
  },
});