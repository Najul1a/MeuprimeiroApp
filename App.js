import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";




export default function App(){
   

    //O componente retorna uma estrutura de UI (interface do Usuario) em JSX
    return(
        //"View" é um conteiner flexivel, equivalente a uma <div>
        
        <View styles={styles.container}>
            {/* "Text  é um componente para utilização de texto*/ }
            <Text>Meu Primeiro App</Text>

            {/* Outro componente de texto*/ }
            <Text> Bem vindo ao React-Native!</Text>
        </View>
    );
}

//Cria um objeto de estilo usando a API  'Stylesheet'
//Isso otimiza o desempenho e facilita a organização  de estilo
const styles = StyleSheet.create({
    container: {
        flex  :1,
        backgroundColor:" #1E93abff",
        alignItems:"center",
        justifyContent: "center",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#E62727",
        marginBottom: 20,

    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#DCDCDC",
    }
});