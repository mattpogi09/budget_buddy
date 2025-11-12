import React from 'react';
import { View, Text } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import styles, { getColorFromToken } from '../ExpenseDetail/DetailField/styles';

export default function DetailField({ 
  icon, 
  bgColor = 'gray100', 
  iconColor = 'gray600', 
  label, 
  children 
}) {
  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: getColorFromToken(bgColor) }]}>
        <MaterialIcons 
          name={icon} 
          size={24} 
          color={getColorFromToken(iconColor)} 
        />
      </View>
      <View style={styles.content}>
        <Text style={styles.label}>{label}</Text>
        {children}
      </View>
    </View>
  );
}

