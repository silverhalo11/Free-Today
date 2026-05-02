import React, { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmptyState } from '@/components/EmptyState';
import { VisitCard } from '@/components/VisitCard';
import { useData } from '@/context/DataContext';
import { useColors } from '@/hooks/useColors';

export default function VisitsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { visits, doctors, addVisit, toggleVisit, deleteVisit } = useData();
  const [tab, setTab] = useState<'today' | 'all'>('today');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [doctorSearch, setDoctorSearch] = useState('');

  const today = new Date().toDateString();

  const displayed = useMemo(() => {
    if (tab === 'today') return visits.filter(v => new Date(v.date).toDateString() === today);
    return visits;
  }, [visits, tab, today]);

  const filteredDoctors = useMemo(() =>
    doctors.filter(d => d.name.toLowerCase().includes(doctorSearch.toLowerCase())),
    [doctors, doctorSearch]
  );

  async function handleAdd() {
    const doctor = doctors.find(d => d.id === selectedDoctor);
    if (!doctor) { Alert.alert('Required', 'Select a doctor'); return; }
    await addVisit({ doctorId: doctor.id, doctorName: doctor.name, doctorClinic: doctor.clinic, date });
    setModalVisible(false);
    setSelectedDoctor('');
    setDoctorSearch('');
  }

  const webTop = Platform.OS === 'web' ? 67 : 0;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <FlatList
        data={displayed}
        keyExtractor={v => v.id}
        renderItem={({ item }) => (
          <VisitCard
            visit={item}
            onToggle={() => toggleVisit(item.id)}
            onDelete={() => Alert.alert('Delete Visit', 'Remove this visit?', [
              { text: 'Cancel' },
              { text: 'Delete', style: 'destructive', onPress: () => deleteVisit(item.id) },
            ])}
          />
        )}
        ListHeaderComponent={
          <View style={[styles.header, { paddingTop: insets.top + webTop + 16 }]}>
            <View style={[styles.tabs, { backgroundColor: colors.muted }]}>
              {(['today', 'all'] as const).map(t => (
                <TouchableOpacity
                  key={t}
                  style={[styles.tabBtn, tab === t && { backgroundColor: colors.card, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }]}
                  onPress={() => setTab(t)}
                >
                  <Text style={[styles.tabText, { color: tab === t ? colors.primary : colors.mutedForeground, fontFamily: tab === t ? 'Inter_600SemiBold' : 'Inter_400Regular' }]}>
                    {t === 'today' ? "Today's Plan" : 'All Visits'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        }
        ListEmptyComponent={
          <EmptyState icon="📅" title={tab === 'today' ? 'No visits today' : 'No visits scheduled'} subtitle="Tap + to schedule a doctor visit" />
        }
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + (Platform.OS === 'web' ? 84 : 100) }]}
        scrollEnabled={!!displayed.length}
      />

      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.primary, bottom: insets.bottom + (Platform.OS === 'web' ? 84 : 96) }]}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.85}
      >
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide" transparent onRequestClose={() => setModalVisible(false)}>
        <View style={styles.overlay}>
          <View style={[styles.sheet, { backgroundColor: colors.card, paddingBottom: insets.bottom + 16 }]}>
            <View style={styles.sheetHeader}>
              <Text style={[styles.sheetTitle, { color: colors.foreground, fontFamily: 'Inter_700Bold' }]}>Schedule Visit</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={[styles.closeBtn, { color: colors.mutedForeground }]}>✕</Text>
              </TouchableOpacity>
            </View>

            <Text style={[styles.fieldLabel, { color: colors.mutedForeground, fontFamily: 'Inter_500Medium' }]}>Date</Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.foreground, fontFamily: 'Inter_400Regular' }]}
              value={date}
              onChangeText={setDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={colors.mutedForeground}
            />

            <Text style={[styles.fieldLabel, { color: colors.mutedForeground, fontFamily: 'Inter_500Medium' }]}>Search Doctor</Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.foreground, fontFamily: 'Inter_400Regular' }]}
              value={doctorSearch}
              onChangeText={setDoctorSearch}
              placeholder="Type doctor name..."
              placeholderTextColor={colors.mutedForeground}
            />

            <ScrollView style={styles.doctorList} keyboardShouldPersistTaps="handled">
              {filteredDoctors.slice(0, 8).map(d => (
                <TouchableOpacity
                  key={d.id}
                  style={[styles.doctorOption, { backgroundColor: selectedDoctor === d.id ? colors.primary + '18' : colors.background, borderColor: selectedDoctor === d.id ? colors.primary : colors.border }]}
                  onPress={() => { setSelectedDoctor(d.id); setDoctorSearch(d.name); }}
                >
                  <Text style={[styles.doctorOptionText, { color: colors.foreground, fontFamily: selectedDoctor === d.id ? 'Inter_600SemiBold' : 'Inter_400Regular' }]}>
                    Dr. {d.name}
                  </Text>
                  {d.clinic ? <Text style={[styles.doctorOptionSub, { color: colors.mutedForeground, fontFamily: 'Inter_400Regular' }]}>{d.clinic}</Text> : null}
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TouchableOpacity style={[styles.addBtn, { backgroundColor: colors.primary }]} onPress={handleAdd}>
              <Text style={[styles.addBtnText, { fontFamily: 'Inter_600SemiBold' }]}>Schedule Visit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  list: { paddingHorizontal: 16 },
  header: { paddingBottom: 12 },
  tabs: { flexDirection: 'row', borderRadius: 12, padding: 4 },
  tabBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  tabText: { fontSize: 14 },
  fab: { position: 'absolute', right: 20, width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', shadowColor: '#0ea5e9', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8, elevation: 6 },
  fabText: { fontSize: 28, color: '#fff', lineHeight: 34 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sheet: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, gap: 12, maxHeight: '85%' },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  sheetTitle: { fontSize: 20 },
  closeBtn: { fontSize: 20, padding: 4 },
  fieldLabel: { fontSize: 13 },
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: Platform.OS === 'ios' ? 12 : 8, fontSize: 15 },
  doctorList: { maxHeight: 180 },
  doctorOption: { padding: 12, borderRadius: 10, borderWidth: 1, marginBottom: 6 },
  doctorOptionText: { fontSize: 14 },
  doctorOptionSub: { fontSize: 12 },
  addBtn: { borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  addBtnText: { fontSize: 16, color: '#fff' },
});
