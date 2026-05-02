import * as Haptics from 'expo-haptics';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Visit } from '@/types';
import { useColors } from '@/hooks/useColors';

interface VisitCardProps {
  visit: Visit;
  onToggle: () => void;
  onDelete: () => void;
  onPress?: () => void;
}

export function VisitCard({ visit, onToggle, onDelete, onPress }: VisitCardProps) {
  const colors = useColors();
  const date = new Date(visit.date);
  const today = new Date();
  const isToday = date.toDateString() === today.toDateString();

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: visit.completed ? colors.success + '40' : colors.border }]}>
      <TouchableOpacity
        style={[styles.check, { borderColor: visit.completed ? colors.success : colors.border, backgroundColor: visit.completed ? colors.success : 'transparent' }]}
        onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); onToggle(); }}
      >
        {visit.completed && <Text style={styles.checkMark}>✓</Text>}
      </TouchableOpacity>
      <TouchableOpacity style={styles.info} onPress={onPress} activeOpacity={0.75}>
        <Text style={[styles.name, { color: visit.completed ? colors.mutedForeground : colors.foreground, fontFamily: 'Inter_600SemiBold', textDecorationLine: visit.completed ? 'line-through' : 'none' }]} numberOfLines={1}>
          Dr. {visit.doctorName}
        </Text>
        {visit.doctorClinic ? (
          <Text style={[styles.clinic, { color: colors.mutedForeground, fontFamily: 'Inter_400Regular' }]} numberOfLines={1}>{visit.doctorClinic}</Text>
        ) : null}
        <Text style={[styles.date, { color: isToday ? colors.accent : colors.mutedForeground, fontFamily: 'Inter_400Regular' }]}>
          📅 {isToday ? 'Today' : date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onDelete} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
        <Text style={styles.deleteIcon}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 8,
  },
  check: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  checkMark: { fontSize: 14, color: '#fff', fontWeight: 'bold' },
  info: { flex: 1, gap: 2 },
  name: { fontSize: 15 },
  clinic: { fontSize: 12 },
  date: { fontSize: 12, marginTop: 2 },
  deleteIcon: { fontSize: 20 },
});
