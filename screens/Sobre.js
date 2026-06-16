import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function Sobre({ navigation }) {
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

      <Text style={styles.titulo}>Sobre o BookComp</Text>
   
         <Text style={styles.subtitulo}>
        Sua biblioteca digital
         </Text>

     {/* CARD 1 */}
<View style={styles.card}>

  <View style={styles.linhaColorida} />

  <View style={styles.conteudoCard}>
    <View style={styles.headerCard}>
      <MaterialCommunityIcons name="book-open-page-variant" size={26} color="#1565C0" />
      <Text style={styles.cardTitulo}>O que é o BookComp?</Text>
    </View>

    <Text style={styles.texto}>
     O BookComp facilita o cadastro, a consulta e a organização de livros.
    </Text>
  </View>
</View>

{/* CARD 2 */}
<View style={styles.card}>

  <View style={styles.linhaColorida} />

  <View style={styles.conteudoCard}>
    <View style={styles.headerCard}>
      <MaterialCommunityIcons name="target" size={26} color="#1565C0" />
      <Text style={styles.cardTitulo}>Objetivo</Text>
    </View>

    <Text style={styles.texto}>
     Tornar a gestão de bibliotecas mais organizada e acessível.
    </Text>
  </View>

</View>
{/* CARD 3 */}
<View style={styles.card}>

  <View style={styles.linhaColorida} />

  <View style={styles.conteudoCard}>
    <View style={styles.headerCard}>
      <MaterialCommunityIcons
        name="star-outline"
        size={26}
        color="#1565C0"
      />
      <Text style={styles.cardTitulo}>Diferenciais</Text>
    </View>

    <Text style={styles.texto}>
      Um sistema simples, moderno e pensado para facilitar a gestão de bibliotecas.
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
    marginTop: -15,
  },

  subtitulo: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 25,
  },

texto: {
  fontSize: 15,
  color: '#555',
  lineHeight: 22,
  textAlign: 'center',
},


card: {
  width: '100%',
  backgroundColor: '#FFFFFF',
  borderRadius: 20,
  marginBottom: 15,
  flexDirection: 'row',
  overflow: 'hidden',
  elevation: 5,
},

linhaColorida: {
  width: 6,
  backgroundColor: '#1565C0',
},

conteudoCard: {
  flex: 1,
  padding: 16,
},

headerCard: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 10,
  gap: 10,
},

cardTitulo: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#1565C0',

},

});