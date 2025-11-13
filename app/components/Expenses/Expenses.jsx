import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, Modal, FlatList, ScrollView, TouchableWithoutFeedback, Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import ExpenseList from '../ExpenseList/ExpenseList';
import AddExpenseForm from '../AddExpenseForm/AddExpenseForms';
import styles from './styles';

export default function Expenses({ expenses, addExpense, deleteExpense }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);

  // Predefined categories + unique categories from expenses
  const predefinedCategories = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Bills', 'Health', 'Other'];
  const expenseCategories = Array.from(new Set(expenses.map(e => e.category)));
  const allCategories = Array.from(new Set([...predefinedCategories, ...expenseCategories]));
  const categories = ['all', ...allCategories];

  // Filter expenses
  const filteredExpenses = expenses.filter(expense => {
    const matchesSearch = 
      expense.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expense.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expense.notes?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || expense.category === categoryFilter;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <View style={styles.container}>
      {/* Search and Filter */}
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search expenses..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <MaterialIcons
            name="search"
            size={20}
            style={styles.searchIcon}
          />
        </View>

        <View style={styles.filterRow}>
          <TouchableOpacity
            style={styles.pickerButton}
            onPress={() => setShowCategoryPicker(true)}
          >
            <Text numberOfLines={1} style={styles.pickerButtonText}>
              {categoryFilter === 'all' ? 'All Categories' : categoryFilter}
            </Text>
            <MaterialIcons name="arrow-drop-down" size={24} color="#64748b" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setIsAddModalVisible(true)}
          >
            <MaterialIcons name="add" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.countText}>
        Showing {filteredExpenses.length} of {expenses.length} expenses
      </Text>

      {/* Expense List */}
      <ExpenseList expenses={filteredExpenses} onDeleteExpense={deleteExpense} />

      {/* Category Picker Modal */}
      <Modal
        visible={showCategoryPicker}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowCategoryPicker(false)}
      >
        <TouchableWithoutFeedback onPress={() => setShowCategoryPicker(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContent}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Select Category</Text>
                </View>
                <ScrollView style={styles.modalList}>
                  {categories.map(category => (
                    <TouchableOpacity
                      key={category}
                      style={[
                        styles.modalItem,
                        categoryFilter === category && styles.modalItemSelected,
                      ]}
                      onPress={() => {
                        setCategoryFilter(category);
                        setShowCategoryPicker(false);
                      }}
                    >
                      <Text
                        style={[
                          styles.modalItemText,
                          categoryFilter === category && styles.modalItemTextSelected,
                        ]}
                      >
                        {category === 'all' ? 'All Categories' : category}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* Add Expense Modal */}
      <Modal
        visible={isAddModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsAddModalVisible(false)}
      >
        <AddExpenseForm
          onClose={() => setIsAddModalVisible(false)}
          onAddExpense={(expense) => {
            addExpense(expense);
            setIsAddModalVisible(false);
          }}
          existingCategories={categories.filter(c => c !== 'all')}
        />
      </Modal>
    </View>
  );
}