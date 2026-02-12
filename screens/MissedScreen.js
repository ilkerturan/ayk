import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { redirectProfile } from '../config/utilities';

const MissedScreen = ({ navigation }) => {
  useEffect(() => {
    redirectProfile({navigation})
  }, [])
  return (
    <View style={styles.container}>
      <Text>Kaçırdığınız bir anket bulunmamaktadır.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default MissedScreen;
