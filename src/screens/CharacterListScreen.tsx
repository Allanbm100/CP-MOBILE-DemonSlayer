import { View, StyleSheet, Text, FlatList, ActivityIndicator, Pressable, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useQuery } from "@tanstack/react-query";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { getCharacters, Character } from "../services/characterService";

export default function CharacterListScreen() {
  const navigation = useNavigation();

  const {
    data: characters,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["characters"],
    queryFn: getCharacters,
    select: (data) =>
      data.sort((a: Character, b: Character) => a.name.localeCompare(b.name)),
  });

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#eb4435" />
      </View>
    );
  }

  if (isError || !characters) {
    return (
      <View style={styles.center}>
        <Text>Erro ao carregar personagens!</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Image source={require("../../assets/logo.png")} style={styles.logo} />

        <Text style={styles.subtitle}>Escolha seu personagem abaixo</Text>

        <FlatList
          data={characters}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Pressable
              style={styles.card}
              onPress={() =>
                navigation.navigate("CharacterDetailScreen", { id: item.id })
              }
            >
              <Image source={{ uri: item.img }} style={styles.characterImage} />
              <Text style={styles.characterName}>{item.name}</Text>
            </Pressable>
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 16,
    alignItems: "center",
  },
  logo: {
    width: 180,
    height: 180,
    resizeMode: "contain",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 16,
  },
  listContent: {
    paddingHorizontal: 12,
    paddingBottom: 20,
    width: "100%",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 10,
    marginBottom: 12,
  },
  characterImage: {
    width: 60,
    height: 60,
    resizeMode: "contain",
    marginRight: 16,
  },
  characterName: {
    fontSize: 18,
    fontWeight: "600",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
