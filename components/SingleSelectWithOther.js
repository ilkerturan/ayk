import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Button } from 'react-native';

const SingleSelectWithOther = ({ question, options, onNext }) => {
  const [selectedOption, setSelectedOption] = useState('');
  const [otherValue, setOtherValue] = useState('');

  const handleSubmit = () => {
    const answer = selectedOption === 'Diğer (lütfen belirtiniz)' ? otherValue : selectedOption;
    if (answer) {
      setOtherValue('')
      setSelectedOption('')
      onNext(answer);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{question}</Text>
      {options.map((option) => (
        <TouchableOpacity key={option} onPress={() => setSelectedOption(option)}>
          <Text style={selectedOption === option ? styles.selectedOption : styles.option}>{option}</Text>
        </TouchableOpacity>
      ))}
      {selectedOption === 'Diğer (lütfen belirtiniz)' && (
        <TextInput
          style={styles.input}
          placeholder="Lütfen belirtiniz"
          value={otherValue}
          onChangeText={setOtherValue}
        />
      )}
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
  option: {
    padding: 10,
    fontSize: 16,
    color: '#000',
  },
  selectedOption: {
    padding: 10,
    fontSize: 16,
    color: '#fff',
    backgroundColor: '#007bff',
  },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
  },
});

export default SingleSelectWithOther;
