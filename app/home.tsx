import { supabase } from "@/services/supabase";
import { CoffeeShop } from "@/types";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
export default function Home() {
  // เก็บข้อมูล coffee_shop จาก db
  const [shops, setShops] = useState<CoffeeShop[]>([]);
  // ดึงข้อมูล coffe_shop มาเก็บใน state
  useEffect(() => {
    const fetchCoffeeShop = async () => {
      const { data, error } = await supabase
        .from("coffee_shops")
        .select("*")
        .order("name", { ascending: true });
      if (error) {
        Alert.alert(
          "คำเตือน",
          "เกิดข้อผิดพลาดในการดึงข้อมูล กรุณาลองใหม่อีกครั้ง"
        );
      } else {
        setShops(data);
      }
    };

    fetchCoffeeShop();
  }, []);
  // Componet สำหรับรายการที่จะแสดงใน FlatList
  const renderShopItem = ({ item }: { item: CoffeeShop }) => (
    <TouchableOpacity
      style={styles.cardItem}
      onPress={() =>
        router.push({
          pathname: "/detail",
          params: {
            id: item.id,
            name: item.name,
            district: item.district,
            description: item.description,
            latitude: item.latitude,
            longitude: item.longitude,
            image_url: item.image_url,
            phone: item.phone,
          },
        })
      }
    >
      <Image
        source={{ uri: item.image_url }}
        style={{ height: 75, width: 75, borderRadius: 5 }}
      />
      <View style={{ marginLeft: 10, justifyContent: "center" }}>
        <Text style={{ fontSize: 24, fontFamily: "Kanit_700Bold" }}>
          {item.name}
        </Text>
        <Text
          style={{ fontSize: 18, opacity: 0.7, fontFamily: "Kanit_400Regular" }}
        >
          {item.district}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View>
      <FlatList
        data={shops}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={renderShopItem}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  cardItem: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#ccc",
    margin: 10,
    padding: 10,
    borderRadius: 5,
  },
});
