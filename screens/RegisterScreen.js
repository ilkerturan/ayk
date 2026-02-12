import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from '../config/firebaseConfig';

const RegisterScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [repeatPassword, setRepeatPassword] = useState('');
    
    const handleRegister = () => {
        // Implement your registration logic here
        if (password === repeatPassword) {
            // Passwords match, proceed with registration
            // You can add your registration logic here
            createUserWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                    // Signed up 
                    const user = userCredential.user;
                    // ...
                    alert("Register Success!!!")
                    navigation.reset({
                        index: 0,
                        routes: [{ name: 'HomeDrawer' }],
                    });
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    // ..
                    alert(errorCode + ": " + errorMessage);
                });


        } else {
            // Passwords don't match, show an error or handle it accordingly
        }
    };

    const handleGoogleRegister = () => {
        // Implement Google registration logic here
        navigation.reset({
            index: 0,
            routes: [{ name: 'HomeDrawer' }],
        });
    };

    const navigateToLogin = () => {
        navigation.navigate('Login');
    };

    return (
        <View style={styles.container}>
            <Image source={require('../assets/splash.png')} style={styles.backgroundImage} />
            <View style={styles.card}>
                <Image source={require('../assets/logo.png')} style={styles.logo} />
                <Text style={styles.heading}>Kayıt Formu</Text>
                <TextInput
                    style={styles.input}
                    placeholder="E-Posta Adresiniz"
                    value={email}
                    onChangeText={(text) => setEmail(text)}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Parolanız"
                    secureTextEntry
                    value={password}
                    onChangeText={(text) => setPassword(text)}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Parolanız Tekrar"
                    secureTextEntry
                    value={repeatPassword}
                    onChangeText={(text) => setRepeatPassword(text)}
                />
                <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
                    <Text style={styles.registerButtonText}>Kayıt Ol</Text>
                </TouchableOpacity>
                {/* <TouchableOpacity style={styles.googleButton} onPress={handleGoogleRegister}>
                    <Text style={styles.googleButtonText}>Google ile Kayıt Ol</Text>
                </TouchableOpacity> */}
            </View>
            <Text style={styles.loginLink} onPress={navigateToLogin}>
                Zaten kayıtlı mısınız? Giriş yapın
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
    },
    logo: {
        width: '100%',
        height: 100,
        resizeMode: 'contain',
        marginBottom: 20
    },
    card: {
        width: '80%',
        padding: 20,
        borderRadius: 10,
        backgroundColor: 'rgba(255, 255, 255, 1)', // Semi-transparent background
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        elevation: 5,
    },
    backgroundImage: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        padding: 10,
        marginBottom: 10,
    },
    registerButton: {
        backgroundColor: 'green',
        borderRadius: 5,
        padding: 15,
        alignItems: 'center',
    },
    registerButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    googleButton: {
        backgroundColor: 'red',
        borderRadius: 5,
        padding: 15,
        alignItems: 'center',
        marginTop: 10,
    },
    googleButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    loginLink: {
        textAlign: 'center',
        marginTop: 20,
        color: 'white',
        textDecorationLine: 'underline',
    },
});

export default RegisterScreen;
