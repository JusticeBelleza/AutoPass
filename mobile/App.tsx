// mobile/App.tsx
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Session } from '@supabase/supabase-js'; // <-- 1. Added this import!

import { useAuthStore } from './stores/useAuthStore';
import { authService } from './services/authService';
import AuthScreen from './pages/Auth/AuthScreen';

export default function App() {
  const { session, isLoading, setSession, setUser, setLoading } = useAuthStore();

  useEffect(() => {
    // 2. Added ": Session | null" to currentSession
    authService.getSession().then((currentSession: Session | null) => {
      setSession(currentSession);
      setUser(currentSession?.user ?? null);
      setLoading(false);
    });

    // 3. Added types to _event and newSession
    const { data: { subscription } } = authService.onAuthStateChange((_event: string, newSession: Session | null) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  if (!session) {
    return <AuthScreen />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome back!</Text>
      <Text style={styles.emailText}>{session.user?.email}</Text>
      
      <TouchableOpacity 
        style={styles.logoutButton} 
        onPress={() => authService.signOut()}
      >
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 8,
  },
  emailText: {
    fontSize: 16,
    color: '#4b5563',
    marginBottom: 32,
  },
  logoutButton: {
    backgroundColor: '#fee2e2',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  logoutText: {
    color: '#dc2626',
    fontWeight: 'bold',
  }
});