
import { router } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
export default function signin() {
    return(
        <View>
            <Text>Sign In</Text>
            <TouchableOpacity onPress={()=>router.push('/(auth)/sign-up')}>
                <Text>Go to Sign Up</Text>
            </TouchableOpacity>
        </View>
  
    )
}