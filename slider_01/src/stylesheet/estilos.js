import { StyleSheet } from "react-native";

export const estilos = StyleSheet.create({

  area_fundo: {
    flex: 1,
    backgroundColor: "#87CEEB",
    paddingTop: 30,
    alignItems: "center",
  },

  area_cabecalho: {
    width: "95%",
    alignItems: "center",
    marginBottom: 15,
  },

  img_cabecalho: {
    width: 80,
    height: 80,
    resizeMode: "contain",
    marginBottom: 10,
  },

  titulo_cabecalho: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#c40000",
  },

  area_conteudo: {
    width: "92%",
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
  },

  texto_conteudo: {
    fontSize: 22,
    color: "#000",
    marginBottom: 15,
    textAlign: "justify",
  },

  inputNome_conteudo: {
    width: "100%",
    height: 45,
    borderWidth: 1,
    borderColor: "#888",
    borderRadius: 8,
    paddingLeft: 10,
    marginBottom: 20,
  },

  slider1: {
    width: "100%",
    height: 40,
    marginBottom: 20,
  },

  botao_conteudo: {
    backgroundColor: "#7a0000",
    width: 110,
    height: 110,
    borderRadius: 55,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 10,
  },

  area_rodape: {
    width: "92%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  texto_rodape: {
    fontSize: 18,
    color: "#333",
    fontWeight: "bold",
  },

});