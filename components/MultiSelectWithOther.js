import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button } from 'react-native';
import { CheckBox } from 'react-native-elements';

const MultiSelectWithOther = ({ question, options, onNext }) => {
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [otherValue, setOtherValue] = useState('');

  const handleMultiSelect = (option) => {
    setSelectedOptions((prev) => {
      if (prev.includes(option)) {
        return prev.filter(item => item !== option);
      } else {
        return [...prev, option];
      }
    });
  };

  const handleSubmit = () => {
    const answer = selectedOptions.includes('Diğer (lütfen belirtiniz)') ? [...selectedOptions.filter(opt => opt !== 'Diğer (lütfen belirtiniz)'), otherValue] : selectedOptions;
    if (answer) {
      setOtherValue('')
      setSelectedOptions([])
      onNext(answer);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{question}</Text>
      {options.map((option) => (
        <CheckBox
          key={option}
          title={option}
          checked={selectedOptions.includes(option)}
          onPress={() => handleMultiSelect(option)}
        />
      ))}
      {selectedOptions.includes('Diğer (lütfen belirtiniz)') && (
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
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
  },
});

export default MultiSelectWithOther;
