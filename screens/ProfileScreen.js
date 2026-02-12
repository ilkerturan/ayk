import React, { useState, useEffect } from 'react';
import { View, Text, Linking, StyleSheet, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Button, Input } from 'react-native-elements';
import citiesData from '../assets/cities.json'; // Import the JSON data
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, firestore } from "../config/firebaseConfig";
import Toast from 'react-native-toast-message';
import { TouchableOpacity } from 'react-native-gesture-handler';


const ProfileScreen = ({ navigation }) => {
  const user = auth.currentUser;
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [tckno, setTCKNO] = useState('');
  const [city, setCity] = useState('');
  const [district, setDistrict] = useState('');
  const [cityList, setCityList] = useState(Object.keys(citiesData)); // Extract city names from the JSON
  const [districtList, setDistrictList] = useState([]); // Extract city names from the JSON

  useEffect(() => {
    // Replace the following with actual data fetching code
    const fetchData = async () => {
      const docRef = doc(firestore, "users", user.uid);
      const docSnap = await getDoc(docRef);
      const data = docSnap.data(); // Fetch your data here
      if (data) {
        setFirstName(data.firstname);
        setLastName(data.lastName);
        setPhoneNumber(data.phoneNumber);
        setTCKNO(data.tckno);
        setCity(data.city);
        setDistrictList(citiesData[data.city]);
        setDistrict(data.district);
      }
    };

    fetchData();
  }, []);

  const handleSubmit = async () => {
    console.log(user.uid);
    if (user) {
      await setDoc(doc(firestore, "users", user.uid), {
        firstname: firstName,
        lastName: lastName,
        phoneNumber: phoneNumber,
        tckno: tckno,
        city: city,
        district: district
      });
      Toast.show({
        type: 'success',
        text1: 'Bilgileriniz güncellenmiştir',
        position: 'bottom',
        visibilityTime:2000
      });
      setTimeout(() => {
        navigation.navigate('Güncel Anketlerim');
      }, 1000);
    } else {
      // No user is signed in.
    }

  };

  return (
    <View style={styles.container}>
      <ScrollView style={{ width: '100%',marginVertical:20 }}>
        <Input
          placeholder="Ad"
          value={firstName}
          onChangeText={(text) => setFirstName(text)}
        />
        <Input
          placeholder="Soyad"
          value={lastName}
          onChangeText={(text) => setLastName(text)}
        />
        <Input
          placeholder="Telefon Numarası"
          value={phoneNumber}
          onChangeText={(text) => setPhoneNumber(text)}
          keyboardType="phone-pad"
        />
        <Input
          placeholder="TCKNO"
          value={tckno}
          onChangeText={(text) => setTCKNO(text)}
          keyboardType="numeric"
        />
        <Picker
          selectedValue={city}
          onValueChange={(itemValue, itemIndex) => {
            setCity(itemValue);
            // Update the district list when a city is selected
            const selectedCity = citiesData[itemValue] || [];
            setDistrict('');
            setDistrictList(selectedCity);
          }}
        >
          <Picker.Item label="Şehir Seçin" value="" />
          {cityList.map((cityName) => (
            <Picker.Item key={cityName} label={cityName} value={cityName} />
          ))}
        </Picker>
        <Picker
          selectedValue={district}
          onValueChange={(itemValue, itemIndex) => setDistrict(itemValue)}
        >
          <Picker.Item label="İlçe Seçin" value="" />
           {districtList.map((districtName) => (
            <Picker.Item key={districtName} label={districtName} value={districtName} />
          ))}
        </Picker>
        <Button title="Gönder" onPress={handleSubmit} />
        <TouchableOpacity style={{marginVertical:15}} onPress={()=>Linking.openURL('https://anketyapkazan.com/hesap-silme/').catch(err => console.error("Couldn't load page", err))}>
          <Text style={{textAlign:'center', color:'blue'}}>Hesabınızı Silin</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15
  },
});
export default ProfileScreen;

