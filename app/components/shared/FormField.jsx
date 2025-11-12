import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import styles from './styles';

export default function FormField({ label, icon, inputProps, children }) {
  return (
    <View style={styles.formField}>
      <Text style={styles.label}>{label}</Text>
      {children || (
        <View style={styles.inputContainer}>
          <MaterialIcons
            name={icon}
            size={24}
            style={styles.icon}
          />
          <TextInput
            style={styles.input}
            placeholderTextColor="#9CA3AF"
            {...inputProps}
          />
        </View>
      )}
    </View>
  );
}
