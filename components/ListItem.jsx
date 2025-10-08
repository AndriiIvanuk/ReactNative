import { Button, Pressable, StyleSheet, Switch, Text, View } from 'react-native'
import React from 'react'
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

export default function ListItem({item, toggleDone}) {
  return (
    <View style={styles.main}>
      <Switch value={item.done} onValueChange={()=>toggleDone()}/>
      <Text>{{textDecrationLine: item.done ? "line-through" : "none"}}</Text>
      <Pressable style={({pressed})=> [
        style.button,
        pressed ? styles.buttonPressed : styles.buttonNormal,
      ]}>
        {({pressed}) => (
          <FontAwesome6 name="trash-can" size={24} color="black" />
        )}
        <Text>Видалити</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
    main: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,
        borderBottomWidth: 1,
        borderColor: '#ccc',
    },
    button: {
      padding: 10,
      width: 48,
      height: 48,
      borderRadius: 15,
      borderWidth: 2,
      borderColor: 'tomato',
      alignItems: 'center',
    },
    buttonNormal: {
      backgroundColor: "#eee",
  },
    buttonPressed: {
      backgroundColor: "tomato",
  },
})