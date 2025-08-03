
import { router } from 'expo-router';
import React from 'react';
import { Button, Text, View } from 'react-native';

export default function signUp() {
    return(

        <View>
            <Text>Sign Up</Text>
            <Button title='redirect' onPress={()=>router.push("/(auth)/sign-in")}/>
        </View>
  
    )
}