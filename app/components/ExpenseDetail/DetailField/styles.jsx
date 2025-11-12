import { StyleSheet } from 'react-native';

export const getColorFromToken = (token) => {
  switch(token) {
    case 'emerald100': return '#D1FAE5';
    case 'emerald600': return '#059669';
    case 'blue100': return '#DBEAFE';
    case 'blue600': return '#2563EB';
    case 'purple100': return '#F3E8FF';
    case 'purple600': return '#9333EA';
    case 'gray100': return '#F3F4F6';
    case 'gray600': return '#4B5563';
    default: return token;
  }
};

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconContainer: {
    padding: 12,
    borderRadius: 12,
  },
  content: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    color: '#6B7280', // gray500
  },
});