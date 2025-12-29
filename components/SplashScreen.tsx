import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    // Navigate to onboarding after 2 seconds
    const timer = setTimeout(() => {
      router.replace('/onboarding');
    }, 2000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <>
      <StatusBar style="light" />
      <LinearGradient
        colors={['rgba(0, 0, 0, 0)', '#986D00']}
        locations={[0.1824, 1.0]}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <View style={styles.content}>
          {/* Logo with A in circle */}
          <View style={styles.logoContainer}>
            <View style={styles.circleWrapper}>
              <View style={styles.circle}>
                <Text style={styles.logoA}>A</Text>
              </View>
              {/* Overlay to create gap in circle on left side */}
              <LinearGradient
                colors={['rgba(0, 0, 0, 0)', '#986D00']}
                locations={[0.1824, 1.0]}
                style={styles.gapOverlay}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
              />
            </View>
          </View>
          
          {/* App Name */}
          <Text style={styles.appName}>A Ride Now</Text>
          
          {/* Tagline */}
          <Text style={styles.tagline}>SERVICE THAT MATTERS</Text>
        </View>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    marginBottom: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleWrapper: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  circle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  gapOverlay: {
    position: 'absolute',
    left: -20,
    top: 40,
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  logoA: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#D4AF37',
    fontFamily: 'System',
    zIndex: 1,
  },
  appName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginBottom: 12,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: 14,
    color: '#D4AF37',
    letterSpacing: 2,
    fontWeight: '300',
  },
});

