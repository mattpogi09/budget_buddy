import { StyleSheet } from "react-native";

const categoryConfig = {
  Food: { 
    color: '#EA580C', // orange600
    bgColor: '#FFEDD5', // orange100
    icon: 'restaurant'
  },
  Transport: { 
    color: '#2563EB', // blue600
    bgColor: '#DBEAFE', // blue100
    icon: 'directions-car'
  },
  Entertainment: { 
    color: '#9333EA', // purple600
    bgColor: '#F3E8FF', // purple100
    icon: 'tv'
  },
  Shopping: { 
    color: '#DB2777', // pink600
    bgColor: '#FCE7F3', // pink100
    icon: 'shopping-bag'
  },
};

export default StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 18,
    color: '#64748b',
  },
  content: {
    padding: 20,
  },
  section: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  sectionIcon: {
    fontSize: 20,
  },
  sectionContent: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 4,
  },
  value: {
    fontSize: 14,
    color: '#1e293b',
    fontWeight: '500',
  },
  amountValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#10b981',
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 6,
    marginTop: 4,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  notes: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  separator: {
    height: 1,
    backgroundColor: '#e2e8f0',
    marginVertical: 8,
  },
});

export { categoryConfig };