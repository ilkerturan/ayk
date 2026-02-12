import React, { useCallback, useEffect, useState } from 'react';
import {
    View,
    Text,
    ImageBackground,
    Image,
    TouchableOpacity,
} from 'react-native';
import {
    DrawerContentScrollView,
    DrawerItemList,
} from '@react-navigation/drawer';
import { auth, firestore } from '../config/firebaseConfig';
import { doc, setDoc, getDoc } from "firebase/firestore";
import * as Updates from 'expo-updates';
import { useFocusEffect } from '@react-navigation/native';



const DrawerComponent = props => {
    const restartApp = async () => {
        try {
          await Updates.reloadAsync();
        } catch (e) {
          // Handle or log error
          console.log(e);
        }
      };
    const [fullName, setFullName] = useState('');
    const [acc, setAcc] = useState({})
    const user = auth.currentUser;

    const fetchData = async () => {
        const docRef = doc(firestore, "users", user.uid);
        const docSnap = await getDoc(docRef);
        const data = docSnap.data(); // Fetch your data here
        if (data && data.firstname && data.lastName) {
            setFullName(data.firstname + " " + data.lastName);
        }else{
            setFullName(user.email)
        }
        setAcc(data)
    };

    useFocusEffect(
        useCallback(() => {
          fetchData()
        }, [])
      );

    useEffect(() => {
        // Replace the following with actual data fetching code
        fetchData();
    }, []);
    return (
        <View style={{ flex: 1 }}>
            <DrawerContentScrollView
                {...props}
                contentContainerStyle={{ backgroundColor: '#ffffff' }}>
                <ImageBackground
                    source={require('../assets/bg.png')}
                    style={{ padding: 10 }}>
                    <Image
                        source={require('../assets/icon.png')}
                        style={{ height: 150, width: 150 }}
                    />
                    <TouchableOpacity onPress={() => { props.navigation.navigate('Profil Ayarlarım') }} style={{ paddingVertical: 15 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Text
                                style={{
                                    color: '#fff',
                                    marginRight: 5,
                                    fontSize: 18,
                                    fontWeight: 'bold'
                                }}>
                                {fullName} (Düzenle)
                            </Text>
                        </View>
                    </TouchableOpacity>
                    <View style={{ flexDirection: 'row' }}>
                        <Text
                            style={{
                                color: '#fff',
                                marginRight: 5,
                                fontSize: 18,
                            }}>
                            {acc && acc.score ? acc.score : 0} Puan
                        </Text>
                    </View>
                </ImageBackground>
                <View style={{ flex: 1, backgroundColor: '#fff', paddingTop: 10 }}>
                    <DrawerItemList {...props} />
                </View>
                <View style={{ padding: 20, borderTopWidth: 1, borderTopColor: '#ccc' }}>
                    <TouchableOpacity onPress={() => { props.navigation.navigate('Kullanım Kuşulları') }} style={{ paddingVertical: 15 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Text
                                style={{
                                    fontSize: 12,
                                    marginLeft: 5,
                                }}>
                                Kullanım Koşulları
                            </Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => { props.navigation.navigate('Gizlilik Politikası') }} style={{ paddingVertical: 15 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Text
                                style={{
                                    fontSize: 12,
                                    marginLeft: 5,
                                }}>
                                Gizlilik Politikası
                            </Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => { props.navigation.navigate('Aydınlatma Metni') }} style={{ paddingVertical: 15 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Text
                                style={{
                                    fontSize: 12,
                                    marginLeft: 5,
                                }}>
                                Aydınlatma Metni
                            </Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => { props.navigation.navigate('Açık Rıza Metni (KVKK)') }} style={{ paddingVertical: 15 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Text
                                style={{
                                    fontSize: 12,
                                    marginLeft: 5,
                                }}>
                                Açık Rıza Metni (KVKK)
                            </Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={async () => {auth.signOut();await restartApp();}} style={{ paddingVertical: 15 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Text
                                style={{
                                    fontSize: 12,
                                    marginLeft: 5,
                                }}>
                                Çıkış yap
                            </Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </DrawerContentScrollView>

        </View>
    );
};

export default DrawerComponent;