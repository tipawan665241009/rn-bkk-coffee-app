import * as Linking from "expo-linking";
import { useLocalSearchParams } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
export default function Detail() {
  const params = useLocalSearchParams();
  // สำหรับเปิด Map App บนมือถือ
  const handleOpenMapApp = () => {
    // สำหรับเปิด google map
    const googleMap = `https://maps.google.com/?q=${params.latitude},${params.longitude}`;
    // สำหรับเปิด apple map
    const appleMap = `https://maps.apple.com/?q=${params.latitude},${params.longitude}`;

    // ตรวจสอบการเปิดแอป google map หรือ apple map โดยยึด google map เป็นหลัก
    Linking.canOpenURL(googleMap).then((supported) => {
      if (supported) {
        Linking.openURL(googleMap);
      } else {
        Linking.openURL(appleMap);
      }
    });
  };
  // สำหรับเปิด Call App บนมือถือ
  const handleCallApp = () => {
    const phoneNumber = params.phone as string;
    const url = `tel:${phoneNumber}`;
    Linking.openURL(url);
  };

  return (
    <ScrollView style={{ flex: 1 }}>
      <Image
        source={{ uri: params.image_url as string }}
        style={{ width: "100%", height: 200 }}
      />
      <View style={{ paddingHorizontal: 25, paddingVertical: 15 }}>
        <Text style={{ fontFamily: "Kanit_700Bold", fontSize: 24 }}>
          {params.name}
        </Text>
        <Text style={{ fontFamily: "Kanit_400Regular", fontSize: 18 }}>
          {params.district}
        </Text>
        <Text style={{ fontFamily: "Kanit_400Regular", fontSize: 18 }}>
          {params.description}
        </Text>
        <TouchableOpacity
          style={{
            marginVertical: 20,
            backgroundColor: "#00a510",
            padding: 20,
            borderRadius: 15,
          }}
          onPress={handleCallApp}
        >
          <Text
            style={{
              fontFamily: "Kanit_400Regular",
              fontSize: 18,
              color: "white",
              textAlign: "center",
            }}
          >
            โทร {params.phone as string}
          </Text>
        </TouchableOpacity>
        <Text
          style={{
            fontFamily: "Kanit_700Bold",
            fontSize: 18,
          }}
        >
          แผนที่ร้าน
        </Text>
        <MapView
          style={{ width: "100%", height: 300 }}
          initialRegion={{
            latitude: parseFloat(params.latitude as string),
            longitude: parseFloat(params.longitude as string),
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker
            coordinate={{
              latitude: parseFloat(params.latitude as string),
              longitude: parseFloat(params.longitude as string),
            }}
            title={params.name as string}
            description={params.district as string}
            onPress={handleOpenMapApp}
          />
        </MapView>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({});
