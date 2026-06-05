import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useHomeHook } from './hook';

export default function HomeScreen() {
  const { count, handleIncrement, handleDecrement, user } = useHomeHook();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Page</Text>
      <Text style={styles.counterText}>Contador: {count}</Text>

      {user && (
        <Text style={styles.userText}>Bem-vindo, {user.name}!</Text>
      )}

      <View style={styles.buttonContainer}>
        <Pressable style={styles.button} onPress={handleIncrement}>
          <Text style={styles.buttonText}>Incrementar</Text>
        </Pressable>

        <Pressable style={styles.button} onPress={handleDecrement}>
          <Text style={styles.buttonText}>Decrementar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  counterText: {
    fontSize: 20,
    marginBottom: 16,
    color: '#666',
  },
  userText: {
    fontSize: 16,
    marginBottom: 24,
    color: '#667eea',
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: '#667eea',
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
