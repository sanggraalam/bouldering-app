import React from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { colors, spacing, typography, radius, sharedStyles } from '../../theme';
import { useSessionStore, useSettingsStore } from '../../stores';

export default function ProfileScreen() {
  const { recentBoulders } = useSessionStore();
  const { gradeScale, hapticEnabled, setGradeScale, setHapticEnabled } = useSettingsStore();

  const totalSends = recentBoulders.length;
  const flashCount = recentBoulders.filter((b) => b.isFlash).length;
  const avgAttempts = totalSends > 0
    ? (recentBoulders.reduce((sum, b) => sum + b.attempts, 0) / totalSends).toFixed(1)
    : '--';

  const bestGrade = recentBoulders.length > 0
    ? Math.max(...recentBoulders.map((b) => b.normalizedGrade ?? 0))
    : null;

  return (
    <View style={sharedStyles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <StatBox label="Sends" value={totalSends.toString()} />
        <StatBox label="Flash %" value={totalSends > 0 ? `${Math.round((flashCount / totalSends) * 100)}%` : '--'} />
        <StatBox label="Avg Attempts" value={avgAttempts} />
        <StatBox label="Best" value={bestGrade !== null ? `V${bestGrade}` : '--'} />
      </View>

      {/* Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>

        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Grade Scale</Text>
          <View style={styles.scaleToggle}>
            <Text
              style={[styles.scaleOption, gradeScale === 'vscale' && styles.scaleOptionActive]}
              onPress={() => setGradeScale('vscale')}
            >
              V-scale
            </Text>
            <Text
              style={[styles.scaleOption, gradeScale === 'font' && styles.scaleOptionActive]}
              onPress={() => setGradeScale('font')}
            >
              Font
            </Text>
          </View>
        </View>

        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Haptic Feedback</Text>
          <Switch
            value={hapticEnabled}
            onValueChange={setHapticEnabled}
            trackColor={{ false: colors.bgElevated, true: colors.accent }}
            thumbColor={colors.textPrimary}
          />
        </View>
      </View>
    </View>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.md,
  },
  title: {
    ...typography.screenTitle,
    color: colors.textPrimary,
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    marginBottom: spacing.xxl,
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.bgSurface,
    borderRadius: radius.card,
    padding: spacing.md,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.accent,
  },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  section: {
    paddingHorizontal: spacing.lg,
  },
  sectionTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.bgSurface,
    borderRadius: radius.card,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  settingLabel: {
    color: colors.textPrimary,
    fontSize: 15,
  },
  scaleToggle: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  scaleOption: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.button,
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    overflow: 'hidden',
  },
  scaleOptionActive: {
    backgroundColor: colors.accent,
    color: colors.bgPrimary,
  },
});
