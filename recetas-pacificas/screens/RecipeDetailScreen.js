import React from 'react';
import { View, Text, Image, FlatList, ScrollView } from 'react-native';
import { styled } from 'nativewind';
import { RECIPES } from '../data';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledImage = styled(Image);
const StyledScrollView = styled(ScrollView);

const RecipeDetailScreen = ({ route }) => {
  const { recipeId } = route.params;
  const recipe = RECIPES.find((r) => r.id === recipeId);

  if (!recipe) {
    return (
      <StyledView className="flex-1 justify-center items-center">
        <StyledText>Receta no encontrada.</StyledText>
      </StyledView>
    );
  }

  return (
    <StyledScrollView className="flex-1 bg-white">
      <StyledImage source={{ uri: recipe.imagen }} className="w-full h-60" />
      <StyledView className="p-4">
        <StyledText style={{ fontFamily: 'Lato_700Bold' }} className="text-2xl mb-2">
          {recipe.nombre}
        </StyledText>
        <StyledText style={{ fontFamily: 'Lato_400Regular_Italic' }} className="text-gray-600 mb-4">
          {recipe.ubicacion}
        </StyledText>

        <StyledText style={{ fontFamily: 'Lato_700Bold' }} className="text-xl mb-2">
          Ingredientes:
        </StyledText>

        {recipe.ingredientes.map((ingrediente, index) => (
          <StyledText key={index} style={{ fontFamily: 'Lato_400Regular' }} className="text-base mb-1 ml-2">
            • {ingrediente}
          </StyledText>
        ))}
      </StyledView>
    </StyledScrollView>
  );
};

export default RecipeDetailScreen;