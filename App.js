import { useState } from 'react';
import { StyleSheet, View, Button, TextInput,FlatList} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import GoalItem from './components/GoalItem';
import GoalInput from './components/GoalInput';
export default function App() {
  const [modalIsVisible, setModalIsVisible] = useState(false);
  const [courseGoals, setCourseGoals] = useState([]);

function startAddGoalHandler(){
  setModalIsVisible(true);
}
function endAddGoalHandler(){
  setModalIsVisible(false);
}

function addGoalHandler(enteredGoalText) {
  setCourseGoals(currentGoals =>
     [...currentGoals,
       {
        text:enteredGoalText,
        id:Math.random().toString()
       }
      ]);
  endAddGoalHandler();
}
function deleteGoalHandler(id){
  setCourseGoals(currentGoals => {
    return currentGoals.filter((goal) => goal.id !== id);
  });
}

  return (
    <>
    <StatusBar style="light" />
    <View style={styles.container}>
      <View style={{ marginTop: 20 }}>
  <Button 
    title="Add New Goal"
    color="#9c0b0bff"
    onPress={startAddGoalHandler}
  />
</View>

      <GoalInput visible={modalIsVisible} onAddGoal={addGoalHandler} onCancel={endAddGoalHandler} />
      <View style={styles.goalsSection}>
        <FlatList
        data={courseGoals}
        renderItem={({item}) => {
          return (
            <GoalItem 
          text={item.text}
          id={item.id}
          onDeleteItem={deleteGoalHandler}
          />
          );
        }}
        style={{flex:1}}
        contentContainerStyle={{paddingBottom:30}}
        keyExtractor={(item,index)=>{
          return item.id;
        }}
        />
      </View>

    </View>
     </>
  );
 
}

const styles = StyleSheet.create({
  container: {
    flex: 1,          
    paddingTop: 50,
    paddingHorizontal: 16,
    backgroundColor: '#cf6b6bff',
  },


  goalsSection: {
    flex:1,                        
    paddingTop: 20,
  },
});
