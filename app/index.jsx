import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import {Link} from 'expo-router'

export default function index() {
  return (
    <View style={styles.container}>
      <Text style={styles.tittle}>Home</Text>
      <Link href="/about">About Page</Link>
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
})