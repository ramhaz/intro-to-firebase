import { View, Text, Button, StyleSheet } from 'react-native';
import { auth } from '../../firebaseconfig';
import { signOut } from 'firebase/auth';

const Page = () => {
  const user = auth.currentUser;
  return (
    <View style={styles.container}>
      <Text style={styles.input}>Welcome back {user?.email}</Text>
      <Button title="Sign out" onPress={() => signOut(auth)} />
    </View>
  );
};

const styles = StyleSheet.create({
	container: {
		marginHorizontal: 20,
		flex: 1,
		justifyContent: 'center',
		
	},
	input: {
		marginVertical: 4,
		height: 50,
		borderWidth: 1,
		borderRadius: 4,
		padding: 10,
		backgroundColor: '#3867a8ff'
	}
});

export default Page;