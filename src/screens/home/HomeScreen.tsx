import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/common/ThemedText';
import { Colors } from '@/utils/colors';
import { MOCK_INGREDIENTS } from '@/data/mockIngredients';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <ThemedText style={styles.title}>On The Rock</ThemedText>
          <ThemedText style={styles.subtitle}>AI-powered cocktail lifestyle platform</ThemedText>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <ThemedText style={styles.statNumber}>{MOCK_INGREDIENTS.length}</ThemedText>
            <ThemedText style={styles.statLabel}>In Bar</ThemedText>
          </View>
          <View style={styles.statCard}>
            <ThemedText style={styles.statNumber}>0</ThemedText>
            <ThemedText style={styles.statLabel}>Saved Mixes</ThemedText>
          </View>
          <View style={styles.statCard}>
            <ThemedText style={styles.statNumber}>82%</ThemedText>
            <ThemedText style={styles.statLabel}>Match Score</ThemedText>
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>RECENT INGREDIENTS</ThemedText>
          {MOCK_INGREDIENTS.slice(0, 3).map((item) => (
            <View key={item.id} style={styles.ingredientRow}>
              <ThemedText style={styles.ingredientName}>{item.name}</ThemedText>
              <ThemedText style={styles.ingredientCategory}>{item.category}</ThemedText>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.dark.bg },
  content: { padding: 20, paddingBottom: 40 },
  header: { marginBottom: 32, marginTop: 8 },
  title: { fontSize: 32, fontWeight: '800', color: Colors.dark.text, letterSpacing: -0.5 },
  subtitle: { fontSize: 15, color: Colors.dark.text, opacity: 0.55, marginTop: 6 },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 32 },
  statCard: {
    flex: 1,
    backgroundColor: Colors.dark.surface,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  statNumber: { fontSize: 22, fontWeight: '800', color: Colors.accent.neonBlue },
  statLabel: { fontSize: 11, color: Colors.dark.text, opacity: 0.55, marginTop: 4 },
  section: { marginBottom: 24 },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.dark.text,
    opacity: 0.5,
    letterSpacing: 1.2,
    marginBottom: 12,
  },
  ingredientRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dark.border,
  },
  ingredientName: { fontSize: 15, color: Colors.dark.text, fontWeight: '500' },
  ingredientCategory: { fontSize: 12, color: Colors.accent.neonBlue, textTransform: 'capitalize' },
});
