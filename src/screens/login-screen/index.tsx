import React,{useState} from "react";
import {
  SafeAreaView,
  Text,
  TextInput,
} from 'react-native';  
import { styles } from "./style";
const LoginScreen=()=>{
const[email,setEmail]=useState('')
const[password,setPassword]=useState('')
return(
<SafeAreaView style={styles.container}>
    <Text style={styles.title}>Login</Text>

<TextInput
style={styles.input}
placeholder="Email"
value={email}
onChangeText={setEmail}
keyboardType="email-address"
autoCapitalize="none"
/><TextInput
style={styles.input}
placeholder="Password"
value={password}
onChangeText={setPassword}
secureTextEntry
/>
</SafeAreaView>



)


}
export default LoginScreen