import { 
  View , 
  TextInput, 
  Button, 
  StyleSheet,
  Modal,
  Image
} from "react-native";
import { useState } from 'react';


function GoalInput(props){
    const [enteredGoalText, setEnteredGoalText] = useState('');
    function goalInputHandler(enteredText) {
  setEnteredGoalText(enteredText);
}
function addGoalHandler() {
  props.onAddGoal(enteredGoalText);
  setEnteredGoalText('');
}
      return(
        <Modal visible={props.visible} animationType="slide">
          <View style={styles.inputSection}>
        <Image source={require('../assets/images/download.jpeg')} style={styles.image}/>
        <TextInput style={styles.input}
         placeholder="Your course goal" 
         onChangeText={goalInputHandler}
         value={enteredGoalText} />
         <View style={styles.buttonContainer}>
             <View style={styles.button}>
              <Button title="Add Goal" onPress={addGoalHandler} color="#2f1814ff"/>
             </View>
             <View style={styles.button}>
              <Button title="Cancel" onPress={props.onCancel} color="#5f89ecff" />
             </View>
         </View>
      </View>
        </Modal>
      );
}

export default GoalInput;

const styles = StyleSheet.create({
    inputSection: {
    flex: 1,              
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#cf6b6bff',
    gap: 10,       
  },
  input: {
    borderColor: '#333',
    borderWidth: 1,
    backgroundColor: '#fbf9f9ff',
    padding: 12,
    borderRadius: 6,
    width: '80%',
  },
  buttonContainer: {
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    width: '30%',
    marginHorizontal: 8,
  },
  image: {
    width: 100,
    height: 100,
    margin: 20
  },

  });