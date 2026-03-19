import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Game } from "../../types";

interface GameCardProps {
  game: Game;
}

const GameCard: React.FC<GameCardProps> = ({ game }) => {
  const router = useRouter();

  return (
    <TouchableOpacity
      onPress={() => router.push(`/game/${game.id}` as any)}
      className="rounded-2xl shadow p-6 m-2 bg-white flex-1 flex items-center justify-center gap-2"
    >
      <Text className="text-4xl">{game.icon}</Text>
      <View className="flex-column items-center">
        <Text className="text-lg font-bold">{game.title}</Text>
        <Text className="text-sm text-gray-600">{game.description}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default GameCard;
