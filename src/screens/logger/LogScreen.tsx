import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  TextInput,
  ScrollView,
  Platform,
} from 'react-native';
import { colors, spacing, typography, radius, touchTarget, sharedStyles } from '../../theme';
import { V_GRADES, gradeLabel, Grade } from '../../services/gradeConversion';
import { useSessionStore, useSettingsStore } from '../../stores';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const SWIPE_AREA_HEIGHT = SCREEN_HEIGHT * 0.45;

export default function LogScreen() {
  const [currentGradeIndex, setCurrentGradeIndex] = useState(6); // default V6
  const [gymName, setGymName] = useState('');
  const [noteText, setNoteText] = useState('');
  const [showGymInput, setShowGymInput] = useState(false);
  const [showFirstClimbCelebration, setShowFirstClimbCelebration] = useState(false);

  const { currentSession, addBoulder, setActiveSession } = useSessionStore();
  const { hapticEnabled } = useSettingsStore();

  const currentGrade = V_GRADES[currentGradeIndex];

  const handleGradeChange = useCallback((direction: 'up' | 'down') => {
    setCurrentGradeIndex((prev) => {
      if (direction === 'up') return Math.min(prev + 1, V_GRADES.length - 1);
      return Math.max(prev - 1, 0);
    });
  }, []);

  const logBoulder = useCallback(
    (attempts: number, isFlash: boolean) => {
      if (!currentSession.isActive) {
        const sessionId = `session_${Date.now()}`;
        setActiveSession(sessionId, gymName || undefined);
      }

      const grade: Grade = { scale: currentGrade.scale, value: currentGrade.value.replace('V', '') };

      const boulder = {
        id: `boulder_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        grade,
        normalizedGrade: currentGrade.normalized,
        attempts,
        isFlash,
        isSend: true,
        notes: noteText || undefined,
        date: Date.now(),
        gymId: gymName || undefined,
      };

      addBoulder(boulder);
      setNoteText('');

      // First climb celebration
      if (!showFirstClimbCelebration) {
        setShowFirstClimbCelebration(true);
        setTimeout(() => setShowFirstClimbCelebration(false), 1500);
      }
    },
    [currentGrade, currentSession.isActive, gymName, noteText, addBoulder, setActiveSession, showFirstClimbCelebration]
  );

  return (
    <View style={sharedStyles.screen}>
      {/* First climb celebration overlay */}
      {showFirstClimbCelebration && (
        <View style={styles.celebrationOverlay}>
          <Text style={styles.celebrationText}>First climb! 🤙</Text>
        </View>
      )}

      {/* Active session indicator */}
      {currentSession.isActive && (
        <View style={styles.sessionBar}>
          <View style={styles.sessionDot} />
          <Text style={styles.sessionText}>
            Session active · {currentSession.boulders.length} boulders
          </Text>
          <TouchableOpacity
            style={styles.sessionCloseBtn}
            onPress={() => useSessionStore.getState().closeSession()}
            accessibilityLabel="Close session"
          >
            <Text style={styles.sessionCloseText}>✕</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Grade selector area — large, swipeable */}
      <View style={styles.gradeArea}>
        <TouchableOpacity
          style={styles.gradeArrow}
          onPress={() => handleGradeChange('up')}
          disabled={currentGradeIndex >= V_GRADES.length - 1}
          accessibilityLabel="Increase grade"
        >
          <Text style={[styles.arrow, currentGradeIndex >= V_GRADES.length - 1 && styles.arrowDisabled]}>▲</Text>
        </TouchableOpacity>

        <View style={styles.gradeValueContainer}>
          <Text style={styles.gradeValue}>
            {currentGrade.label}
          </Text>
          <Text style={styles.gradeHint}>Swipe up/down to change</Text>
        </View>

        <TouchableOpacity
          style={styles.gradeArrow}
          onPress={() => handleGradeChange('down')}
          disabled={currentGradeIndex <= 0}
          accessibilityLabel="Decrease grade"
        >
          <Text style={[styles.arrow, currentGradeIndex <= 0 && styles.arrowDisabled]}>▼</Text>
        </TouchableOpacity>
      </View>

      {/* Quick-action buttons and input area */}
      <View style={styles.actionArea}>
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.actionBtn, styles.sentBtn]}
            onPress={() => logBoulder(1, true)}
            activeOpacity={0.7}
            accessibilityLabel="Log sent boulder"
          >
            <Text style={styles.actionBtnLabel}>Sent</Text>
            <Text style={styles.actionBtnSub}>⚡ Flash!</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionBtn, styles.projectBtn]}
            onPress={() => logBoulder(3, false)}
            activeOpacity={0.7}
            accessibilityLabel="Log project boulder"
          >
            <Text style={styles.actionBtnLabel}>Project</Text>
            <Text style={styles.actionBtnSub}>3 attempts</Text>
          </TouchableOpacity>
        </View>

        {/* Gym and notes */}
        <TouchableOpacity
          style={styles.gymSelector}
          onPress={() => setShowGymInput(!showGymInput)}
          accessibilityLabel="Select gym"
        >
          <Text style={styles.gymLabel}>{gymName || 'Add gym...'}</Text>
        </TouchableOpacity>

        {showGymInput && (
          <TextInput
            style={styles.gymInput}
            placeholder="Gym name..."
            placeholderTextColor={colors.textSecondary}
            value={gymName}
            onChangeText={setGymName}
            accessibilityLabel="Gym name input"
          />
        )}

        <TextInput
          style={styles.notesInput}
          placeholder="Notes (optional)..."
          placeholderTextColor={colors.textSecondary}
          value={noteText}
          onChangeText={setNoteText}
          multiline
          accessibilityLabel="Boulder notes"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  celebrationOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  celebrationText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.accent,
  },
  sessionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgElevated,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  sessionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
    marginRight: spacing.sm,
  },
  sessionText: {
    flex: 1,
    color: colors.textSecondary,
    fontSize: 13,
  },
  sessionCloseBtn: {
    width: touchTarget.minimum,
    height: touchTarget.minimum,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sessionCloseText: {
    color: colors.danger,
    fontSize: 16,
    fontWeight: 'bold',
  },
  gradeArea: {
    height: SWIPE_AREA_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradeArrow: {
    padding: spacing.lg,
  },
  arrow: {
    fontSize: 28,
    color: colors.textSecondary,
  },
  arrowDisabled: {
    opacity: 0.2,
  },
  gradeValueContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  gradeValue: {
    ...typography.gradeValue,
    color: colors.textPrimary,
  },
  gradeHint: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  actionArea: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: spacing.lg,
    borderRadius: radius.button,
    alignItems: 'center',
  },
  sentBtn: {
    backgroundColor: colors.accent,
  },
  projectBtn: {
    backgroundColor: colors.accentWarm,
  },
  actionBtnLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.bgPrimary,
  },
  actionBtnSub: {
    fontSize: 12,
    color: colors.bgPrimary,
    opacity: 0.7,
    marginTop: 2,
  },
  gymSelector: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.bgElevated,
  },
  gymLabel: {
    color: colors.textSecondary,
    fontSize: 15,
  },
  gymInput: {
    backgroundColor: colors.bgElevated,
    color: colors.textPrimary,
    borderRadius: radius.button,
    padding: spacing.md,
    marginTop: spacing.sm,
    fontSize: 15,
  },
  notesInput: {
    backgroundColor: colors.bgElevated,
    color: colors.textPrimary,
    borderRadius: radius.button,
    padding: spacing.md,
    marginTop: spacing.md,
    fontSize: 15,
    minHeight: 60,
    textAlignVertical: 'top',
  },
});
