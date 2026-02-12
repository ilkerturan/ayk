import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { redirectProfile } from '../config/utilities';
import { doc, query, getDoc, collection, getDocs, where } from "firebase/firestore";
import { auth, firestore } from "../config/firebaseConfig";
import { useFocusEffect } from '@react-navigation/native';

const SurveyCard = ({ s, nav }) => {
  console.log(s.detail);
  return (
    <TouchableOpacity
      onPress={() => nav.navigate('Anket', { sid: s.detail.sid })}
      style={styles.cardContainer}
    >
      <View style={styles.cardContent}>
        <Text style={styles.title}>{s.detail.title}</Text>
        <Text style={styles.point}>{s.detail.point} puan</Text>
      </View>
      <Image source={require('../assets/go_survey.png')} style={{ width: 48, height: 48 }} />
    </TouchableOpacity>
  );
}

const HomeScreen = ({ navigation }) => {
  const user = auth.currentUser;
  const [surveys, setSurveys] = useState([])

  const fetchData = async () => {
    setSurveys([])
    const q = query(collection(firestore, "user_surveys"), where("uid", "==", user.uid), where("done", "==", false));
    const querySnapshot = await getDocs(q);
    let s = []
    querySnapshot.forEach(async (d) => {
      const docRef = doc(firestore, "surveys", d.data().sid);
      const docSnap = await getDoc(docRef);
      const data = docSnap.data(); // Fetch your data here
      if (data) {
        addSurvey({ survey_id: d.id, detail: { ...data, sid: docSnap.id } })
      }
    });
  };

  const addSurvey = (survey) => {
    if (surveys.filter(x => x.survey_id == survey.survey_id).length == 0) {
      setSurveys([...surveys, survey])
    }
  }

  useFocusEffect(
    useCallback(() => {
      redirectProfile({ navigation })
      fetchData()
    }, [])
  );

  useEffect(() => {
    redirectProfile({ navigation })
    fetchData();
  }, [])
  return (
    <View style={styles.container}>
      {surveys && surveys.length > 0 ? <FlatList style={{ width: "90%", flex: 1 }} data={surveys} renderItem={({ item }) => <SurveyCard key={item.survey_id} s={item} nav={navigation} />} /> : <Text>Güncel Anketiniz Bulunmamaktadır.</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContainer: {
    flexDirection: "row",
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    marginVertical: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    justifyContent: "space-between"
  },
  cardContent: {
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  point: {
    fontSize: 16,
    color: '#666',
  }
});

export default HomeScreen;
