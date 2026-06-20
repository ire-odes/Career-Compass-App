// SignInScreen.js
// Career Compass Coalition — Sign In Screen
// Run first: npx expo install expo-linear-gradient
// (also requires supabaseClient.js — see separate file)
 
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { supabase } from './supabaseClient';
 
// === Career Compass Coalition Color Palette ===
const COLORS = {
  navy: '#14213D',
  navyLight: '#1F3A6E',
  beige: '#F2E9DC',
  beigeDark: '#E5D9C3',
  black: '#1A1A1A',
  white: '#FFFFFF',
  gray: '#8A8A8A',
};
 
export default function SignInScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
 
  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert('Missing info', 'Please enter both your email and password.');
      return;
    }
 
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);
 
    if (error) {
      Alert.alert('Sign In Failed', error.message);
    } else {
      // Navigate to your app's home/dashboard screen
      navigation?.navigate('Home');
    }
  };
 
  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <LinearGradient
            colors={[COLORS.navy, COLORS.navyLight]}
            style={styles.header}
          >
            <Text style={styles.headerTitle}>The Career Compass Coalition</Text>
            <Text style={styles.headerSubtitle}>
              Guiding your path to college & career success
            </Text>
          </LinearGradient>
 
          {/* Form Card */}
          <View style={styles.card}>
            <Text style={styles.welcomeText}>Welcome Back</Text>
            <Text style={styles.subText}>Sign in to continue</Text>
 
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor={COLORS.gray}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              autoCorrect={false}
            />
 
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor={COLORS.gray}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
            />
 
            <TouchableOpacity
              onPress={() => navigation?.navigate('ForgotPassword')}
              style={styles.forgotWrap}
            >
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>
 
            <TouchableOpacity
              style={styles.signInButton}
              onPress={handleSignIn}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color={COLORS.white} />
              ) : (
                <Text style={styles.signInButtonText}>Sign In</Text>
              )}
            </TouchableOpacity>
 
            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>or</Text>
              <View style={styles.divider} />
            </View>
 
            <TouchableOpacity
              onPress={() => navigation?.navigate('SignUp')}
              style={styles.signUpWrap}
            >
              <Text style={styles.signUpText}>
                Don't have an account?{' '}
                <Text style={styles.signUpLink}>Sign Up</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
 
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.beige,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 50,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    alignItems: 'center',
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    color: COLORS.beige,
    fontSize: 13,
    marginTop: 8,
    textAlign: 'center',
    opacity: 0.85,
  },
  card: {
    backgroundColor: COLORS.white,
    marginHorizontal: 22,
    marginTop: -30,
    borderRadius: 20,
    padding: 26,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.navy,
  },
  subText: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 4,
    marginBottom: 22,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: 6,
    marginTop: 14,
  },
  input: {
    backgroundColor: COLORS.beige,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 13,
    fontSize: 15,
    color: COLORS.black,
    borderWidth: 1,
    borderColor: COLORS.beigeDark,
  },
  forgotWrap: {
    alignSelf: 'flex-end',
    marginTop: 10,
  },
  forgotText: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '500',
  },
  signInButton: {
    backgroundColor: COLORS.navy,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 24,
  },
  signInButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 18,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.beigeDark,
  },
  dividerText: {
    marginHorizontal: 10,
    color: COLORS.gray,
    fontSize: 12,
  },
  signUpWrap: {
    alignItems: 'center',
  },
  signUpText: {
    fontSize: 14,
    color: COLORS.black,
  },
  signUpLink: {
    color: COLORS.navy,
    fontWeight: '700',
  },
});
