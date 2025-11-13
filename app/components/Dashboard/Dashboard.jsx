import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import styles, { categoryConfig } from './styles';

export default function Dashboard({ expenses = [], weeklyBudget = 500 }) {
  // Calculate this week's expenses (last 7 days)
  const today = new Date();
  today.setHours(23, 59, 59, 999); // End of today
  
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 7);
  sevenDaysAgo.setHours(0, 0, 0, 0); // Start of 7 days ago

  const weeklyExpenses = expenses.filter(expense => {
    const expenseDate = new Date(expense.date);
    return expenseDate >= sevenDaysAgo && expenseDate <= today;
  });

  const totalSpent = weeklyExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const remaining = weeklyBudget - totalSpent;
  const percentageUsed = weeklyBudget > 0 ? (totalSpent / weeklyBudget) * 100 : 0;

  // Category breakdown
  const categoryTotals = weeklyExpenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});

  const topCategories = Object.entries(categoryTotals)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Summary Cards */}
        <View style={styles.row}>
          <View style={[styles.card, styles.cardHalf]}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Total Spent</Text>
              <MaterialIcons 
                name="trending-up" 
                size={20} 
                color="#10b981" 
                style={styles.iconGreen}
              />
            </View>
            <Text style={styles.amountGreen}>
              ${totalSpent.toFixed(2)}
            </Text>
            <Text style={styles.cardSubtitle}>
              {weeklyExpenses.length} transaction{weeklyExpenses.length !== 1 ? 's' : ''} in 7 days
            </Text>
          </View>

          <View style={[styles.card, styles.cardHalf]}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Remaining</Text>
              <MaterialIcons 
                name={remaining >= 0 ? "trending-down" : "warning"} 
                size={20} 
                style={remaining >= 0 ? styles.iconGreen : styles.iconRed}
              />
            </View>
            <Text style={remaining >= 0 ? styles.amountGreen : styles.amountRed}>
              ${Math.abs(remaining).toFixed(2)}
            </Text>
            <Text style={styles.cardSubtitle}>
              {remaining >= 0 ? 'Left to spend' : 'Over budget'}
            </Text>
          </View>
        </View>

        {/* Budget Progress */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Budget Progress
          </Text>
          <Text style={styles.cardSubtitle}>
            ${totalSpent.toFixed(2)} of ${weeklyBudget.toFixed(2)} weekly budget
          </Text>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { 
                  width: `${Math.min(percentageUsed, 100)}%`,
                  backgroundColor: percentageUsed > 90 ? '#ef4444' : '#10b981'
                }
              ]} 
            />
          </View>
          <Text style={styles.progressText}>
            {percentageUsed.toFixed(1)}% of budget used
          </Text>
        </View>

        {/* Top Categories */}
        {topCategories.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Top Spending Categories
            </Text>
            <Text style={styles.cardSubtitle}>
              This week's breakdown
            </Text>
            <View style={styles.categoryList}>
              {topCategories.map(([category, amount], index) => (
                <View key={category} style={styles.categoryItem}>
                  <View style={styles.categoryLeft}>
                    <MaterialIcons 
                      name={categoryConfig[category]?.icon || "attach-money"}
                      size={20}
                      color={categoryConfig[category]?.color || "#64748b"}
                      style={styles.categoryIcon}
                    />
                    <Text style={styles.categoryName}>{category}</Text>
                  </View>
                  <Text style={styles.categoryAmount}>
                    ${amount.toFixed(2)}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
}