import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useEffect } from 'react'
import useFormationDetail from '../hook/useFormationDetail';
import ErrorState from '../component/ErrorState';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';
import stripHtml from '../utils/stripHtml';
import HeroIllustration from '../component/HeroIllustration';


const FormationDetailScreen = ({ route }) => {
  const { isIdle, isLoading, isError, formation, fetchFormation } = useFormationDetail();
  const insets = useSafeAreaInsets();
  const { slug } = route.params


  useEffect(() => {
    fetchFormation(slug)
  }, [slug])

  if (isIdle || isLoading) return <ActivityIndicator />;
  if (isError) return <ErrorState onRetry={() => fetchFormation(slug)} />;


  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.hero}>
          <HeroIllustration style={styles.heroIllustration} />
          <View style={styles.heroContent}>
            <View style={styles.iconContainer}>
              <Ionicons name='school-outline' size={24} color={colors.onPrimary}/>
            </View>
            <Text style={styles.category}>Formation</Text>
            <Text style={styles.title}>{formation.title}</Text>
            <Text style={styles.description} numberOfLines={2}>{stripHtml(formation.description)}</Text>
          </View>
        </View>

        <View style={styles.cardsContainer}>
          <View style={styles.card}>
            <Ionicons name="time-outline" size={24} color={colors.text} />            
            <View style={styles.cardValueContainer}>
              <Text style={styles.cardLabel}>Durée</Text>
              <Text style={styles.cardValue}>{formation.duration} jours</Text>
            </View>
          </View>
          <View style={styles.card}>
            <Ionicons name="pricetag-outline" size={24} color={colors.text} />
            <View style={styles.cardValueContainer}>
              <Text style={styles.cardLabel}>A partir de</Text>
              <Text style={styles.cardValue}>{formation.standardPrice} €</Text>
            </View>
          </View>
        </View>

        <View style={styles.blocContainer}>
          <Text style={styles.blocTitle}>A propos</Text>
          <Text style={styles.blocText}>{stripHtml(formation.description)}</Text>
        </View>

        <View style={styles.blocContainer}>
          <Text style={styles.blocTitle}>Objectifs pédagogiques</Text>
          <Text style={styles.blocText}>{stripHtml(formation.objectives)}</Text>
        </View>

        <View style={styles.blocContainer}>
          <Text style={styles.blocTitle}>Prérequis</Text>
          <Text style={styles.blocText}>{stripHtml(formation.prerequisites)}</Text>
        </View>
      </ScrollView>

      <View style={[styles.ctaContainer, { paddingBottom: insets.bottom + 15 }]}>
        <Pressable style={styles.ctaButton}>
          <Text style={styles.ctaText}>Demander un devis</Text>
          <Ionicons name="arrow-forward" size={24} color={colors.onPrimary}/>
        </Pressable>
      </View>

    </View>
  )
}

export default FormationDetailScreen

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  scrollContent: {
    padding: 25,
    gap: 15
  },
  hero: {
    backgroundColor: colors.heroBg,
    padding: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  heroIllustration: {
    position: 'absolute',
    top: 20,
    right: 16,
  },
  heroContent: {
    paddingRight: 90,
    gap: 10
  },
  iconContainer: {
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 16
  },
  category: {
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: colors.primary
  },
  title: {
    fontSize: 28,
    fontWeight: 800,
    color: colors.onDark
  },
  description: {
    color: colors.onDarkMuted
  },
  cardsContainer: {
    flexDirection: 'row',
    gap: 12
  },
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  cardLabel: {
    color: colors.textMuted
  },
  cardValueContainer: {
    gap: 5
  },
  cardValue: {
    color: colors.text,
    fontWeight: 800
  },
  blocContainer: {
    gap: 5
  },
  blocTitle : {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text
  },
  blocText: {
    fontSize: 15,
    color: colors.textMuted
  },
  ctaContainer: {
    padding: 20,
  },
  ctaButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: colors.primary,
    borderRadius: 16,
  },
  ctaText: {
    color: colors.onPrimary,
    fontSize: 15,
    fontWeight: 'bold'
  }
})