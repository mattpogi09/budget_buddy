import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import ExpenseFormFields from './ExpenseFormFields';
import styles from './styles';

export default function AddExpenseForm({ onClose, onAddExpense, existingCategories }) {
  const [formData, setFormData] = useState({
    amount: '',
    category: existingCategories[0] || 'Food',
    description: '',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  });

  const handleSubmit = () => {
    // Validate required fields
    if (!formData.amount || !formData.description) {
      alert('Please fill in both Amount and Description');
      return;
    }

    const parsedAmount = parseFloat(formData.amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    onAddExpense({
      amount: parsedAmount,
      category: formData.category,
      description: formData.description,
      date: formData.date,
      notes: formData.notes || undefined,
    });
  };

  const updateFormData = (key) => (text) => setFormData(prev => ({ ...prev, [key]: text }));

  // Check if form is valid
  const isFormValid = formData.amount && formData.description && parseFloat(formData.amount) > 0;

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Add New Expense</Text>
            <Text style={styles.subtitle}>Record a new expense to track your spending</Text>
          </View>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={onClose}
          >
            <MaterialIcons name="close" size={24} color="#6B7280" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
          <ExpenseFormFields
            formData={formData}
            updateFormData={updateFormData}
            existingCategories={existingCategories}
          />
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.buttonCancel}
            onPress={onClose}
          >
            <MaterialIcons name="close" size={20} color="#374151" />
            <Text style={styles.buttonCancelText}>Cancel</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.buttonSubmit,
              !isFormValid && styles.buttonSubmitDisabled
            ]}
            onPress={handleSubmit}
            disabled={!isFormValid}
          >
            <MaterialIcons name="check" size={20} color="white" />
            <Text style={styles.buttonSubmitText}>Add Expense</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
