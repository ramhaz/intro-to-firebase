import { KeyboardAvoidingView,Text, TextInput, View, StyleSheet,ActivityIndicator, Button,
} from 'react-native';
import { useState } from 'react';

import { auth } from '../firebaseconfig';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';



export default function Index() {
  const [email,setEmail] = useState('');
  const [password, setPassword] =useState('');
  const [loading, setLoading] = useState(false);

 const signUp = async () => {
  setLoading(true);
  try {
    await createUserWithEmailAndPassword(auth, email, password);
    alert('Check your emails!');
  } catch (e: any) {
    alert('Registration failed: ' + (e?.message ?? e));
  } finally {
    setLoading(false);
  }
};

const signIn = async () => {
  setLoading(true);
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (e: any) {
    alert('Sign in failed: ' + (e?.message ?? e));
  } finally {
    setLoading(false);
  }
};

  return (
    <View style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}> 
        <KeyboardAvoidingView behavior="padding"> 
          <Text> Email</Text>
          <TextInput
          style ={styles.input} // dette minder meget om compose 
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          placeholder="type in email here"
         />

          <TextInput
          style = {styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="type in pasword here"
          />

          {loading? (
            <ActivityIndicator size={'small'} style={{margin:28, boxSizing:'border-box'}}/>
          ) : (
            <>
            <Button onPress={signIn} title="Login"/>
            <Button onPress={signUp} title="SignUp"/>
            </>
          )}


        </KeyboardAvoidingView>
      
    </View>
  );
}

const styles = StyleSheet.create({
	container: {
		marginHorizontal: 20,
		flex: 1,
		justifyContent: 'center'
	},
	input: {
		marginVertical: 4,
		height: 50,
		borderWidth: 1,
		borderRadius: 4,
		padding: 10,
		backgroundColor: '#bd1414ff'
	}
});




