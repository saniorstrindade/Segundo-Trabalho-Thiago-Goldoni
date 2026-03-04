import React from'react';
import {FlatList,Image, Text, StyleSheet, View,Button} from 'react-native';
//estou criando essa constate para armazenar os dados do meu app, nesse caso os pratos do meu restaurante

type Produto = {
  id: string;
  titulo: string;
  descricao: string;
  imagem: any;
};
const Dados:Produto[] = [
  { id: '1', titulo: "Combinado Não Sai Caro", descricao: "Combinado de 20 Peças", imagem: require('./assets/imagem1.jpeg') },
  { id: '2', titulo: "Combinado Só Hot", descricao: "Combinado de 40 Peças", imagem: require('./assets/imagem2.jpeg') },
  { id: '3', titulo: "Combinado Do Chefe", descricao: "Supremo Combinado 30 Peças Nobres", imagem: require('./assets/imagem3.jpeg') },
];
export default function MeuCatalogo(){
  const renderItem = ({ item }: { item: Produto }) => (
    <View style={styles.item}>
      <Text style={styles.titulo}>{item.titulo}</Text>
      <Text style={styles.descricao}>{item.descricao}</Text>
      <Image source={item.imagem} style={styles.imagem}/>
      <Button title="Comprar"
       onPress={() => alert('Produto adicionado ao carrinho!')}/>
      </View>
      
  );
  return (
    <FlatList<Produto>
  data={Dados}
  renderItem={renderItem}
  keyExtractor={(item) => item.id}
  style={styles.list}
/>
  );
}
const styles=StyleSheet.create({
  list:{marginTop:50},
  item:{
    padding:20,
    borderBottomWidth:1,
    borderBottomColor:'#ccc',
  },
  titulo:{
    fontSize:18,
    fontWeight:'bold',
  },
   descricao:{
    fontSize:14,
    color:'#666',   
    },  
    imagem:{  
      width:'100%',
      height:200,
      marginTop:10,
    },    
  }
  )