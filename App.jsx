import { StatusBar } from 'expo-status-bar';
import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const PERMISSION_FEATURES = { features: ['usageReports'] };
const APP_PROGRESS_GOAL_SECONDS = 4 * 60 * 60;

function loadScreenTime() {
  try {
    return require('expo-screen-time');
  } catch {
    return null;
  }
}

const screenTime = loadScreenTime();
const DeviceActivityReport = screenTime?.DeviceActivityReport;
const Report = screenTime?.Report;
const useScreenTimePermissions = screenTime?.useScreenTimePermissions;
const getCapabilities = screenTime?.getCapabilities;

const demoApps = [
  { name: 'Instagram', initials: 'IG', time: '1h 48m', percentage: 72, color: '#F27C68' },
  { name: 'YouTube', initials: 'YT', time: '1h 12m', percentage: 48, color: '#8CBDE5' },
];

function UsageReport() {
  return (
    <DeviceActivityReport filterSegment="daily" style={styles.report}>
      <Report.VStack spacing={18} alignment="leading" fillWidth>
        <Report.HStack spacing={10} alignment="bottom" fillWidth>
          <Report.Text
            bind="totalDuration"
            durationStyle="abbreviated"
            size={38}
            weight="bold"
            color="#18221B"
            monospacedDigit
          />
          <Report.Text text="across your top apps" size={13} color="#68736A" />
        </Report.HStack>

        <Report.TopApps limit={5} spacing={16} emptyText="No app usage yet today">
          <Report.VStack spacing={10} alignment="leading" fillWidth>
            <Report.HStack spacing={13} alignment="center" fillWidth>
              <Report.AppIcon size={42} cornerRadius={0} />
              <Report.VStack spacing={8} alignment="leading" fillWidth>
                <Report.HStack spacing={8} alignment="center" fillWidth>
                  <Report.AppTitle size={15} weight="semibold" color="#18221B" />
                  <Report.Spacer />
                  <Report.Text
                    bind="appDuration"
                    durationStyle="abbreviated"
                    size={14}
                    weight="semibold"
                    color="#39443C"
                    monospacedDigit
                  />
                </Report.HStack>
                <Report.ProgressBar
                  bind="appDuration"
                  goal={APP_PROGRESS_GOAL_SECONDS}
                  height={4}
                  color="#D9F36A"
                  trackColor="#E1E6DE"
                  cornerRadius={0}
                />
              </Report.VStack>
            </Report.HStack>
            <Report.Divider color="#D9DED7" />
          </Report.VStack>
        </Report.TopApps>
      </Report.VStack>
    </DeviceActivityReport>
  );
}

function DemoUsage() {
  return (
    <>
      <View style={styles.totalRow}>
        <Text style={styles.totalTime}>3h 00m</Text>
        <Text style={styles.totalCaption}>across your top apps</Text>
      </View>

      <View style={styles.appList}>
        {demoApps.map((app, index) => (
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
                <View
                  style={[
                    styles.progress,
                    { width: `${app.percentage}%`, backgroundColor: app.color },
                  ]}
                />
              </View>
            </View>
          </View>
        ))}
      </View>
    </>
  );
}

function PermissionCard({ title, body, actionLabel, onPress, loading }) {
  return (
    <View style={styles.permissionCard}>
      <Text style={styles.permissionTitle}>{title}</Text>
      <Text style={styles.permissionBody}>{body}</Text>
      {actionLabel ? (
        <Pressable
          style={({ pressed }) => [styles.permissionButton, pressed && styles.permissionButtonPressed]}
          onPress={onPress}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#18221B" />
          ) : (
            <Text style={styles.permissionButtonText}>{actionLabel}</Text>
          )}
        </Pressable>
      ) : null}
    </View>
  );
}

function ScreenTimeUsage() {
  const [requesting, setRequesting] = useState(false);
  const [permission, requestPermission] = useScreenTimePermissions(PERMISSION_FEATURES);

  const capabilities = useMemo(() => {
    try {
      return getCapabilities?.() ?? { usageReports: false };
    } catch {
      return { usageReports: false };
    }
  }, []);

  const askForAccess = useCallback(async () => {
    setRequesting(true);
    try {
      await requestPermission();
    } finally {
      setRequesting(false);
    }
  }, [requestPermission]);

  if (!capabilities.usageReports) {
    return (
      <PermissionCard
        title="Development build required"
        body="Real Screen Time data needs a native iOS build. Expo Go cannot show it. Run a development build on your iPhone, then allow Screen Time access."
      />
    );
  }

  if (!permission) {
    return (
      <View style={styles.loadingRow}>
        <ActivityIndicator color="#18221B" />
      </View>
    );
  }

  if (!permission.granted) {
    const denied = permission.status === 'denied' && !permission.canAskAgain;
    return (
      <PermissionCard
        title="Allow Screen Time"
        body={
          denied
            ? 'Screen Time access is off. Turn it on in Settings › Screen Time › Share Across Devices / App & Website Activity, then return here.'
            : 'Untouch needs Apple Screen Time permission to show today’s usage from your phone. Your data stays on device.'
        }
        actionLabel={denied ? null : 'Allow Screen Time'}
        onPress={askForAccess}
        loading={requesting}
      />
    );
  }

  return <UsageReport />;
}

export default function App() {
  const canUseScreenTime = Boolean(screenTime && useScreenTimePermissions && DeviceActivityReport && Report);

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
            Focus is hard.{'\n'}Untouch your phone.
          </Text>
          <View style={styles.accentLine} />
        </View>

        <View style={styles.usageSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's usage</Text>
            <Text style={[styles.badge, canUseScreenTime ? styles.liveBadge : styles.demoBadge]}>
              {canUseScreenTime ? 'ON DEVICE' : 'DEMO DATA'}
            </Text>
          </View>

          {canUseScreenTime ? (
            <ScreenTimeUsage />
          ) : (
            <>
              <PermissionCard
                title="Allow Screen Time on a real build"
                body="Apple only shares usage inside a native iOS app with Screen Time access. Expo Go cannot request it. After you install a development build, Untouch will ask for permission and replace this demo."
              />
              <DemoUsage />
            </>
          )}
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
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  demoBadge: {
    backgroundColor: '#E6EAE2',
    color: '#59635B',
  },
  liveBadge: {
    backgroundColor: '#D9F36A',
    color: '#18221B',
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
  report: {
    marginTop: 22,
    height: 360,
    width: '100%',
  },
  permissionCard: {
    marginTop: 22,
    padding: 18,
    backgroundColor: '#E8ECE4',
  },
  permissionTitle: {
    color: '#18221B',
    fontSize: 17,
    fontWeight: '700',
  },
  permissionBody: {
    marginTop: 8,
    color: '#39443C',
    fontSize: 14,
    lineHeight: 21,
  },
  permissionButton: {
    marginTop: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: 16,
    backgroundColor: '#D9F36A',
  },
  permissionButtonPressed: {
    opacity: 0.85,
  },
  permissionButtonText: {
    color: '#18221B',
    fontSize: 15,
    fontWeight: '700',
  },
  loadingRow: {
    marginTop: 28,
    alignItems: 'flex-start',
  },
});
