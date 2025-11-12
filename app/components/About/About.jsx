import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import styles, { features } from './styles';

export default function About() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* About Card */}
      <View style={styles.card}>
        <View style={styles.headerContainer}>
          <Text style={styles.heading}>About Budget Buddy</Text>
          <Text style={styles.subtitle}>Your personal spending companion</Text>
        </View>
        
        <View style={styles.textContainer}>
          <Text style={styles.paragraph}>
            Budget Buddy is a simple yet powerful tool designed to help you take control 
            of your personal finances. 
          </Text>
          
          <Text style={styles.paragraph}>
            Whether you're saving for a goal, trying to reduce unnecessary spending, or 
            simply want to understand where your money goes, Budget Buddy makes it easy 
            to stay on top of your finances.
          </Text>
        </View>
      </View>

      {/* Why Track Card */}
      <View style={styles.card}>
        <Text style={styles.heading}>Why Track Your Spending?</Text>
        
        <View style={styles.featuresContainer}>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureRow}>
              <View style={[styles.iconContainer, { backgroundColor: feature.color }]}>
                <MaterialIcons 
                  name={feature.icon} 
                  size={24} 
                  color="white"
                />
              </View>
              <View style={styles.featureTextContainer}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Built With Card */}
      <View style={styles.card}>
        <Text style={styles.heading}>Built With Care</Text>
        
        <Text style={styles.paragraph}>
          chambarul ahsdbhasbdhabshdbashdbhasbd
        </Text>
        
        <View style={styles.divider} />
        
        <View style={styles.footer}>
          <View style={styles.footerRow}>
            <Text>Created With</Text>
            <MaterialIcons 
              name="favorite" 
              size={16} 
              color="#EF4444" // red500
            />
            <Text> using React Native & JavaScript</Text>
          </View>
          <Text style={styles.version}>
            Version 1.0.0 • {new Date().getFullYear()}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}