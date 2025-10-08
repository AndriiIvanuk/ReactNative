import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Header from './Header'
import Form from './Form'
import ListItem from './ListItem';

const list = [{
    title: "Work",
    done: true,
    id: 2,
},
{
    title: "Sport",
    done: false,
    id: 1,
},
{
    title: "Shopping",
    done: true,
    id: 3,
},
];

export default function ToDoList() {
  const [tasks, setTasks] = useState(list);
    
  const addTask = (title) => { 
    setTasks([...tasks, {title, id: Date.now()}])
  }

  const toggleDone = (id) =>{
    const editedTask = tasks.map(item=> {
      if (item.id === id) {
        return{...item, done:!item.done}
      }
      return item;
    });
    setTasks(editedTask)
  }

  return (
    <View style={{flex: 1}}>
      <Header/>
      <Form addTask={addTask}/>
      <FlatList
       data={tasks} 
       renderItem={({item}) => <ListItem item={toggleDone}/>}/>
    </View>
  )
}

const styles = StyleSheet.create({})