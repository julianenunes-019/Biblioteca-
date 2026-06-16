import React from 'react';
import { View, Text,StyleSheet,TouchableOpacity,StatusBar,Image} from 'react-native';

export default function Home({ navigation }) {
  return (
    
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Decorações */}
      <View style={styles.circuloAzul} />
      <View style={styles.circuloAzulB} />

<Image
  source={require('../assets/logo.png')}
  style={styles.logo}
/>

      {/* Título */}
      <Text style={styles.titulo}>BookComp</Text>

      <Text style={styles.subtitulo}>
        Biblioteca Inteligente
      </Text>

      {/* MENU */}
      <View style={styles.menu}>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => navigation.navigate('Sobre')}
        >
          <Text style={styles.textoBotao}> Sobre</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => navigation.navigate('Funcionalidades')}
        >
          <Text style={styles.textoBotao}>
            Funcionalidades
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => navigation.navigate('Desenvolvedores')}
        >
          <Text style={styles.textoBotao}>
            Desenvolvedores
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoAzul}
          onPress={() => navigation.navigate('Contatos')}
        >
          <Text style={styles.textoBotao}>
             Contatos
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
  flex: 1,
  backgroundColor: '#92c3ff',
  alignItems: 'center',
  justifyContent: 'center',
  paddingHorizontal: 25,
},

 logo: {
  width: 180,
  height: 180,
  resizeMode: 'contain',
  marginBottom: -25,
},

  circuloAzul: {
    position: 'absolute',
    top: -80,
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
    left: -60,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#1565C0',
    opacity: 0.4,
  },

titulo: {
  fontSize: 40,
  fontWeight: 'bold',
  color: '#FFFFFF',
  marginTop: -10,
},

  subtitulo: {
    fontSize: 18,
    color: '#ffffff',
     
  },

menu: {
  width: '100%',
  marginTop: 30,
},
  botao: {
  
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 18,
    marginBottom: 15,
    alignItems: 'center',
  },

  botaoAzul: {
    backgroundColor: '#5584ca',
    padding: 18,
    borderRadius: 18,
    marginBottom: 15,
    alignItems: 'center',
  },

  textoBotao: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#081C3A',
  },
});