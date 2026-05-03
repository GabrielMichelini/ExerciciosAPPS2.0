import React from "react";
import { ThemeProvider } from "styled-components/native";
import styled from "styled-components/native";

const theme = {
  colors: {
    primary: "#6200EE",
    background: "#F5F5F5",
    surface: "#FFFFFF",
    textPrimary: "#000000",
    textSecondary: "#666666",
  },
};

const H1 = styled.Text`
  font-size: 24px;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.textPrimary};
  margin-bottom: 8px;
`;

const H2 = styled.Text`
  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textPrimary};
  margin-bottom: 6px;
`;

const Body = styled.Text`
  font-size: 16px;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Caption = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const ButtonContainer = styled.TouchableOpacity`
  background-color: ${({ theme }) => theme.colors.primary};
  padding: 12px 24px;
  border-radius: 8px;
  align-items: center;
`;

const ButtonText = styled.Text`
  color: #ffffff;
  font-weight: bold;
  font-size: 16px;
`;

const Button = ({ title, onPress }) => (
  <ButtonContainer onPress={onPress}>
    <ButtonText>{title}</ButtonText>
  </ButtonContainer>
);

const Card = styled.View`
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 12px;
  padding: ${({ $spacing }) => ($spacing ? `${$spacing}px` : "16px")};
  margin-bottom: 16px;
  elevation: 3;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
`;

export default function Ex08() {
  return (
    <ThemeProvider theme={theme}>
      <Card $spacing={24}>
        <H1>Valorant </H1>
        <H2>E seus riscos e beneficios</H2>
        <Body>Este é um jogo bom e ruim</Body>
        <Caption>entre por sua conta em risco</Caption>

        <Card $spacing={10} style={{ marginTop: 20, elevation: 1 }}>
          <Body>uauu ($spacing=10).</Body>
        </Card>

        <Button title="Clique Aqui" onPress={() => console.log("Clicado")} />
      </Card>
    </ThemeProvider>
  );
}
