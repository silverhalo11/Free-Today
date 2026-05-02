import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useData } from '@/context/DataContext';
import { useColors } from '@/hooks/useColors';

const SPECIALTIES = ['Ophthalmologist', 'Optometrist', 'General Physician', 'Neurologist', 'Pediatrician', 'Other'];

export default function EditDoctorScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { doctors, updateDoctor } = useData();

  const doctor = useMemo(() => doctors.find(d => d.id === id), [doctors, id]);

  const [name, setName] = useState('');
  const [degree, setDegree] = useState('');
  const [dob, setDob] = useState('');
  const [clinic, setClinic] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [notes, setNotes] = useState('');
  const [medicalStore, setMedicalStore] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (doctor) {
      setName(doctor.name);
      setDegree(doctor.degree);
      setDob(doctor.dob);
      setClinic(doctor.clinic);
      setPhone(doctor.phone);
      setAddress(doctor.address);
      setSpecialty(doctor.specialty);
      setNotes(doctor.notes);
      setMedicalStore(doctor.medicalStore);
    }
  }, [doctor?.id]);

  async function handleSave() {
    if (!name.trim()) { Alert.alert('Required', 'Doctor name is required'); return; }
    setSaving(true);
    await updateDoctor(id!, {
      name: name.trim(), degree: degree.trim(), dob: dob.trim(),
      clinic: clinic.trim(), phone: phone.trim(), address: address.trim(),
      specialty: specialty.trim(), notes: notes.trim(), medicalStore: medicalStore.trim(),
    });
    setSaving(false);
    router.back();
  }

  if (!doctor) return null;

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 32 }]} keyboardShouldPersistTaps="handled">
        {[
          { label: 'Full Name *', value: name, setter: setName, placeholder: 'Dr. Sharma', keyboard: 'default' as const },
          { label: 'Degree', value: degree, setter: setDegree, placeholder: 'MBBS, MS (Ophth)', keyboard: 'default' as const },
          { label: 'Date of Birth', value: dob, setter: setDob, placeholder: 'DD/MM/YYYY', keyboard: 'default' as const },
          { label: 'Clinic / Hospital', value: clinic, setter: setClinic, placeholder: 'City Eye Hospital', keyboard: 'default' as const },
          { label: 'Phone', value: phone, setter: setPhone, placeholder: '+91 98765 43210', keyboard: 'phone-pad' as const },
          { label: 'Address', value: address, setter: setAddress, placeholder: 'Clinic address', keyboard: 'default' as const },
          { label: 'Medical Store', value: medicalStore, setter: setMedicalStore, placeholder: 'Associated medical store', keyboard: 'default' as const },
        ].map(({ label, value, setter, placeholder, keyboard }) => (
          <View key={label}>
            <Text style={[styles.label, { color: colors.mutedForeground, fontFamily: 'Inter_500Medium' }]}>{label}</Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground, fontFamily: 'Inter_400Regular' }]}
              value={value}
              onChangeText={setter}
              placeholder={placeholder}
              placeholderTextColor={colors.mutedForeground}
              keyboardType={keyboard}
            />
          </View>
        ))}

        <Text style={[styles.label, { color: colors.mutedForeground, fontFamily: 'Inter_500Medium' }]}>Specialty</Text>
        <View style={styles.specialties}>
          {SPECIALTIES.map(s => (
            <TouchableOpacity
              key={s}
              style={[styles.specChip, { backgroundColor: specialty === s ? colors.primary : colors.card, borderColor: specialty === s ? colors.primary : colors.border }]}
              onPress={() => setSpecialty(specialty === s ? '' : s)}
            >
              <Text style={[styles.specText, { color: specialty === s ? '#fff' : colors.foreground, fontFamily: 'Inter_500Medium' }]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.label, { color: colors.mutedForeground, fontFamily: 'Inter_500Medium' }]}>Notes</Text>
        <TextInput
          style={[styles.input, styles.textarea, { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground, fontFamily: 'Inter_400Regular' }]}
          value={notes}
          onChangeText={setNotes}
          placeholder="Additional notes..."
          placeholderTextColor={colors.mutedForeground}
          multiline
          numberOfLines={3}
        />

        <TouchableOpacity
          style={[styles.saveBtn, { backgroundColor: saving ? colors.primaryDark : colors.primary }]}
          onPress={handleSave}
          disabled={saving}
        >
          <Text style={[styles.saveBtnText, { fontFamily: 'Inter_600SemiBold' }]}>{saving ? 'Saving...' : 'Update Doctor'}</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: 20, gap: 12 },
  label: { fontSize: 13, marginBottom: 6 },
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: Platform.OS === 'ios' ? 12 : 8, fontSize: 15 },
  textarea: { height: 80, textAlignVertical: 'top' },
  specialties: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 4 },
  specChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  specText: { fontSize: 13 },
  saveBtn: { borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginTop: 8 },
  saveBtnText: { fontSize: 16, color: '#fff' },
});
