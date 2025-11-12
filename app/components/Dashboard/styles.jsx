import { StyleSheet } from "react-native";

const categoryConfig = {
  Food: { 
    color: '#EA580C', // orange600
    icon: 'restaurant'
  },
  Transport: { 
    color: '#2563EB', // blue600
    icon: 'directions-car'
  },
  Entertainment: { 
    color: '#9333EA', // purple600
    icon: 'tv'
  },
  Shopping: { 
    color: '#DB2777', // pink600
    icon: 'shopping-bag'
  },
};

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 12,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  cardHalf: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  iconRed: {
    fontSize: 18,
  },
  iconGreen: {
    fontSize: 18,
  },
  amountGreen: {
    fontSize: 28,
    fontWeight: '700',
    color: '#10b981',
    marginVertical: 4,
  },
  amountRed: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ef4444',
    marginVertical: 4,
  },
  progressBar: {
    height: 12,
    backgroundColor: '#e2e8f0',
    borderRadius: 6,
    marginTop: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#10b981',
    borderRadius: 6,
  },
  progressText: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 8,
  },
  categoryList: {
    marginTop: 12,
  },
  categoryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  categoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryIcon: {
    fontSize: 16,
  },
  categoryName: {
    fontSize: 14,
    color: '#475569',
  },
  categoryAmount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
  },
});

export { categoryConfig };