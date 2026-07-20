import React from "react";
import { Text,View } from "react-native";
import {Styles} from './style'
type UserCardProps={
    lable:string,
    value:string
}

const UserCard=({lable,value}:UserCardProps)=>{
    return(
        <View style={Styles.container}>
        <Text style={Styles.lable}>
            {lable}
        </Text>
         <Text style={Styles.lable}>
            {value}
        </Text>

        </View>
    )
}
export default UserCard