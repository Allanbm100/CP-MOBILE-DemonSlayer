// src/screens/CharacterDetailScreen.tsx
import { View, Text, StyleSheet, Image, ScrollView, ImageBackground, ActivityIndicator } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useRoute } from "@react-navigation/native";
import { useQuery } from "@tanstack/react-query";
import { getCharacterById, Character } from "../services/characterService";

export default function CharacterDetailScreen() {
  const route = useRoute();
  const { id } = route.params as { id: number };

  const { data: character, isLoading, isError } = useQuery<Character>({
    queryKey: ["character", id],
    queryFn: () => getCharacterById(id),
  });

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (isError || !character) {
    return (
      <View style={styles.center}>
        <Text>Erro ao carregar detalhes do personagem!</Text>
      </View>
    );
  }

  const headerBg =
    character.race?.toLowerCase() === "demon"
      ? require("../../assets/background-demon.png")
      : require("../../assets/background-human.png");

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <ImageBackground source={headerBg} style={styles.headerBg}>
            <Image source={{ uri: character.img }} style={styles.image} />
            <LinearGradient
              colors={["transparent", "white"]}
              start={{ x: 0, y: 0.6 }}
              end={{ x: 0, y: 1 }}
              style={styles.gradient}
            />
          </ImageBackground>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.name}>{character.name}</Text>

          <View style={styles.infoRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeLabel}>Idade: </Text>
              <Text style={styles.badgeValue}>
                {character.age != null ? String(character.age) : "—"}
              </Text>
            </View>

            <View style={styles.badge}>
              <Text style={styles.badgeLabel}>Raça: </Text>
              <Text style={styles.badgeValue}>{character.race}</Text>
            </View>

            <View style={styles.badge}>
              <Text style={styles.badgeLabel}>Gênero: </Text>
              <Text style={styles.badgeValue}>{character.gender}</Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardText}>{character.description}</Text>
          </View>

          <View style={styles.quoteBox}>
            <Text style={styles.quoteText}>{character.quote}</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff"
  },
  header: {
    height: 300,
    width: "100%"
  },
  headerBg: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center"
  },
  gradient: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0
  },
  image: {
    width: 200,
    height: 200,
    resizeMode: "contain",
    marginTop: 12,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 28,
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: "#F2F2F2",
    borderRadius: 8,
    borderColor: "#E5E5E5",
    minWidth: "30%",
  },
  badgeLabel: {
    fontSize: 14,
    fontWeight: "600"
  },
  badgeValue: {
    fontSize: 14,
    fontWeight: "800",
    color: "#D32F2F"
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginTop: 6,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#EAEAEA",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  cardText: {
    fontSize: 16,
    lineHeight: 22,
    color: "#111"
  },
  quoteBox: {
    backgroundColor: "#000",
    borderRadius: 10,
    padding: 12,
    marginBottom: 24,
  },
  quoteText: {
    color: "#fff",
    fontStyle: "italic",
    fontSize: 16,
    textAlign: "center",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
});
