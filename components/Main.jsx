import { useEffect, useState } from "react";
import { FlatList, View, Text, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { getPokemons, getPokemonDetails } from "../lib/api";
import { PokemonCard } from "./PokemonCard";

export function Main() {
  const [pokemons, setPokemons] = useState([]);
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  useEffect(() => {
    async function loadData() {
      const list = await getPokemons(242);
      const details = await Promise.all(
        list.map((p) => getPokemonDetails(p.name)),
      );
      setPokemons(details);
    }
    loadData();
  }, []);

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <Text style={styles.title}>Pokedex</Text>
      <FlatList
        data={pokemons}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <PokemonCard
            pokemon={item}
            onPress={() => navigation.navigate("Detail", { pokemon: item })}
          />
        )}
        ListFooterComponent={
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              © 2025 Hecho por Katherine Flores
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#003A70", paddingHorizontal: 10 },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFB",
    marginBottom: 10,
  },
  footer: {
    padding: 20,
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: "#fffffb",
    fontStyle: "italic",
  },
});
