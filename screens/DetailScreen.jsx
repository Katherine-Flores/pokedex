import { StatusBar } from "expo-status-bar";
import { View, Text, Image, StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function DetailScreen({ route }) {
  const { pokemon } = route.params;
  const insets = useSafeAreaInsets();
  const maxStat = 255;

  const typeColors = {
    grass: "#8DFDA7",
    fire: "#FFAF53",
    water: "#9DB0F4",
    electric: "#FBE76C",
    bug: "#C9E87F",
    normal: "#D9D9D9",
    poison: "#CBA3E3",
    ground: "#E8C88F",
    fairy: "#f9b5d0ff",
    fighting: "#F28C85",
    psychic: "#F6A0C4",
    rock: "#D3C59E",
    ghost: "#B6A6D9",
    ice: "#A6EAF2",
    dragon: "#B39FF5",
    dark: "#A89C9C",
    steel: "#C0C0C8",
  };

  const lightTextTypes = [
    "fire",
    "water",
    "poison",
    "fighting",
    "psychic",
    "dragon",
    "dark",
    "steel",
  ];
  const darkTextTypes = [
    "grass",
    "electric",
    "bug",
    "normal",
    "ground",
    "fairy",
    "rock",
    "ghost",
    "ice",
  ];
  const mainType = pokemon.types[0].toLowerCase();
  const backgroundColor = typeColors[mainType] || "#8DFDA7";

  let textColor = "#FFFFFB";
  let statusBarStyle = "light";

  if (darkTextTypes.includes(mainType)) {
    textColor = "#000";
    statusBarStyle = "dark";
  } else if (lightTextTypes.includes(mainType)) {
    textColor = "#FFFFFB";
    statusBarStyle = "light";
  }

  return (
    <ScrollView
      style={[
        styles.container,
        {
          backgroundColor,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },
      ]}
      contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 16 }}
    >
      <StatusBar style={statusBarStyle} />

      <View style={styles.header}>
        <Text style={[styles.title, { color: textColor }]}>
          {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
        </Text>
        <Text style={[styles.id, { color: textColor }]}>
          #{pokemon.id.toString().padStart(3, "0")}
        </Text>
      </View>

      <Image
        source={{ uri: pokemon.image }}
        style={[styles.image, { marginHorizontal: -16 }]}
      />

      <View style={[styles.details, { marginHorizontal: -16 }]}>
        <View style={styles.section}>
          <Text style={styles.subtitle}>Tipos</Text>
          <Text>{pokemon.types.join(", ")}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.subtitle}>Estadísticas</Text>
          {pokemon.stats.map((s) => {
            const percentage = (s.value / maxStat) * 100;

            let barColor = "#2EBA4F";
            if (s.value < 50) barColor = "#F95C55";
            else if (s.value < 100) barColor = "#F8B83D";
            else if (s.value > 150) barColor = "#7183E7";

            return (
              <View key={s.name} style={{ marginBottom: 8 }}>
                <Text style={{ marginBottom: 4 }}>
                  {s.name}: {s.value}
                </Text>
                <View style={styles.barBackground}>
                  <View
                    style={[
                      styles.barFill,
                      { width: `${percentage}%`, backgroundColor: barColor },
                    ]}
                  />
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  title: { fontSize: 28, fontWeight: "bold", color: "#FFFFFB" },
  id: { fontSize: 20, color: "#FFFFFB" },
  image: {
    width: "100%",
    height: 250,
    resizeMode: "contain",
  },
  details: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 32,
    padding: 24,
    marginBottom: 0,
  },
  section: { marginBottom: 16 },
  subtitle: { fontSize: 18, fontWeight: "bold", marginBottom: 6 },
  barBackground: {
    height: 12,
    backgroundColor: "#eee",
    borderRadius: 6,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 6,
  },
});
