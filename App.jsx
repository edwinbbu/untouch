import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

const apps = [
  { name: 'Instagram', initials: 'IG', time: '1h 48m', percentage: 72, color: '#F27C68' },
  { name: 'YouTube', initials: 'YT', time: '1h 12m', percentage: 48, color: '#8CBDE5' },
];

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <View style={styles.brandMark}>
            <Text style={styles.brandMarkText}>U</Text>
          </View>
          <Text style={styles.topLabel}>A LITTLE MORE PRESENT</Text>
          <Text style={styles.todayLabel}>TODAY</Text>
        </View>

        <View style={styles.hero}>
          <Text style={styles.eyebrow}>YOUR ATTENTION, YOURS AGAIN</Text>
          <Text style={styles.title}>Untouch</Text>
          <Text style={styles.description}>
            Focus is hard.{ '\n' }Untouch your phone.
          </Text>
          <View style={styles.accentLine} />
        </View>

        <View style={styles.usageSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's usage</Text>
            <Text style={styles.demoLabel}>DEMO DATA</Text>
          </View>

          <View style={styles.totalRow}>
            <Text style={styles.totalTime}>3h 00m</Text>
            <Text style={styles.totalCaption}>across your top apps</Text>
          </View>

          <View style={styles.appList}>
            {apps.map((app, index) => (
              <View key={app.name} style={[styles.appRow, index > 0 && styles.dividedRow]}>
                <View style={[styles.appMark, { backgroundColor: app.color }]}>
                  <Text style={styles.appInitials}>{app.initials}</Text>
                </View>
                <View style={styles.appDetails}>
                  <View style={styles.appNameRow}>
                    <Text style={styles.appName}>{app.name}</Text>
                    <Text style={styles.appTime}>{app.time}</Text>
                  </View>
                  <View style={styles.track}>
                    <View style={[styles.progress, { width: `${app.percentage}%`, backgroundColor: app.color }]} />
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F7F1',
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 26,
    paddingTop: 18,
    paddingBottom: 32,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandMark: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D9F36A',
  },
  brandMarkText: {
    color: '#18221B',
    fontSize: 21,
    fontWeight: '800',
  },
  topLabel: {
    marginLeft: 11,
    color: '#59635B',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  todayLabel: {
    marginLeft: 'auto',
    color: '#59635B',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  hero: {
    marginTop: 62,
  },
  eyebrow: {
    color: '#68736A',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  title: {
    marginTop: 12,
    color: '#18221B',
    fontSize: 58,
    fontWeight: '800',
    lineHeight: 64,
  },
  description: {
    marginTop: 14,
    color: '#39443C',
    fontSize: 23,
    fontWeight: '500',
    lineHeight: 31,
  },
  accentLine: {
    width: 48,
    height: 5,
    marginTop: 25,
    backgroundColor: '#D9F36A',
  },
  usageSection: {
    marginTop: 55,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: '#18221B',
    fontSize: 20,
    fontWeight: '700',
  },
  demoLabel: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    backgroundColor: '#E6EAE2',
    color: '#59635B',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 22,
  },
  totalTime: {
    color: '#18221B',
    fontSize: 38,
    fontWeight: '700',
  },
  totalCaption: {
    marginLeft: 10,
    color: '#68736A',
    fontSize: 13,
  },
  appList: {
    marginTop: 18,
  },
  appRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  dividedRow: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#D9DED7',
  },
  appMark: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appInitials: {
    color: '#18221B',
    fontSize: 11,
    fontWeight: '800',
  },
  appDetails: {
    flex: 1,
    marginLeft: 13,
  },
  appNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appName: {
    color: '#18221B',
    fontSize: 15,
    fontWeight: '600',
  },
  appTime: {
    color: '#39443C',
    fontSize: 14,
    fontWeight: '600',
  },
  track: {
    height: 4,
    marginTop: 10,
    backgroundColor: '#E1E6DE',
  },
  progress: {
    height: '100%',
  },
});