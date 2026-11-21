import React from 'react';
import {
  StyleSheet, Text, View, SectionList, TouchableOpacity, Image, Alert,}
  from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

const datasource = [
  {
    title: 'Attack',
    icon: 'volleyball',
    bgColor: '#E63946',
    data: [
      {
        key: 'Serve',
        desc: 'Starts every rally. Hit the ball over the net from behind the end line.',
        image: require('./Image/serve.png'),
      },
      {
        key: 'Jump Serve',
        desc: 'A powerful serve hit in mid-air, like a spike from the back line.',
        image: require('./Image/jumpserve.jpg'),
      },
      {
        key: 'Spike',
        desc: 'Jump and smash the ball down into the other court. The main way to score.',
        image: require('./Image/spike.jpg'),
      },
    ],
  },
  {
    title: 'Defence',
    icon: 'shield-half-full',
    bgColor: '#1D3557',
    data: [
      {
        key: 'Block',
        desc: 'Jump at the net with arms up to stop the other team\'s spike.',
        image: require('./Image/block.png'),
      },
      {
        key: 'Dig',
        desc: 'Save a hard-hit ball just before it touches the floor.',
        image: require('./Image/dig.jpg'),
      },
    ],
  },
];


const renderItem = ({ item }) => {
  return (
      <TouchableOpacity
          style={styles.card}
          onPress={() => Alert.alert(item.key, item.desc)}
      >
        <Image source={item.image} style={styles.cardImage} />
        <View style={styles.cardText}>
          <Text style={styles.itemName}>{item.key}</Text>
          <Text style={styles.itemDesc}>{item.desc}</Text>
        </View>
      </TouchableOpacity>
  );
};


const renderSectionHeader = ({ section: { title, icon, bgColor } }) => (
    <View style={[styles.header, { backgroundColor: bgColor }]}>
      <MaterialCommunityIcons name={icon} size={26} color="#FFFFFF" />
      <Text style={styles.headerText}>{title}</Text>
    </View>
);


const App = () => {
  return (
      <View style={styles.container}>
        <View style={styles.titleBar}>
          <MaterialCommunityIcons name="volleyball" size={30} color="#FFB703" />
          <Text style={styles.titleText}>Volleyball Skills</Text>
        </View>

        <SectionList
            sections={datasource}
            renderItem={renderItem}
            renderSectionHeader={renderSectionHeader}
            contentContainerStyle={styles.listPadding}
        />
      </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#F1FAEE',
  },
  titleBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  titleText: {
    fontSize: 26,
    fontWeight: 'bold',
    marginLeft: 8,
    color: '#1D3557',
  },
  listPadding: {
    paddingHorizontal: 12,
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginTop: 12,
    borderRadius: 8,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginTop: 10,
    overflow: 'hidden',        
    borderWidth: 1,
    borderColor: '#DDDDDD',
  },
  cardImage: {
    width: '100%',
    height: 180,
  },
  cardText: {
    padding: 10,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1D3557',
  },
  itemDesc: {
    fontSize: 14,
    color: '#555555',
    marginTop: 4,
  },
});

export default App;
