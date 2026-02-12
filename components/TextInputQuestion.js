import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button } from 'react-native';

const TextInputQuestion = ({ question, onNext }) => {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    const answer = value
    if (answer) {
      setValue(null)
      onNext(answer);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{question}</Text>
      <TextInput
        style={styles.input}
        placeholder="Your answer"
        value={value}
        onChangeText={setValue}
      />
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

export default TextInputQuestion;
