import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, SectionList, TouchableOpacity, Image, StatusBar } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { datasource } from './Data.js';

const Home = ({ navigation }) => {
  // Redraw the list every time we come back to Home
  const [refresh, setRefresh] = useState(0);
  useEffect(() => {
    return navigation.addListener('focus', () => setRefresh(refresh => refresh + 1));
  }, [navigation]);

  // renderItem is INSIDE Home so it can use navigation
  const renderItem = ({ item, index, section }) => {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => {
          navigation.navigate('Edit', { index: index, type: section.title, key: item.key, desc: item.desc });
        }}
      >
        {item.image ? (
          <Image source={item.image} style={styles.cardImage} />
        ) : (
          <View style={styles.noImage}>
            <MaterialCommunityIcons name='image-off-outline' size={40} color='#999999' />
          </View>
        )}
        <View style={styles.cardText}>
          <Text style={styles.itemName}>{item.key}</Text>
          <Text style={styles.itemDesc}>{item.desc}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar />
      <View style={styles.titleBar}>
        <MaterialCommunityIcons name='volleyball' size={30} color='#FFB703' />
        <Text style={styles.titleText}>Volleyball Skills</Text>
      </View>

      <TouchableOpacity style={styles.addButton} onPress={() => { navigation.navigate('Add'); }}>
        <Text style={styles.addButtonText}>+ Add Skill</Text>
      </TouchableOpacity>

      <SectionList
        sections={datasource}
        extraData={refresh}
        renderItem={renderItem}
        renderSectionHeader={({ section: { title, icon, bgColor } }) => (
          <View style={[styles.header, { backgroundColor: bgColor }]}>
            <MaterialCommunityIcons name={icon} size={26} color='#FFFFFF' />
            <Text style={styles.headerText}>{title}</Text>
          </View>
        )}
        contentContainerStyle={styles.listPadding}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, backgroundColor: '#F1FAEE' },
  titleBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  titleText: { fontSize: 26, fontWeight: 'bold', marginLeft: 8, color: '#1D3557' },
  addButton: { backgroundColor: '#FFB703', marginHorizontal: 12, padding: 12, borderRadius: 8, alignItems: 'center' },
  addButtonText: { fontSize: 18, fontWeight: 'bold', color: '#1D3557' },
  listPadding: { paddingHorizontal: 12, paddingBottom: 30 },
  header: { flexDirection: 'row', alignItems: 'center', padding: 10, marginTop: 12, borderRadius: 8 },
  headerText: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginLeft: 8 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 10, marginTop: 10, overflow: 'hidden', borderWidth: 1, borderColor: '#DDDDDD' },
  cardImage: { width: '100%', height: 180 },
  noImage: { height: 100, backgroundColor: '#EEEEEE', justifyContent: 'center', alignItems: 'center' },
  cardText: { padding: 10 },
  itemName: { fontSize: 18, fontWeight: 'bold', color: '#1D3557' },
  itemDesc: { fontSize: 14, color: '#555555', marginTop: 4 },
});

export default Home;
