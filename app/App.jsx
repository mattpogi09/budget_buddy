import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Dashboard from './components/Dashboard/Dashboard';
import Expenses from './components/Expenses/Expenses';
import About from './components/About/About';
import initialExpenses from './initialExpenses';
import styles from './styles';

export default function App() {
  const [expenses, setExpenses] = useState(initialExpenses);
  const [activeTab, setActiveTab] = useState('dashboard');
  const weeklyBudget = 500;

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
      date: expense.date || new Date().toISOString().split('T')[0],
    };
    setExpenses([newExpense, ...expenses]);
    console.log('Added expense:', newExpense);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
    console.log('Deleted expense:', id);
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'expenses', label: 'Expenses', icon: 'account-balance-wallet' },
    { id: 'about', label: 'About', icon: 'info' },
  ];

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
        
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <MaterialCommunityIcons 
              name="briefcase" 
              size={32} 
              color="#10b981" 
              style={styles.headerIcon}
            />
            <View>
              <Text style={styles.headerTitle}>Budget Buddy</Text>
              <Text style={styles.headerSubtitle}>Take control of your spending</Text>
            </View>
          </View>
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          {activeTab === 'dashboard' && (
            <Dashboard expenses={expenses} weeklyBudget={weeklyBudget} />
          )}
          {activeTab === 'expenses' && (
            <Expenses expenses={expenses} addExpense={addExpense} deleteExpense={deleteExpense} />
          )}
          {activeTab === 'about' && <About />}
        </View>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={styles.navItem}
              onPress={() => setActiveTab(tab.id)}
            >
              <MaterialIcons
                name={tab.icon}
                size={24}
                color={activeTab === tab.id ? '#10b981' : '#94a3b8'}
                style={[
                  styles.navIcon,
                  activeTab === tab.id && styles.navIconActive
                ]}
              />
              <Text style={[
                styles.navLabel,
                activeTab === tab.id && styles.navLabelActive
              ]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}