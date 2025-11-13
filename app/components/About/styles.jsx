import { StyleSheet } from 'react-native';

export const features = [
  {
    icon: 'track-changes',
    title: 'Reach Your Goals',
    description: 'Understanding your spending helps you allocate money toward what matters most.',
    color: '#10B981', // emerald500
  },
  {
    icon: 'trending-up',
    title: 'Identify Patterns',
    description: 'See where you spend the most and make informed decisions about your budget.',
    color: '#3B82F6', // blue500
  },
  {
    icon: 'savings',
    title: 'Save More Money',
    description: 'Awareness of spending naturally leads to better financial decisions and increased savings.',
    color: '#8B5CF6', // purple500
  },
  {
    icon: 'insights',
    title: 'Gain Insights',
    description: 'Track trends over time and understand your financial habits better.',
    color: '#F97316', // orange500
  },
];

export default StyleSheet.create({
  container: {
    padding: 16,
  },
  card: {
    backgroundColor: 'white',
    padding: 24,
    borderRadius: 12,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  headerContainer: {
    marginBottom: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280', // gray500
  },
  textContainer: {
    gap: 12,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
  },
  featuresContainer: {
    marginTop: 24,
    gap: 16,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconContainer: {
    padding: 12,
    borderRadius: 12,
  },
  featureTextContainer: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  featureDescription: {
    fontSize: 14,
    color: '#4B5563', // gray600
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB', // gray200
    marginVertical: 16,
  },
  footer: {
    alignItems: 'center',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  version: {
    color: '#6B7280', // gray500
  },
});