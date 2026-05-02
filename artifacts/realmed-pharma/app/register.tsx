import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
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
import { useAuth } from '@/context/AuthContext';
import { useColors } from '@/hooks/useColors';

export default function RegisterScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { register } = useAuth();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!username.trim() || !email.trim() || !password) {
      Alert.alert('Required', 'Please fill all required fields');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Weak Password', 'Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    const result = await register(username.trim(), email.trim(), phone.trim(), password);
    setLoading(false);
    if (result.error) {
      Alert.alert('Registration Failed', result.error);
    } else {
      router.replace('/(tabs)');
    }
  }

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <LinearGradient colors={['#0ea5e9', '#0284c7']} style={[styles.header, { paddingTop: insets.top + 24 }]}>
        <Text style={[styles.logo, { fontFamily: 'Inter_700Bold' }]}>RealMed</Text>
        <Text style={[styles.tagline, { fontFamily: 'Inter_400Regular' }]}>Field Sales Hub</Text>
      </LinearGradient>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView contentContainerStyle={[styles.form, { paddingBottom: insets.bottom + 32 }]} keyboardShouldPersistTaps="handled">
          <Text style={[styles.title, { color: colors.foreground, fontFamily: 'Inter_700Bold' }]}>Create Account</Text>
          <Text style={[styles.sub, { color: colors.mutedForeground, fontFamily: 'Inter_400Regular' }]}>Join RealMed Pharma team</Text>

          <View style={styles.fields}>
            {[
              { label: 'Full Name *', value: username, setter: setUsername, placeholder: 'Your name', keyboard: 'default' as const, secure: false },
              { label: 'Email *', value: email, setter: setEmail, placeholder: 'you@example.com', keyboard: 'email-address' as const, secure: false },
              { label: 'Phone', value: phone, setter: setPhone, placeholder: '+91 98765 43210', keyboard: 'phone-pad' as const, secure: false },
              { label: 'Password *', value: password, setter: setPassword, placeholder: 'Min. 6 characters', keyboard: 'default' as const, secure: true },
            ].map(({ label, value, setter, placeholder, keyboard, secure }) => (
              <View key={label}>
                <Text style={[styles.label, { color: colors.mutedForeground, fontFamily: 'Inter_500Medium' }]}>{label}</Text>
                <TextInput
                  style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground, fontFamily: 'Inter_400Regular' }]}
                  value={value}
                  onChangeText={setter}
                  placeholder={placeholder}
                  placeholderTextColor={colors.mutedForeground}
                  keyboardType={keyboard}
                  secureTextEntry={secure}
                  autoCapitalize={keyboard === 'email-address' || secure ? 'none' : 'words'}
                  autoCorrect={false}
                />
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.btn, { backgroundColor: loading ? colors.primaryDark : colors.primary }]}
            onPress={handleRegister}
            disabled={loading}
            activeOpacity={0.8}
          >
            <Text style={[styles.btnText, { fontFamily: 'Inter_600SemiBold' }]}>{loading ? 'Creating account...' : 'Create Account'}</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.back()} style={styles.link}>
            <Text style={[styles.linkText, { color: colors.mutedForeground, fontFamily: 'Inter_400Regular' }]}>
              Already have an account?{' '}
              <Text style={{ color: colors.primary, fontFamily: 'Inter_600SemiBold' }}>Sign in</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  header: { paddingBottom: 24, paddingHorizontal: 24, alignItems: 'center' },
  logo: { fontSize: 32, color: '#fff', letterSpacing: -1 },
  tagline: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  form: { paddingHorizontal: 24, paddingTop: 28, gap: 18 },
  title: { fontSize: 24 },
  sub: { fontSize: 14, marginTop: -10 },
  fields: { gap: 12 },
  label: { fontSize: 13, marginBottom: 6 },
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 16, paddingVertical: Platform.OS === 'ios' ? 14 : 10, fontSize: 15 },
  btn: { borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  btnText: { fontSize: 16, color: '#fff' },
  link: { alignItems: 'center' },
  linkText: { fontSize: 14 },
});
