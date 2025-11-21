import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from 'react-native';

const TYPE_COLORS = {
  normal: '#A8A878', fire: '#F08030', water: '#6890F0',
  electric: '#F8D030', grass: '#78C850', ice: '#98D8D8',
  fighting: '#C03028', poison: '#A040A0', ground: '#E0C068',
  flying: '#A890F0', psychic: '#F85888', bug: '#A8B820',
  rock: '#B8A038', ghost: '#705898', dragon: '#7038F8',
  dark: '#705848', steel: '#B8B8D0', fairy: '#EE99AC'
};

export default function PokemonScreen({ route, navigation }) {
  const { pokemonData } = route.params;
  const mainType = pokemonData.types[0].type.name;
  const bgColor = TYPE_COLORS[mainType] || '#A8A878';

  return (
    <ScrollView style={styles.container}>
      {/* Header com imagem */}
      <View style={[styles.header, { backgroundColor: bgColor }]}>
        <View style={styles.headerTop}>
          <Text style={styles.name}>{pokemonData.name.toUpperCase()}</Text>
          <Text style={styles.id}>#{String(pokemonData.id).padStart(3, '0')}</Text>
        </View>
        
        <View style={styles.typesContainer}>
          {pokemonData.types.map((typeInfo) => (
            <View key={typeInfo.type.name} style={styles.typeTag}>
              <Text style={styles.typeText}>{typeInfo.type.name}</Text>
            </View>
          ))}
        </View>

        <Image
          source={{ 
            uri: pokemonData.sprites.other['official-artwork'].front_default ||
                 pokemonData.sprites.front_default 
          }}
          style={styles.image}
        />
      </View>

      {/* Informações */}
      <View style={styles.infoContainer}>
        {/* Altura e Peso */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Altura</Text>
            <Text style={styles.statValue}>
              {(pokemonData.height / 10).toFixed(1)} m
            </Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Peso</Text>
            <Text style={styles.statValue}>
              {(pokemonData.weight / 10).toFixed(1)} kg
            </Text>
          </View>
        </View>

        {/* Estatísticas */}
        <Text style={styles.sectionTitle}>Estatísticas</Text>
        {pokemonData.stats.map((stat) => (
          <View key={stat.stat.name} style={styles.statBarContainer}>
            <Text style={styles.statName}>
              {stat.stat.name.replace('-', ' ')}
            </Text>
            <View style={styles.statBarWrapper}>
              <View 
                style={[
                  styles.statBar, 
                  { 
                    width: `${Math.min((stat.base_stat / 255) * 100, 100)}%`,
                    backgroundColor: bgColor 
                  }
                ]} 
              />
            </View>
            <Text style={styles.statNumber}>{stat.base_stat}</Text>
          </View>
        ))}

        {/* Habilidades */}
        <Text style={styles.sectionTitle}>Habilidades</Text>
        <View style={styles.abilitiesContainer}>
          {pokemonData.abilities.map((abilityInfo) => (
            <View key={abilityInfo.ability.name} style={styles.abilityTag}>
              <Text style={styles.abilityText}>
                {abilityInfo.ability.name.replace('-', ' ')}
              </Text>
            </View>
          ))}
        </View>

        {/* Botão Voltar */}
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    paddingTop: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textTransform: 'capitalize',
  },
  id: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'rgba(255,255,255,0.7)',
  },
  typesContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  typeTag: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  typeText: {
    color: '#fff',
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  image: {
    width: 200,
    height: 200,
    alignSelf: 'center',
  },
  infoContainer: {
    padding: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  statBox: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  statBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statName: {
    width: 100,
    fontSize: 14,
    color: '#666',
    textTransform: 'capitalize',
  },
  statBarWrapper: {
    flex: 1,
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginHorizontal: 10,
  },
  statBar: {
    height: '100%',
    borderRadius: 4,
  },
  statNumber: {
    width: 35,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'right',
  },
  abilitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 30,
  },
  abilityTag: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  abilityText: {
    fontSize: 14,
    color: '#333',
    textTransform: 'capitalize',
  },
  backButton: {
    backgroundColor: '#DC0A2D',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});