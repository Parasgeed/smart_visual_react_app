import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Image, Switch } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.containerGreen}>
      <Text style={styles.logo}>Smart Aid</Text>
      <Text style={styles.subtitle}>Welcome! Let's get started with experience.</Text>
      <TouchableOpacity style={styles.buttonWhite} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.buttonTextGreen}>Get Started</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Home</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>📷 Capture Text</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>🔊 Read Aloud</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Settings')}>
        <Text style={styles.buttonText}>⚙️ Settings</Text>
      </TouchableOpacity>

      <Text style={styles.mic}>🎤</Text>
    </SafeAreaView>
  );
}

function SettingsScreen() {
  const [smartGlasses, setSmartGlasses] = React.useState(true);
  const [gestureScan, setGestureScan] = React.useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <View style={styles.settingRow}>
        <Text>🗣️ OCR language</Text>
      </View>

      <View style={styles.settingRow}>
        <Text>🔤 TTS language</Text>
      </View>

      <View style={styles.settingRow}>
        <Text>🕶️ Smart glasses</Text>
        <Switch value={smartGlasses} onValueChange={setSmartGlasses} />
      </View>

      <View style={styles.settingRow}>
        <Text>🙌 Scanning with gestures</Text>
        <Switch value={gestureScan} onValueChange={setGestureScan} />
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'light blue',
    justifyContent: 'center',
    alignItems: 'center'
  },
  containerGreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'light blue'
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'light blue'
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    marginVertical: 10,
    textAlign: 'center'
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 30
  },
  button: {
    backgroundColor: '#4FD1C5',
    padding: 15,
    marginVertical: 10,
    width: '80%',
    borderRadius: 10,
    alignItems: 'center'
  },
  buttonWhite: {
    backgroundColor: '#fff',
    padding: 15,
    marginTop: 20,
    borderRadius: 10,
    width: '60%',
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    fontSize: 16
  },
  buttonTextGreen: {
    color: '#4FD1C5',
    fontWeight: 'bold'
  },
  mic: {
    fontSize: 40,
    marginTop: 30
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc'
  }
});