import React, { useState, useMemo } from 'react';
import { View, FlatList, TextInput } from 'react-native';
import { styled } from 'nativewind';
import { RECIPES } from '../data';
import RecipeCard from '../components/RecipeCard';

const StyledView = styled(View);
const StyledTextInput = styled(TextInput);

const RecipeListScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Memoize the filtered recipes to avoid re-calculating on every render
  const filteredRecipes = useMemo(() => {
    if (!searchQuery) {
      return RECIPES;
    }
    return RECIPES.filter((recipe) =>
      recipe.nombre.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const renderItem = ({ item }) => (
    <RecipeCard
      recipe={item}
      onPress={() => navigation.navigate('RecipeDetail', { recipeId: item.id })}
    />
  );

  return (
    <StyledView className="flex-1 bg-gray-100 p-4">
      <StyledTextInput
        className="bg-white p-3 rounded-lg mb-4 border border-gray-300"
        placeholder="Buscar receta por nombre..."
        placeholderTextColor="#9CA3AF"
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={{ fontFamily: 'Lato_400Regular' }}
      />
      <FlatList
        data={filteredRecipes}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        // Add a keyboard dismiss mode for better UX
        keyboardShouldPersistTaps="handled"
      />
    </StyledView>
  );
};

export default RecipeListScreen;