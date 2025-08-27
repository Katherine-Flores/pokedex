import { Pressable, Text, Image, StyleSheet } from "react-native";

export function PokemonCard({ pokemon, onPress }) {
  return (
    <Pressable
      style={[styles.card, { backgroundColor: "#f5f5f5" }]}
      onPress={onPress}
    >
      <Image source={{ uri: pokemon.image }} style={styles.image} />
      <Text style={styles.name}>{pokemon.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    borderRadius: 16,
    padding: 10,
    alignItems: "center",
    elevation: 3,
  },
  image: { width: 80, height: 80 },
  name: { marginTop: 8, fontWeight: "bold", fontSize: 16 },
});
