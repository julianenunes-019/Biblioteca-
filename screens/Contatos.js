import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image,} from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function Contatos({ navigation }) {

const abrirWhatsApp = async () => {
  await WebBrowser.openBrowserAsync(
    'https://wa.me/5575999999999'
  );
};

const abrirEmail = async () => {
  await WebBrowser.openBrowserAsync(
    'mailto:bookcomp@gmail.com'
  );
};

const abrirInstagram = async () => {
  await WebBrowser.openBrowserAsync(
    'https://instagram.com/bookcomp2026'
  );
};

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
        Contatos
      </Text>

      <Text style={styles.subtitulo}>
        Entre em contato com o BookComp
      </Text>

      {/* WHATSAPP */}
      <TouchableOpacity
        style={styles.card}
        onPress={abrirWhatsApp}
      >
        <View style={styles.iconeContainer}>
         <MaterialCommunityIcons
  name="whatsapp"
  size={30}
  color="#25D366"
/>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.cardTitulo}>
            WhatsApp
          </Text>

          <Text style={styles.cardTexto}>
            (75) 99999-9999
          </Text>
        </View>
      </TouchableOpacity>

      {/* EMAIL */}
      <TouchableOpacity
        style={styles.card}
        onPress={abrirEmail}
      >
        <View style={styles.iconeContainer}>
        <MaterialCommunityIcons
  name="email-outline"
  size={30}
  color="#EA4335"
/>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.cardTitulo}>
            E-mail
          </Text>

          <Text style={styles.cardTexto}>
            bookcomp@gmail.com
          </Text>
        </View>
      </TouchableOpacity>

      {/* INSTAGRAM */}
      <TouchableOpacity
        style={styles.card}
        onPress={abrirInstagram}
      >
        <View style={styles.iconeContainer}>
        <MaterialCommunityIcons
  name="instagram"
  size={30}
  color="#E1306C"
/>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.cardTitulo}>
            Instagram
          </Text>

          <Text style={styles.cardTexto}>
            @bookcomp2026
          </Text>
        </View>
      </TouchableOpacity>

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
    elevation: 3,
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
    borderRadius: 22,
    padding: 18,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 6,
  },

  iconeContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F3F8FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  infoContainer: {
    flex: 1,
  },

  cardTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1565C0',
    marginBottom: 4,
  },

 cardTexto: {
  fontSize: 15,
  fontWeight: '600',
  textDecorationLine: 'underline',
  color: '#3b3a3a',
  },

});