import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledImage = styled(Image);
const StyledTouchableOpacity = styled(TouchableOpacity);

const RecipeCard = ({ recipe, onPress }) => {
  return (
    <StyledTouchableOpacity
      className="bg-white rounded-lg shadow-md overflow-hidden mb-4"
      onPress={onPress}
    >
      <StyledImage
        source={{ uri: recipe.imagen }}
        className="w-full h-40"
      />
      <StyledView className="p-4">
        <StyledText
          style={{ fontFamily: 'Lato_700Bold' }}
          className="text-lg mb-1"
        >
          {recipe.nombre}
        </StyledText>
        <StyledText
          style={{ fontFamily: 'Lato_400Regular_Italic' }}
          className="text-gray-600"
        >
          {recipe.ubicacion}
        </StyledText>
      </StyledView>
    </StyledTouchableOpacity>
  );
};

export default RecipeCard;