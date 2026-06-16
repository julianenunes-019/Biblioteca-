import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image} from 'react-native';

export default function Desenvolvedores({ navigation }) {
  return (
    
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >

      <View style={styles.circuloAzul} />
      <View style={styles.circuloAzulB} />

      <TouchableOpacity
        style={styles.botaoVoltar}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textoVoltar}>←</Text>
      </TouchableOpacity>

      
            <Image
              source={require('../assets/logo.png')}
              style={styles.logo}
            />
      

      <Text style={styles.titulo}>
        Desenvolvedores
      </Text>

      <Text style={styles.subtitulo}>
        Equipe responsável pelo BookComp
      </Text>

      {/* JULIANE */}
      <View style={styles.card}>

        <Image
          source={require('../assets/juliane.jpeg')}
          style={styles.foto}
        />

        <Text style={styles.nome}>
          Juliane Nunes
        </Text>
<View style={styles.linha} />

        <Text style={styles.info}>
           Desenvolvimento de Sistemas
        </Text>

        <Text style={styles.info}>
           3º Módulo
        </Text>


      </View>

      {/* EMILLY */}
      <View style={styles.card}>

        <Image
          source={require('../assets/emilly.jpeg')}
          style={styles.foto}
        />

        <Text style={styles.nome}>
          Emilly Figueiredo
        </Text>
 <View style={styles.linha} />

        <Text style={styles.info}>
           Desenvolvimento de Sistemas
        </Text>

        <Text style={styles.info}>
           3º Módulo
        </Text>


      </View>


    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#92c3ff',
    paddingTop: 40,
    paddingHorizontal: 20,
    paddingBottom: 40,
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

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    elevation: 8,
  },

  foto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#1565C0',
    marginBottom: 5,
  },

  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1565C0',
    marginBottom: 8,
    
  },

  funcao: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
  },

  info: {
    fontSize: 15,
    color: '#444',
    marginBottom: 5,
  },

  tituloProjeto: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  textoProjeto: {
    color: '#FFF',
    fontSize: 16,
    lineHeight: 25,
  },

  linha: {
  width: 100,
  height: 1,
  backgroundColor: '#1565C0',
  marginVertical: 10,
  borderRadius: 10,
},
});