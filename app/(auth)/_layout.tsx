import { Slot } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function _layout() {
    // const isAuthenticated = true; // Replace with actual authentication logic
    // if(isAuthenticated) return <Redirect href="/(tabs)" />;
    return(
       <SafeAreaView>
        <View>
            <Text>Auth Layout</Text>
            <Slot />
        </View>
       </SafeAreaView>
    )
}