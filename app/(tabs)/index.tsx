import { FlatList, Image, Pressable, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { images, offers } from "@/constants";
import cn from 'clsx';
import { Fragment } from "react";

import CartButton from "@/components/cartbutton";
import '@/global.css';
export default function Index() {

  return (
    <SafeAreaView className="flex-1 bg-white">
      <FlatList  
      data={offers}
      renderItem={({ item, index }) => {
          const isEven:boolean = index % 2 == 0
        return(
          <View>
            <Pressable className={cn("w-full h-48 my-3 rounded-xl overflow-hidden shadow-lg flex items-center gap-5",isEven?"flex-row-reverse":"flex-row")} 
            style={{backgroundColor: item.color}}
            android_ripple={{color: "#fffff22"}}
            >
              {({pressed})=>(
                <Fragment>
                  <View className="h-full w-1/2">
                    <Image source={item.image} className="size-full" resizeMode="contain"/>
                  </View>

                  <View className={cn("flex-1 justify-center items-center",isEven? "pl-10":"pr-10")}>
                    <Text className="h1-bold text-white leading-tight">{item.title}</Text>
                    <Image source={(images.arrowRight)}
                    className="size-10"
                    resizeMode="contain"
                    tintColor="#ffffff"
                    />
                  </View>

                </Fragment>
              )}
            </Pressable>
          </View>
        )
      }}
      contentContainerClassName="pb-28 px-5"
      ListHeaderComponent={() => (
        <View className="flex-between flex-row w-full my-5">
        <View className="flex-start ">
          <Text className="small-bold text-primary">DELIVER TO</Text>
          <TouchableOpacity className="flex-cneter flex-row gap-x-1 mt-0.5 items-center">
            <Text className="paragraph-bold text-dark-100">Wapda Town Lahore</Text>
          <Image source={images.arrowDown} className="size-3" resizeMode="contain"  />
          </TouchableOpacity>
        </View>

        <View>
          <CartButton/>
        </View>
      </View>
      )}
      />
  
    </SafeAreaView>
  );
}


