import { Text, View, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ticker } from 'react-native-ease-ticker';

const NEWS_ITEMS = [
  '⚡️ BREAKING: React Native Ease Ticker is out! ',
  '🚀 Performance: Powered by Native APIs. ',
  '🛠 Lightweight: No JS animation loop. ',
  '📦 Compatible: Works with all package managers. ',
  '✨ Premium: Smooth and easy to use. ',
];

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />

        <View style={styles.header}>
          <Text style={styles.title}>Ease Ticker Demo</Text>
          <Text style={styles.subtitle}>Native news line for React Native</Text>
        </View>

        <View style={styles.tickerContainer}>
          <Ticker duration={12000}>
            {NEWS_ITEMS.map((item, index) => (
              <View key={index} style={styles.newsItem}>
                <Text style={styles.newsText}>{item}</Text>
                <Text style={styles.separator}> • </Text>
              </View>
            ))}
          </Ticker>
        </View>

        <View style={styles.tickerContainerReverse}>
          <Ticker duration={15000} direction="right">
            {NEWS_ITEMS.map((item, index) => (
              <View key={index} style={styles.newsItem}>
                <Text style={styles.newsText}>{item.toUpperCase()}</Text>
                <Text style={styles.separator}> • </Text>
              </View>
            ))}
          </Ticker>
        </View>

        <View style={styles.content}>
          <Text style={styles.description}>
            This ticker uses react-native-ease for smooth animations on the
            native thread. It resets and loops seamlessly.
          </Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    padding: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  tickerContainer: {
    backgroundColor: '#000',
    paddingVertical: 12,
    marginVertical: 20,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#333',
  },
  tickerContainerReverse: {
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    marginVertical: 10,
  },
  newsItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  newsText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    paddingHorizontal: 10,
  },
  separator: {
    color: '#FFF',
    fontSize: 20,
    opacity: 0.5,
  },
  content: {
    padding: 30,
    flex: 1,
    justifyContent: 'center',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#444',
    textAlign: 'center',
  },
});
