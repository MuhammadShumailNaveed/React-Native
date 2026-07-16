import React from "react";
import { useState,useEffect } from "react";
import CustomButton from '../../components/custom-button';
import { View,Text } from "react-native";
import { Style } from "./style";
const Counter=()=>{


    const [count,setCount]=useState(0)


    const increment=()=>{

    setCount(count+1)
}


const decrement=()=>{
if(count>0){
        setCount(count-1)

}
}

useEffect(()=>{(console.log("Current Count",count),[count])})

return(

<View style={Style.container}>
    <Text style={Style.countText}>Count:{count }</Text>

<View style={Style.buttonContainer}>
    
<CustomButton
lable="Increment_Button"
color="green"
onPress={increment}
/>

</View>

<View style={Style.buttonContainer}>
<CustomButton
lable="Increment_Button"
color={count===0 ? 'grey': 'red'}
onPress={decrement}
disabled={count===0}
/>

</View>




</View>


)


}
export default Counter