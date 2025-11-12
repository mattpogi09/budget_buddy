import React, { useState } from 'react';
import { ScrollView, View, TouchableOpacity, Text, TextInput, Modal } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import FormField from '../shared/FormField';
import styles from '../shared/styles';

export default function ExpenseFormFields({ formData, updateFormData, existingCategories }) {
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);

  return (
    <ScrollView>
      <View>
        <FormField
          label="Amount ($)"
          icon="attach-money"
          inputProps={{
            placeholder: "0.00",
            keyboardType: "decimal-pad",
            value: formData.amount,
            onChangeText: updateFormData('amount')
          }}
        />

        <FormField
          label="Description"
          icon="description"
          inputProps={{
            placeholder: "What did you buy?",
            value: formData.description,
            onChangeText: updateFormData('description')
          }}
        />

        <FormField
          label="Category"
          icon="category"
        >
          <TouchableOpacity
            onPress={() => setShowCategoryPicker(true)}
            style={styles.pickerContainer}
          >
            <View style={styles.pickerButton}>
              <Text style={styles.pickerText}>{formData.category}</Text>
              <MaterialIcons name="arrow-drop-down" size={24} color="#6B7280" />
            </View>
          </TouchableOpacity>
        </FormField>

        <FormField
          label="Date"
          icon="calendar-today"
          inputProps={{
            placeholder: "YYYY-MM-DD",
            value: formData.date,
            onChangeText: updateFormData('date')
          }}
        />

        <FormField
          label="Notes (Optional)"
          icon="notes"
        >
          <TextInput
            style={styles.textArea}
            placeholder="Add any additional details..."
            value={formData.notes}
            onChangeText={updateFormData('notes')}
            multiline
            numberOfLines={4}
            placeholderTextColor="#9CA3AF"
          />
        </FormField>
      </View>

      <Modal
        visible={showCategoryPicker}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowCategoryPicker(false)}
      >
        <View style={styles.pickerModal}>
          <View style={styles.pickerContent}>
            <View style={styles.pickerHeader}>
              <Text style={styles.pickerHeaderText}>Select Category</Text>
            </View>
            <ScrollView style={styles.pickerList}>
              {existingCategories.map(category => (
                <TouchableOpacity
                  key={category}
                  style={[
                    styles.pickerItem,
                    formData.category === category && styles.pickerItemSelected,
                  ]}
                  onPress={() => {
                    updateFormData('category')(category);
                    setShowCategoryPicker(false);
                  }}
                >
                  <Text
                    style={[
                      styles.pickerItemText,
                      formData.category === category && styles.pickerItemTextSelected,
                    ]}
                  >
                    {category}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}