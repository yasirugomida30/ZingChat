import { AntDesign } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  Text,
  TextInput,
  View,
} from "react-native";

import CountryPicker, {
  Country,
  CountryCode,
} from "react-native-country-picker-modal";

import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useUserRegistration } from "../components/UserContext";
import {
  ALERT_TYPE,
  AlertNotificationRoot,
  Toast,
} from "react-native-alert-notification";
import { validateCountryCode, validatePhoneNo } from "../util/Validation";

type ContactProps = NativeStackNavigationProp<RootStack, "ContactScreen">;

export default function ContactScreen() {
  const navigation = useNavigation<ContactProps>();

  const [countryCode, setCountryCode] = useState<CountryCode>("LK"); // default country code
  const [country, setCountry] = useState<Country | null>(null);
  const [show, setShow] = useState<boolean>(false);

  const { userData, setUserData } = useUserRegistration();
  const [callingCode, setCallingCode] = useState("+94");
  const [phoneNo, setPhoneNo] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-white items-center">
      <StatusBar hidden={true} />
      <KeyboardAvoidingView
        behavior={Platform.OS === "android" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "android" ? 100 : 100}
      >
        <View className="p-5 items-center flex-1">
          <View>
            <Image
              source={require("../../assets/logo-black.png")}
              className="h-40 w-36"
            />
          </View>
          <View className="mt-3">
            <Text className="text-slate-600 font-bold text-center">
              We use your contacts only to help you connect with friends already on ZingChat.
              Your contact information always stays private.
            </Text>
          </View>

          {/* Mobile Input Section */}
          <View className="mt-5 w-full">
            <View className="border-b-2 border-b-cyan-600 justify-center items-center flex-row h-14 mb-3">
              <CountryPicker
                countryCode={countryCode}
                withFilter
                withFlag
                withCountryNameButton
                withCallingCode
                visible={show}
                onClose={() => {
                  setShow(false);
                }}
                onSelect={(c) => {
                  setCountryCode(c.cca2);
                  setCountry(c);
                  setShow(false);
                }}
              />
              <AntDesign
                name="caret-down"
                size={18}
                color="black"
                style={{ marginTop: 5 }}
              />
            </View>

            {/* Updated phone input design */}
            <View className="mt-4 flex flex-row items-center bg-slate-100 rounded-xl px-3 py-2 shadow-sm">
              {/* Country Code */}
              <TextInput
                inputMode="tel"
                className="h-12 w-[20%] text-lg font-semibold text-slate-800 text-center"
                placeholder="+94"
                editable={false}
                value={country ? `+${country.callingCode}` : callingCode}
              />

              {/* Divider */}
              <View className="w-[2px] h-8 bg-slate-300 mx-2" />

              {/* Phone Number */}
              <TextInput
                inputMode="tel"
                className="flex-1 h-12 text-lg font-semibold text-slate-800 tracking-wider"
                placeholder="77 ### ####"
                value={phoneNo}
                onChangeText={(text) => {
                  setPhoneNo(text);
                }}
              />
            </View>
          </View>

          {/* Next Button */}
          <View className="mt-16 w-full">
            <Pressable
              className="justify-center items-center bg-cyan-600 w-full h-14 rounded-full"
              onPress={() => {
                const validCountryCode = validateCountryCode(callingCode);
                const validPhoneNo = validatePhoneNo(phoneNo);

                if (validCountryCode) {
                  Toast.show({
                    type: ALERT_TYPE.WARNING,
                    title: "Warning",
                    textBody: validCountryCode,
                  });
                } else if (validPhoneNo) {
                  Toast.show({
                    type: ALERT_TYPE.WARNING,
                    title: "Warning",
                    textBody: validPhoneNo,
                  });
                } else {
                  setUserData((previous) => ({
                    ...previous,
                    countryCode: country
                      ? `+${country.callingCode}`
                      : callingCode,
                    contactNo: phoneNo,
                  }));
                  navigation.replace("AvatarScreen");
                }
              }}
            >
              <Text className="text-xl font-bold text-slate-50">Next</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
