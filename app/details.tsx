import {
  ScrollView,
  Text,
  View,
  Image,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useEffect, useState } from "react";
import { Stack, useLocalSearchParams } from "expo-router";
import { Potion } from "./index";

export interface SinglePotion {
  data: Potion;
}

export default function Details() {
  //   const params = useLocalSearchParams();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { name } = useLocalSearchParams<{ name: string }>();
  //   console.log(params)
  //   console.log(params.name)
  //   console.log(id)

  const [potion, setPotion] = useState<Potion>();

  useEffect(() => {
    fetchPotionById();
  }, [id]);

  async function fetchPotionById() {
    try {
      const res = await fetch(`https://api.potterdb.com/v1/potions/${id}`);
      const data = await res.json();

      setPotion(data.data);
    } catch (e) {
      console.log(e);
    }
  }

  // IMPORTANT: 'cause initially potion is undefined till the value is fetched but it won't be able to fetch any value if it stays undefined
  if (!potion) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    // <Stack.Screen options={{ title: name }}>
      <ScrollView
        contentContainerStyle={{
          gap: 16,
          padding: 16,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image
          source={{ uri: potion.attributes.image ?? undefined }}
          style={styles.image}
        />

        <Text style={styles.name}>{potion.attributes.name}</Text>

        <View style={styles.infoBox}>
          <Text style={styles.difficulty}>
            Difficulty: {potion.attributes.difficulty ?? "Basic"}
          </Text>
          <Text style={styles.label}>Effect:</Text>
          <Text style={styles.value}>{potion.attributes.effect ?? "None"}</Text>
        </View>
      </ScrollView>
    // </Stack.Screen>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 20,
    marginBottom: 20,
    backgroundColor: "#F5F5F5",
  },
  name: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2C2E35",
    textAlign: "center",
    marginBottom: 8,
  },
  difficulty: {
    fontSize: 16,
    color: "gray",
    fontWeight: "600",
    textTransform: "capitalize",
    marginBottom: 8,
    marginTop: 8,
  },
  infoBox: {
    width: "100%",
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2C2E35",
    marginTop: 12,
  },
  value: {
    fontSize: 16,
    color: "#555555",
    lineHeight: 22,
  },
  errorText: {
    fontSize: 18,
    color: "red",
  },
});
