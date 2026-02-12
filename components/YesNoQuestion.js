import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Button } from 'react-native';

const YesNoQuestion = ({ question, onNext }) => {
  const [value, setValue] = useState(null);

  const handleSubmit = () => {
    const answer = value
    if (answer!=null) {
      setValue(null)
      onNext(answer);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{question}</Text>
      <View style={styles.yesNoContainer}>
        <TouchableOpacity onPress={() => setValue(true)} style={value === true ? styles.selectedYesNo : styles.yesNo}>
          <Text>Evet</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setValue(false)} style={value === false ? styles.selectedYesNo : styles.yesNo}>
          <Text>Hayır</Text>
        </TouchableOpacity>
      </View>
      <Button title="Sonraki" onPress={handleSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  question: {
    fontSize: 18,
    marginVertical: 10,
  },
  yesNoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical:10
  },
  yesNo: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  selectedYesNo: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#007bff',
    backgroundColor: '#007bff',
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 5,
  },
});

export default YesNoQuestion;
