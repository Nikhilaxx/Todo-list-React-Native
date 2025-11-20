import { StyleSheet, Text, Pressable } from "react-native";

function GoalItem(props) {
  return (
    <Pressable
      android_ripple={{ color: '#fde50fff' }}
      onPress={props.onDeleteItem.bind(this, props.id)}
      style={({ pressed }) => [
        styles.goalItem,
        pressed && styles.pressedItem,
      ]}
    >
      <Text style={styles.goalText}>{props.text}</Text>
    </Pressable>
  );
}

export default GoalItem;

const styles = StyleSheet.create({
  goalItem: {
    marginVertical: 8,
    backgroundColor: '#7d0a0aff',
    borderRadius: 6,
    overflow: 'hidden',    // needed for ripple to show correctly
  },
  goalText: {
    color: 'white',
    padding: 10,
  },
  pressedItem: {
    opacity: 0.5,
  },
});
