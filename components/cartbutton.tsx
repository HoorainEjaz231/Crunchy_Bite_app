import { images } from "@/constants";
import { Image, Text, TouchableOpacity, View } from "react-native";

const CartButton = () => {
    const totalItems = 10
    return(
        <TouchableOpacity className="lex items-center justify-center size-10 rounded-full bg-dark-100">
            <Image source={images.bag} className="size-5" resizeMode="contain" />
            {
                totalItems > 0 && (
                    <View className="absolute -top-2 -right-1 flex items-center justify-center size-5 bg-primary rounded-full">
                        <Text className="small-bold text-white">{totalItems}</Text>
                    </View>
                )
            }
        </TouchableOpacity>
    )
}

export default CartButton;