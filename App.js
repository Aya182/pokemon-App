import './global.css';
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView } from 'react-native';

const TYPE_COLORS = {
  normal: '#A8A878', fire: '#F08030', water: '#6890F0',
  electric: '#F8D030', grass: '#78C850', ice: '#98D8D8',
  fighting: '#C03028', poison: '#A040A0', ground: '#E0C068',
  flying: '#A890F0', psychic: '#F85888', bug: '#A8B820',
  rock: '#B8A038', ghost: '#705898', dragon: '#7038F8',
  dark: '#705848', steel: '#B8B8D0', fairy: '#EE99AC'
};

export default function App() {
  const [screen, setScreen] = useState('home');
  const [searchText, setSearchText] = useState('');
  const [pokemonData, setPokemonData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchPokemon = async () => {
    if (!searchText.trim()) {
      setError('Por favor, digite um nome ou ID de Pokémon');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${searchText.toLowerCase().trim()}`
      );

      if (!response.ok) {
        throw new Error('Pokémon não encontrado');
      }

      const data = await response.json();
      setPokemonData(data);
      setScreen('result');
    } catch (err) {
      setError('Pokémon não encontrado. Verifique o nome ou ID.');
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    setScreen('home');
    setSearchText('');
    setPokemonData(null);
    setError('');
  };

  
  // TELA  inicial

  if (screen === 'home') {
    return (
      <View className="flex-1 items-center justify-center bg-red-10 p-4">
        <View className="w-full max-w-md">

          <View className="mb-8">
            <Text className="text-5xl font-bold text-red-600 text-center">Pokedex</Text>
            <Text className="text-lg text-gray-700 text-center mt-2">
              Busque por nome ou ID
            </Text>
          </View>

          <View className="bg-white p-6 rounded-2xl shadow">
            <TextInput
              className="w-full px-4 py-3 text-lg border border-gray-300 rounded-xl mb-4"
              placeholder="Ex: pikachu ou 25"
              value={searchText}
              onChangeText={setSearchText}
              onSubmitEditing={searchPokemon}
              autoCapitalize="none"
              autoCorrect={false}
            />

            {error !== '' && (
              <View className="mb-4 p-3 bg-red-100 border border-red-400 rounded-lg">
                <Text className="text-red-700">{error}</Text>
              </View>
            )}

            <TouchableOpacity
              className={`w-full py-4 rounded-xl ${loading ? 'bg-gray-400' : 'bg-red-600'}`}
              onPress={searchPokemon}
              disabled={loading}
            >
              <Text className="text-white text-lg font-bold text-center">
                {loading ? 'Buscando...' : 'Ir'}
              </Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    );
  }

  // TELA D RESULTADO

  if (screen === 'result' && pokemonData) {
    const mainType = pokemonData.types[0].type.name;
    const bgColor = TYPE_COLORS[mainType] || '#A8A878';

    return (
      <ScrollView className="flex-1 bg-gray-50">
        <View className="max-w-2xl mx-auto p-4">

          <TouchableOpacity
            className="px-4 py-3 bg-white rounded-xl shadow mb-6"
            onPress={goBack}
          >
            <Text className="text-gray-700 font-semibold">← Voltar</Text>
          </TouchableOpacity>

          <View className="bg-white rounded-3xl shadow overflow-hidden">

            <View className="p-8" style={{ backgroundColor: bgColor }}>
              <Text className="text-4xl font-bold text-white capitalize mb-3">
                {pokemonData.name}
              </Text>

              <View className="flex-row mb-4">
                {pokemonData.types.map((t) => (
                  <View
                    key={t.type.name}
                    className="bg-white bg-opacity-20 px-3 py-1 rounded-full mr-2"
                  >
                    <Text className="text-white capitalize font-semibold">
                      {t.type.name}
                    </Text>
                  </View>
                ))}
              </View>

              <Image
                source={{
                  uri:
                    pokemonData.sprites.other['official-artwork'].front_default ||
                    pokemonData.sprites.front_default,
                }}
                className="w-64 h-64 self-center"
              />
            </View>

            <View className="p-8">

              <Text className="text-2xl font-bold mb-4">Estatísticas</Text>

              {pokemonData.stats.map((stat) => (
                <View key={stat.stat.name} className="mb-4">
                  <Text className="capitalize text-gray-700 font-medium mb-1">
                    {stat.stat.name.replace('-', ' ')}
                  </Text>

                  <View className="h-3 w-full bg-gray-200 rounded-full">
                    <View
                      style={{
                        width: `${Math.min((stat.base_stat / 255) * 100, 100)}%`,
                        backgroundColor: bgColor,
                      }}
                      className="h-full rounded-full"
                    />
                  </View>
                </View>
              ))}

              <View className="flex-row mt-6">

                <View className="flex-1 bg-gray-100 p-4 rounded-xl mr-3">
                  <Text className="text-gray-600">Altura</Text>
                  <Text className="text-2xl font-bold">
                    {(pokemonData.height / 10).toFixed(1)} m
                  </Text>
                </View>

                <View className="flex-1 bg-gray-100 p-4 rounded-xl ml-3">
                  <Text className="text-gray-600">Peso</Text>
                  <Text className="text-2xl font-bold">
                    {(pokemonData.weight / 10).toFixed(1)} kg
                  </Text>
                </View>

              </View>

              <Text className="text-xl font-bold mt-6 mb-3">Habilidades</Text>
              <View className="flex-row flex-wrap">
                {pokemonData.abilities.map((a) => (
                  <View key={a.ability.name} className="bg-gray-200 px-4 py-2 rounded-lg mr-2 mb-2">
                    <Text className="capitalize font-medium">
                      {a.ability.name.replace('-', ' ')}
                    </Text>
                  </View>
                ))}
              </View>

            </View>

          </View>
        </View>
      </ScrollView>
    );
  }

  return null;
}
