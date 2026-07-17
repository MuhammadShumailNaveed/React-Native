import React from "react";
import { Button,Text,View } from "react-native";
import {styles} from './style';
type CustomButtonProps={
    lable:string,
    onPress:()=>void,
    color:string,
      disabled?: boolean;
}
const CustomButton=({
    lable,onPress,color,disabled
}:CustomButtonProps)=>{
    return(<Button
    title={lable}
    onPress={onPress}
    color={color}
    disabled={disabled}
    />
)
}
export default CustomButton