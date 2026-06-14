// src/screens/mybar/components/BottleDetailModal.tsx
import React from 'react';
import {
  Modal,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { InventoryItem } from '@/types/ingredient';
import { ThemedText } from '@/components/common/ThemedText';
import { Colors } from '@/utils/colors';

interface BottleDetailModalProps {
  visible: boolean;
  bottle: InventoryItem | null;
  onClose: () => void;
}

export default function BottleDetailModal({
  visible,
  bottle,
  onClose,
}: BottleDetailModalProps) {
  const insets = useSafeAreaInsets();

  if (!bottle) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={false}
      onRequestClose={onClose}
    >
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: Colors.dark.bg,
        }}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderBottomColor: Colors.dark.border,
            borderBottomWidth: 1,
          }}
        >
          <ThemedText
            variant="h2"
            style={{
              color: Colors.dark.text,
              fontSize: 20,
              fontWeight: '700',
            }}
          >
            Ingredient Details
          </ThemedText>
          <TouchableOpacity onPress={onClose}>
            <ThemedText
              style={{
                color: Colors.accent.neonBlue,
                fontSize: 16,
                fontWeight: '600',
              }}
            >
              Done
            </ThemedText>
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingVertical: 20,
            paddingBottom: insets.bottom + 20,
          }}
        >
          {/* Name */}
          <ThemedText
            variant="h3"
            style={{
              color: Colors.dark.text,
              fontSize: 24,
              fontWeight: '700',
              marginBottom: 8,
            }}
          >
            {bottle.name}
          </ThemedText>

          {/* Category & Brand */}
          <View style={{ flexDirection: 'row', gap: 12, marginBottom: 20 }}>
            <View
              style={{
                backgroundColor: Colors.dark.surface,
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 6,
              }}
            >
              <ThemedText
                style={{
                  color: Colors.accent.neonBlue,
                  fontSize: 12,
                  fontWeight: '600',
                }}
              >
                {bottle.category.toUpperCase()}
              </ThemedText>
            </View>
            {bottle.brand && (
              <View
                style={{
                  backgroundColor: Colors.dark.surface,
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 6,
                }}
              >
                <ThemedText
                  style={{
                    color: Colors.accent.amberGold,
                    fontSize: 12,
                    fontWeight: '600',
                  }}
                >
                  {bottle.brand}
                </ThemedText>
              </View>
            )}
          </View>

          {/* ABV */}
          {bottle.abv && (
            <View style={{ marginBottom: 16 }}>
              <ThemedText
                style={{
                  color: Colors.dark.text,
                  fontSize: 12,
                  opacity: 0.6,
                  marginBottom: 4,
                }}
              >
                Alcohol Content
              </ThemedText>
              <ThemedText
                style={{
                  color: Colors.dark.text,
                  fontSize: 18,
                  fontWeight: '600',
                }}
              >
                {bottle.abv}% ABV
              </ThemedText>
            </View>
          )}

          {/* Quantity */}
          <View style={{ marginBottom: 16 }}>
            <ThemedText
              style={{
                color: Colors.dark.text,
                fontSize: 12,
                opacity: 0.6,
                marginBottom: 4,
              }}
            >
              Current Quantity
            </ThemedText>
            <ThemedText
              style={{
                color: Colors.dark.text,
                fontSize: 18,
                fontWeight: '600',
                textTransform: 'capitalize',
              }}
            >
              {bottle.quantity}
            </ThemedText>
          </View>

          {/* Last Used */}
          {bottle.lastUsed && (
            <View style={{ marginBottom: 16 }}>
              <ThemedText
                style={{
                  color: Colors.dark.text,
                  fontSize: 12,
                  opacity: 0.6,
                  marginBottom: 4,
                }}
              >
                Last Used
              </ThemedText>
              <ThemedText
                style={{
                  color: Colors.dark.text,
                  fontSize: 14,
                }}
              >
                {new Date(bottle.lastUsed).toLocaleDateString()}
              </ThemedText>
            </View>
          )}

          {/* Notes */}
          {bottle.notes && (
            <View>
              <ThemedText
                style={{
                  color: Colors.dark.text,
                  fontSize: 12,
                  opacity: 0.6,
                  marginBottom: 8,
                }}
              >
                Notes
              </ThemedText>
              <ThemedText
                style={{
                  color: Colors.dark.text,
                  fontSize: 14,
                  lineHeight: 20,
                }}
              >
                {bottle.notes}
              </ThemedText>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}