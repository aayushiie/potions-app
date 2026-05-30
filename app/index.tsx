import {
  ScrollView,
  Text,
  View,
  Image,
  StyleSheet,
  Pressable,
} from "react-native";
import { useEffect, useState } from "react";
import { Link } from "expo-router";

export interface PotionAttributes {
  slug: string;
  characteristics: string | null;
  difficulty: string | null;
  effect: string | null;
  image: string | null;
  ingredients: string | null;
  name: string;
  side_effects: string | null;
}

export interface PotionLinks {
  self: string;
}

export interface Potion {
  id: string;
  type: string;
  attributes: PotionAttributes;
  links: PotionLinks;
}

// color map
const colorsByDifficulty = {
  advanced: "#FFE8D6",
  basic: "#E8F0FE",
  varies: "#E2F0D9",
  moderate: "#F3E5F5",
};

export default function Index() {
  const [potion, setPotion] = useState<Potion[]>([]);

  useEffect(() => {
    // fetch potions
    fetchPotions();
  }, []);

  //async function to fetch potions
  async function fetchPotions() {
    try {
      // get all potions
      const res = await fetch("https://api.potterdb.com/v1/potions");
      const data = await res.json();

      // console.log(data)
      setPotion(data.data);
      // setPotion(detailedPotions)
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={{
        gap: 16,
        padding: 16,
      }}
    >
      {potion.map((p) => (
        <Link 
          key={p.id} 
          // href={"/details"}
          href={{pathname: "/details", params: {name: p.attributes.name, id: p.id}}}
        style={{
              backgroundColor: p.attributes.difficulty
                ? (colorsByDifficulty[
                    p.attributes.difficulty.toLowerCase() as keyof typeof colorsByDifficulty
                  ] ?? "#FFF2CC")
                : "#FFE5E5",
              padding: 20,
              borderRadius: 30,
              textAlign: "center"
            }}
            >
          <View>
            <Text style={styles.name}>{p.attributes.name.toLowerCase()}</Text>
            {/* <Text>{p.attributes.image}</Text> */}
            <View
              style={{
                marginTop: 10,
                marginBottom: 10,
                rowGap: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              {/* <Text style={styles.description}>
              Characteristics: {p.attributes.characteristics}
            </Text> */}
              {/* <Text style={styles.description}>{p.attributes.effect}</Text> */}
              {/* <Text style={styles.description}>
              Ingredients: {p.attributes.ingredients}
            </Text> */}
              <Text style={styles.description}>
                ({p.attributes.difficulty?.toLowerCase() ?? "basic"})
              </Text>
              <Image
                // since our image can be string|null but RN only allows undefined and not null
                source={{ uri: p.attributes.image ?? undefined }}
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: 50,
                  margin: 10,
                }}
              />
            </View>
          </View>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  name: {
    color: "#2C2E35",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    textTransform: "capitalize",
  },
  description: {
    fontSize: 16,
    fontWeight: "bold",
    color: "gray",
    textAlign: "center",
    textTransform: "lowercase",
  },
});
