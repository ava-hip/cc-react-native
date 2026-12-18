import { Pressable, StyleSheet, Text } from 'react-native'
import { useNavigation } from '@react-navigation/native'

const FormationCard = ({formation}) => {
  const navigation = useNavigation()

  return (
    <Pressable onPress={() => navigation.navigate('FormationDetail', { slug: formation.slug })}>
      <Text>FormationCard</Text>
    </Pressable>
  )
}

export default FormationCard

const styles = StyleSheet.create({

})