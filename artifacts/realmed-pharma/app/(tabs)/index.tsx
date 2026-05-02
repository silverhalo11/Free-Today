import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatCard } from '@/components/StatCard';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { useColors } from '@/hooks/useColors';

export default function DashboardScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();
  const { doctors, products, orders, visits, reminders } = useData();

  const todayVisits = visits.filter(v => {
    const d = new Date(v.date);
    return d.toDateString() === new Date().toDateString();
  });
  const pendingReminders = reminders.filter(r => !r.done);

  const stats = [
    { label: 'Doctors', value: doctors.length, icon: 'users' as const, color: '#0ea5e9', route: '/(tabs)/doctors' },
    { label: 'Products', value: products.length, icon: 'package' as const, color: '#8b5cf6', route: '/(tabs)/products' },
    { label: 'Orders', value: orders.length, icon: 'shopping-bag' as const, color: '#f59e0b', route: '/orders' },
    { label: "Today's Visits", value: todayVisits.length, icon: 'map-pin' as const, color: '#22c55e', route: '/(tabs)/visits' },
    { label: 'Reminders', value: pendingReminders.length, icon: 'bell' as const, color: '#ef4444', route: '/(tabs)/reminders' },
  ];

  async function handleLogout() {
    await logout();
    router.replace('/login');
  }

  const webTop = Platform.OS === 'web' ? 67 : 0;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <LinearGradient colors={['#0ea5e9', '#0284c7']} style={[styles.topBar, { paddingTop: insets.top + webTop + 16 }]}>
        <View style={styles.topRow}>
          <View>
            <Text style={[styles.greeting, { fontFamily: 'Inter_400Regular' }]}>Good {getGreeting()},</Text>
            <Text style={[styles.username, { fontFamily: 'Inter_700Bold' }]}>{user?.username ?? 'Rep'}</Text>
          </View>
          <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
            <Feather name="log-out" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
        <Text style={[styles.tagline, { fontFamily: 'Inter_400Regular' }]}>Serving & Preserving Eye Health</Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + (Platform.OS === 'web' ? 84 : 100) }]}>
        <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: 'Inter_700Bold' }]}>Overview</Text>
        <View style={styles.statsGrid}>
          {stats.map(stat => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              color={stat.color}
              icon={<Feather name={stat.icon} size={22} color={stat.color} />}
              onPress={() => router.push(stat.route as any)}
            />
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: 'Inter_700Bold', marginTop: 8 }]}>Quick Actions</Text>
        <View style={styles.actions}>
          {[
            { label: 'Add Doctor', icon: 'user-plus' as const, route: '/doctor/new', color: '#0ea5e9' },
            { label: 'New Order', icon: 'shopping-cart' as const, route: '/order/new', color: '#f59e0b' },
            { label: 'Add Visit', icon: 'calendar' as const, route: '/(tabs)/visits', color: '#22c55e' },
            { label: 'Product Catalog', icon: 'book-open' as const, route: '/catalog', color: '#8b5cf6' },
          ].map(action => (
            <TouchableOpacity
              key={action.label}
              style={[styles.actionBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => router.push(action.route as any)}
              activeOpacity={0.75}
            >
              <View style={[styles.actionIcon, { backgroundColor: action.color + '18' }]}>
                <Feather name={action.icon} size={22} color={action.color} />
              </View>
              <Text style={[styles.actionLabel, { color: colors.foreground, fontFamily: 'Inter_500Medium' }]}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Morning';
  if (h < 17) return 'Afternoon';
  return 'Evening';
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  topBar: { paddingHorizontal: 20, paddingBottom: 24 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  greeting: { fontSize: 14, color: 'rgba(255,255,255,0.8)' },
  username: { fontSize: 24, color: '#fff', marginTop: 2 },
  tagline: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 6 },
  logoutBtn: { padding: 8 },
  content: { padding: 20, gap: 14 },
  sectionTitle: { fontSize: 18 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  actionBtn: { borderWidth: 1, borderRadius: 14, padding: 16, alignItems: 'center', gap: 8, flex: 1, minWidth: 140 },
  actionIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  actionLabel: { fontSize: 14, textAlign: 'center' },
});
