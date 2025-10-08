import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

export default function about() {
  return (
    <View style={styles.container}>
      <Text style={styles.tittle}>About</Text>
      <Link href="/">Home page</Link>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        alignItems: 'center',
        justifyContent: 'center',
    },
    tittle:
    {
        fontSize: 30,
    },
    link: {
        fontSize: 20,
        color: "dodgerblue",
        borderBottomLeftRadius: 1,
    },
})