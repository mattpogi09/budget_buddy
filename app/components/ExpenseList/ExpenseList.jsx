import React, { useState } from 'react';
import { ScrollView, View, Text, Pressable, Modal, TouchableOpacity, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import ExpenseDetail from '../ExpenseDetail/ExpenseDetail';
import styles, { categoryConfig, getDefaultConfig } from './styles';

export default function ExpenseList({ expenses, onDeleteExpense }) {
  const [selectedExpense, setSelectedExpense] = useState(null);

  const handleDelete = (expense) => {
    Alert.alert(
      'Delete Expense',
      `Are you sure you want to delete "${expense.description}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDeleteExpense(expense.id),
        },
      ]
    );
  };

  if (expenses.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <MaterialIcons 
          name="inbox" 
          size={36} 
          style={styles.emptyIcon}
        />
        <Text style={styles.emptyTitle}>
          No expenses found
        </Text>
        <Text style={styles.emptyText}>
          Try adjusting your filters or add a new expense
        </Text>
      </View>
    );
  }

  return (
    <>
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          {expenses.map((expense) => {
            const config = categoryConfig[expense.category] || getDefaultConfig();
            
            return (
              <View key={expense.id} style={styles.cardWrapper}>
                <Pressable
                  onPress={() => setSelectedExpense(expense)}
                  style={styles.card}
                >
                  <View style={styles.cardContent}>
                    <View style={[styles.iconContainer, { backgroundColor: config.bgColor }]}>
                      <MaterialIcons
                        name={config.icon}
                        size={24}
                        color={config.color}
                      />
                    </View>
                    
                    <View style={styles.textContainer}>
                      <Text
                        style={styles.description}
                        numberOfLines={1}
                      >
                        {expense.description}
                      </Text>
                      <View style={styles.detailsRow}>
                        <View style={[styles.badge, { backgroundColor: config.bgColor }]}>
                          <Text style={[styles.badgeText, { color: config.color }]}>
                            {expense.category}
                          </Text>
                        </View>
                        <Text style={styles.date}>
                          {new Date(expense.date).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric'
                          })}
                        </Text>
                      </View>
                    </View>

                    <Text style={styles.amount}>
                      ${expense.amount.toFixed(2)}
                    </Text>

                    <TouchableOpacity
                      style={styles.deleteButton}
                      onPress={(e) => {
                        e.stopPropagation();
                        handleDelete(expense);
                      }}
                    >
                      <MaterialIcons name="delete" size={20} color="#ef4444" />
                    </TouchableOpacity>
                  </View>
                </Pressable>
              </View>
            );
          })}
        </View>
      </ScrollView>

      <Modal
        visible={!!selectedExpense}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedExpense(null)}
      >
        {selectedExpense && (
          <ExpenseDetail
            expense={selectedExpense}
            onClose={() => setSelectedExpense(null)}
          />
        )}
      </Modal>
    </>
  );
}