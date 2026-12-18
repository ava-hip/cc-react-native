import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'

const FormationCard = ({slug}) => {
  const navigation = useNavigation()

  return (
    <Pressable onPress={() => navigation.navigate('FormationDetail')}>
      <Text>FormationCard</Text>
    </Pressable>
  )
}

export default FormationCard

const styles = StyleSheet.create({

})