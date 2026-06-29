import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Svg, { Line, Circle, Rect, Defs, LinearGradient, Stop, Path } from 'react-native-svg';
import { colors, spacing, typography, radius, sharedStyles } from '../../theme';
import { useSessionStore } from '../../stores';
import { gradeLabel } from '../../services/gradeConversion';

const CHART_HEIGHT = 280;
const CHART_PADDING = { top: 20, bottom: 30, left: 40, right: 16 };
const CHART_WIDTH = 360;

export default function HistoryScreen() {
  const { recentBoulders } = useSessionStore();
  const hasData = recentBoulders.length > 0;

  const chartData = useMemo(() => {
    if (!hasData) return null;

    // Sort by date ascending
    const sorted = [...recentBoulders].sort((a, b) => a.date - b.date);

    // Get last 30 entries for the chart
    const recent = sorted.slice(-30);

    const maxGrade = Math.max(...recent.map((b) => b.normalizedGrade ?? 0), 1);
    const minGrade = Math.min(...recent.map((b) => b.normalizedGrade ?? 0));
    const gradeRange = Math.max(maxGrade - minGrade, 1);

    const plotWidth = CHART_WIDTH - CHART_PADDING.left - CHART_PADDING.right;
    const plotHeight = CHART_HEIGHT - CHART_PADDING.top - CHART_PADDING.bottom;

    const points = recent.map((b, i) => {
      const x = CHART_PADDING.left + (i / Math.max(recent.length - 1, 1)) * plotWidth;
      const y = CHART_PADDING.top + plotHeight - ((b.normalizedGrade ?? minGrade) - minGrade) / gradeRange * plotHeight;
      return { x, y, grade: b.normalizedGrade ?? 0, label: gradeLabel(b.grade), date: b.date };
    });

    return { points, plotWidth, plotHeight, minGrade, maxGrade };
  }, [recentBoulders, hasData]);

  if (!hasData) {
    return (
      <View style={[sharedStyles.screen, styles.center]}>
        <Text style={styles.emptyEmoji}>🧗</Text>
        <Text style={styles.emptyTitle}>No climbs yet</Text>
        <Text style={styles.emptySubtitle}>Log your first boulder to see your grade progression!</Text>
      </View>
    );
  }

  const pathD = chartData!.points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`)
    .join(' ');

  const areaD = `${pathD} L${chartData!.points[chartData!.points.length - 1].x},${CHART_HEIGHT - CHART_PADDING.bottom} L${chartData!.points[0].x},${CHART_HEIGHT - CHART_PADDING.bottom} Z`;

  return (
    <ScrollView style={sharedStyles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Grade History</Text>
        <Text style={styles.boulderCount}>{recentBoulders.length} total climbs</Text>
      </View>

      <View style={styles.chartContainer}>
        <Svg width={CHART_WIDTH} height={CHART_HEIGHT}>
          <Defs>
            <LinearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={colors.accent} stopOpacity="0.3" />
              <Stop offset="1" stopColor={colors.accent} stopOpacity="0" />
            </LinearGradient>
          </Defs>

          {/* Grid lines */}
          {Array.from({ length: 5 }, (_, i) => {
            const y = CHART_PADDING.top + (chartData!.plotHeight / 5) * i;
            return (
              <Line
                key={`grid-${i}`}
                x1={CHART_PADDING.left}
                y1={y}
                x2={CHART_WIDTH - CHART_PADDING.right}
                y2={y}
                stroke={colors.bgElevated}
                strokeWidth={1}
              />
            );
          })}

          {/* Area fill */}
          <Path d={areaD} fill="url(#chartGradient)" />

          {/* Line */}
          <Path d={pathD} stroke={colors.accent} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />

          {/* Data points */}
          {chartData!.points.map((p, i) => (
            <Circle key={i} cx={p.x} cy={p.y} r={4} fill={colors.accent} stroke={colors.bgPrimary} strokeWidth={2} />
          ))}
        </Svg>
      </View>

      {/* Boulder list */}
      <View style={styles.listSection}>
        <Text style={styles.listTitle}>Recent climbs</Text>
        {recentBoulders.slice(0, 20).map((b) => (
          <View key={b.id} style={styles.boulderRow}>
            <View style={styles.boulderGrade}>
              <Text style={styles.boulderGradeText}>{gradeLabel(b.grade)}</Text>
            </View>
            <View style={styles.boulderInfo}>
              <Text style={styles.boulderMeta}>
                {b.isFlash ? '⚡ Flash' : `${b.attempts} attempt${b.attempts > 1 ? 's' : ''}`}
              </Text>
              {b.gymId && <Text style={styles.boulderGym}>{b.gymId}</Text>}
            </View>
            <Text style={styles.boulderDate}>
              {new Date(b.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xxl,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    ...typography.screenTitle,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.md,
  },
  title: {
    ...typography.screenTitle,
    color: colors.textPrimary,
  },
  boulderCount: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  chartContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  listSection: {
    paddingHorizontal: spacing.lg,
  },
  listTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  boulderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgSurface,
    borderRadius: radius.card,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  boulderGrade: {
    width: 50,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: colors.bgElevated,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  boulderGradeText: {
    color: colors.accent,
    fontWeight: 'bold',
    fontSize: 14,
  },
  boulderInfo: {
    flex: 1,
  },
  boulderMeta: {
    color: colors.textPrimary,
    fontSize: 15,
  },
  boulderGym: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  boulderDate: {
    color: colors.textSecondary,
    fontSize: 12,
  },
});
