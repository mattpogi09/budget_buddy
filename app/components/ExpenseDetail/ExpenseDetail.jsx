import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import styles, { categoryConfig } from './styles';
import DetailField from './DetailField';

export default function ExpenseDetail({ expense, onClose }) {
  const config = categoryConfig[expense.category] || { 
    color: '#4B5563', // gray600
    bgColor: '#F3F4F6', // gray100
    icon: 'attach-money'
  };

  return (
    <Pressable style={styles.overlay} onPress={onClose}>
      <View style={styles.modal}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>
              {expense.description}
            </Text>
            <Text style={styles.subtitle}>
              Expense details and information
            </Text>
          </View>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={onClose}
          >
            <MaterialIcons name="close" size={20} color="#64748b" />
          </TouchableOpacity>
        </View>

        <ScrollView>
          <View style={styles.content}>
            <DetailField
              icon="attach-money"
              bgColor="emerald100"
              iconColor="emerald600"
              label="Amount"
            >
              <Text style={styles.amountValue}>
                ${expense.amount.toFixed(2)}
              </Text>
            </DetailField>

            <View style={styles.separator} />

            <DetailField
              icon="event"
              bgColor="blue100"
              iconColor="blue600"
              label="Date"
            >
              <Text style={styles.value}>
                {new Date(expense.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </Text>
            </DetailField>

            <View style={styles.separator} />

            <DetailField
              icon={config.icon}
              bgColor={config.bgColor}
              iconColor={config.color}
              label="Category"
            >
              <View style={[styles.badge, { backgroundColor: config.bgColor }]}>
                <Text style={[styles.badgeText, { color: config.color }]}>
                  {expense.category}
                </Text>
              </View>
            </DetailField>

            {expense.notes && (
              <>
                <View style={styles.separator} />
                <DetailField
                  icon="notes"
                  bgColor="purple100"
                  iconColor="purple600"
                  label="Notes"
                >
                  <Text style={styles.notes}>
                    {expense.notes}
                  </Text>
                </DetailField>
              </>
            )}
          </View>
        </ScrollView>
      </View>
    </Pressable>
  );
}