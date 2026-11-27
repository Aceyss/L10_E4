import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import { datasource } from './Data.js';

const Edit = ({ navigation, route }) => {
  const [skill, setSkill] = useState(route.params.key);
  const [desc, setDesc] = useState(route.params.desc);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Edit Skill</Text>

      <Text style={styles.label}>Skill:</Text>
      <TextInput style={styles.input} value={skill} onChangeText={(text) => setSkill(text)} />

      <Text style={styles.label}>Description:</Text>
      <TextInput style={[styles.input, styles.multiline]} multiline value={desc} onChangeText={(text) => setDesc(text)} />

      <View style={{ flexDirection: 'row' }}>
        <View style={{ margin: 10, flex: 1 }}>
          <TouchableOpacity
            style={[styles.button, styles.saveButton]}
            onPress={() => {
              let indexnum = 1;
              if (route.params.type == 'Attack') {
                indexnum = 0;
              }
              datasource[indexnum].data[route.params.index].key = skill;
              datasource[indexnum].data[route.params.index].desc = desc;
              navigation.navigate('Home');
            }}
          >
            <Text style={styles.buttonText}>SAVE</Text>
          </TouchableOpacity>
        </View>

        <View style={{ margin: 10, flex: 1 }}>
          <TouchableOpacity
            style={[styles.button, styles.deleteButton]}
            onPress={() => {
              let indexnum = 1;
              if (route.params.type == 'Attack') {
                indexnum = 0;
              }
              Alert.alert('Are you sure?', '', [
                {
                  text: 'Yes',
                  onPress: () => {
                    datasource[indexnum].data.splice(route.params.index, 1);
                    navigation.navigate('Home');
                  },
                },
                { text: 'No' },
              ]);
            }}
          >
            <Text style={styles.buttonText}>DELETE</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, padding: 16, backgroundColor: '#F1FAEE' },
  title: { fontSize: 26, fontWeight: 'bold', color: '#1D3557', textAlign: 'center', marginBottom: 10 },
  label: { fontSize: 16, fontWeight: 'bold', color: '#1D3557', marginTop: 12, marginBottom: 6 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#CCCCCC', borderRadius: 8, padding: 10, fontSize: 16 },
  multiline: { height: 100, textAlignVertical: 'top' },
  button: { padding: 14, borderRadius: 8, alignItems: 'center' },
  saveButton: { backgroundColor: '#1D3557' },
  deleteButton: { backgroundColor: '#E63946' },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});

export default Edit;
