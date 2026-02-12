import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import SingleSelectWithOther from '../components/SingleSelectWithOther';
import MultiSelectWithOther from '../components/MultiSelectWithOther';
import TextInputQuestion from '../components/TextInputQuestion';
import YesNoQuestion from '../components/YesNoQuestion';
import { redirectProfile } from '../config/utilities';
import { doc, query, updateDoc, collection,getDoc, getDocs, where } from "firebase/firestore";
import { auth, firestore } from "../config/firebaseConfig";

const SurveyScreen = ({ navigation, route }) => {
  const user = auth.currentUser;
  const [questions, setQuestions] = useState([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState(null);
  const { sid } = route.params

  useEffect(() => {
    redirectProfile({ navigation })
    const fetchData = async () => {
      const q = query(collection(firestore, "questions"), where("survey_name", "==", sid));
      const querySnapshot = await getDocs(q);
      let qs = []
      querySnapshot.forEach((d) => {
        qs.push(d.data())
      });
      setQuestions(qs)
    };

    fetchData();
  }, [])

  async function fetchAndUpdateScore(newScore) {
    // Reference to the user's document
    const userDocRef = doc(firestore, "users", user.uid);

    try {
      // Fetch the survey document
      const surveyDocRef = doc(firestore, "surveys", sid);
      const surveyDocSnap = await getDoc(surveyDocRef);

      if (surveyDocSnap.exists()) {
        // Fetch the point value from the survey document
        const surveyData = surveyDocSnap.data();
        const pointsToAdd = surveyData?.point; // Extract the 'point' field

        if (pointsToAdd !== undefined) {
          console.log("Fetched point value:", pointsToAdd);

          // Fetch the user's current document
          const userDocSnap = await getDoc(userDocRef);
          if (userDocSnap.exists()) {
            // Fetch the current score from the user's document
            const userData = userDocSnap.data();
            const currentScore = userData?.score || 0; // Default to 0 if score is not defined

            // Calculate the new score
            const newScore = currentScore + pointsToAdd;

            // Update the user's score
            await updateDoc(userDocRef, {
              score: newScore
            });

            console.log("User's score updated successfully to:", newScore);
          } else {
            console.log("No such user document!");
          }
        } else {
          console.log("No point field found in the survey document");
        }
      } else {
        console.log("No such survey document!");
      }
    } catch (error) {
      console.error("Error fetching or updating score: ", error);
    }
  }

  const handleNext = async (answer) => {
    console.log(questions[currentQuestionIndex].order, answer);

    setAnswers({ ...answers, [questions[currentQuestionIndex].order]: answer });
    console.log("Answers:", answers);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      console.log('Survey completed', answers);
      const q = query(
        collection(firestore, "user_surveys"),
        where("uid", "==", user.uid),
        where("sid", "==", sid)
      );

      try {
        // Execute the query
        const querySnapshot = await getDocs(q);

        // Loop through the documents returned by the query
        querySnapshot.forEach(async (docSnapshot) => {
          // Update the 'done' field to true
          await updateDoc(docSnapshot.ref, {
            done: true
          });
          console.log(`Survey with sid ${sid} marked as done!`);
          fetchAndUpdateScore();
        });

        // Check if no documents were found
        if (querySnapshot.empty) {
          console.log(`No surveys found for uid ${uid} and sid ${sid}`);
        }
      } catch (error) {
        console.error("Error updating document: ", error);
      }
      navigation.navigate('Güncel Anketlerim')
    }
  };

  const renderQuestion = () => {
    const currentQuestion = questions[currentQuestionIndex];
    switch (currentQuestion.type) {
      case 'single_choice':
        return (
          <SingleSelectWithOther
            question={currentQuestion.question}
            options={currentQuestion.options}
            onNext={handleNext}
          />
        );
      case 'multiple_choice':
        return (
          <MultiSelectWithOther
            question={currentQuestion.question}
            options={currentQuestion.options}
            onNext={handleNext}
          />
        );
      case 'text':
        return (
          <TextInputQuestion
            question={currentQuestion.question}
            onNext={handleNext}
          />
        );
      case 'yes_no':
        return (
          <YesNoQuestion
            question={currentQuestion.question}
            onNext={handleNext}
          />
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {questions && questions.length > 0 ? <ScrollView>{renderQuestion()}</ScrollView> : <Text>Bu ankete henüz soru atanmamıştır, daha sonra tekrar kontrol ediniz.</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
});

export default SurveyScreen;
