import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const FormationCard = ({navigation, slug}) => {
  return (
    <Pressable onPress={() => navigation.navigate('FormationDetail')}>
      <Text>FormationCard</Text>
    </Pressable>
  )
}

export default FormationCard

const styles = StyleSheet.create({

})