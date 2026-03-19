import { Text, View, StyleSheet, StatusBar, ScrollView } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ticker } from 'react-native-ease-ticker';

const CRYPTO_DATA = [
  { symbol: 'BTC', price: '$64,231.50', change: '+2.4%' },
  { symbol: 'ETH', price: '$3,452.12', change: '-1.2%' },
  { symbol: 'SOL', price: '$145.67', change: '+5.7%' },
  { symbol: 'DOT', price: '$7.82', change: '+0.4%' },
  { symbol: 'TIA', price: '$12.05', change: '-3.1%' },
];

const NEWS = [
  '⚡️ APPLE ANNOUNCES NEW M4 CHIP PERFORMANCE METRICS ',
  '🚀 SPACEX SUCCESSFULLY LANDS STARSHIP ON MARS SURFACE ',
  '🌍 GLOBAL ECONOMY SHOWS SIGNS OF STABILIZATION IN Q2 ',
];

const FASHION_WORDS = [
  'COLLECTION 2026',
  'LIMITLESS DESIGN',
  'BEYOND EXPECTATIONS',
  'CRAFTED WITH PRECISION',
];

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />

        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={styles.title}>Ease Ticker</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>v0.1.0-NATIVE</Text>
            </View>
          </View>

          {/* 1. Crypto Ticker - Modern Dark */}
          <Section title="Live Markets" />
          <View style={styles.darkTicker}>
            <Ticker duration={8000}>
              {CRYPTO_DATA.map((item, i) => (
                <View key={i} style={styles.cryptoItem}>
                  <Text style={styles.symbol}>{item.symbol}</Text>
                  <Text style={styles.price}>{item.price}</Text>
                  <Text
                    style={[
                      styles.change,
                      {
                        color: item.change.startsWith('+')
                          ? '#4CD964'
                          : '#FF3B30',
                      },
                    ]}
                  >
                    {item.change}
                  </Text>
                </View>
              ))}
            </Ticker>
          </View>

          {/* 2. Breaking News - High Contrast */}
          <Section title="Breaking News" />
          <View style={styles.newsTicker}>
            <Ticker duration={12000}>
              {NEWS.map((item, i) => (
                <View key={i} style={styles.newsItem}>
                  <Text style={styles.newsText}>{item}</Text>
                  <View style={styles.dot} />
                </View>
              ))}
            </Ticker>
          </View>

          {/* 3. Luxury/Minimalist - Slow & Spaced */}
          <Section title="Editorial" />
          <View style={styles.editorialTicker}>
            <Ticker duration={20000} easing="linear">
              {FASHION_WORDS.map((word, i) => (
                <Text key={i} style={styles.editorialText}>
                  {word}
                </Text>
              ))}
            </Ticker>
          </View>

          {/* 4. Social Interaction - Rounded Bubbles */}
          <Section title="User Activity" />
          <View style={styles.socialTicker}>
            <Ticker duration={10000} direction="right">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <View key={i} style={styles.socialBubble}>
                  <View style={styles.avatar} />
                  <Text style={styles.socialText}>
                    user_{i}82 liked your project
                  </Text>
                </View>
              ))}
            </Ticker>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Powered by Native Animation APIs for 60fps performance on all
              devices.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const Section = ({ title }: { title: string }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <View style={styles.divider} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F0F',
  },
  header: {
    padding: 24,
    paddingTop: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 34,
    fontWeight: '900',
    color: '#FFF',
    letterSpacing: -1,
  },
  badge: {
    backgroundColor: '#333',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    color: '#888',
    fontSize: 10,
    fontWeight: '700',
  },
  sectionHeader: {
    paddingHorizontal: 24,
    marginTop: 32,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#666',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginRight: 12,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#222',
  },
  darkTicker: {
    backgroundColor: '#1A1A1A',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#333',
  },
  cryptoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 40,
  },
  symbol: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 16,
    marginRight: 8,
  },
  price: {
    color: '#FFF',
    fontSize: 16,
    marginRight: 8,
    fontVariant: ['tabular-nums'],
  },
  change: {
    fontSize: 14,
    fontWeight: '600',
  },
  newsTicker: {
    backgroundColor: '#FFF',
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  newsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 20,
  },
  newsText: {
    color: '#000',
    fontWeight: '700',
    fontSize: 15,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FF3B30',
    marginLeft: 20,
  },
  editorialTicker: {
    paddingVertical: 10,
  },
  editorialText: {
    color: '#555',
    fontSize: 48,
    fontWeight: '200',
    letterSpacing: 4,
    marginRight: 60,
  },
  socialTicker: {
    marginVertical: 8,
  },
  socialBubble: {
    backgroundColor: '#222',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#444',
    marginRight: 10,
  },
  socialText: {
    color: '#CCC',
    fontSize: 14,
    fontWeight: '500',
  },
  footer: {
    padding: 60,
    alignItems: 'center',
  },
  footerText: {
    color: '#444',
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
  },
});
