import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Header() {
  return (
    <View style={styles.main}>
      <Text style={styles.text}>Список справ</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    main: {
        marginBottom: 30,
        padding: 10,
        backgroundColor: 'pink',
    },
    text: {
        fontSize: 30,
        textAlign: 'center',
        color: "#fff",
    },
})