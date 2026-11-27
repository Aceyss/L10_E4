import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import { datasource } from './Data.js';

const Add = ({ navigation }) => {
  const [skill, setSkill] = useState('');
  const [desc, setDesc] = useState('');
  const [type, setType] = useState('Attack');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Skill</Text>

      <Text style={styles.label}>Skill:</Text>
      <TextInput style={styles.input} onChangeText={(text) => setSkill(text)} />

      <Text style={styles.label}>Description:</Text>
      <TextInput style={[styles.input, styles.multiline]} multiline onChangeText={(text) => setDesc(text)} />

      <Text style={styles.label}>Type:</Text>
      <View style={styles.input}>
        <RNPickerSelect
          value={type}
          onValueChange={(value) => setType(value)}
          items={[
            { label: 'Attack', value: 'Attack' },
            { label: 'Defence', value: 'Defence' },
          ]}
        />
      </View>

      <TouchableOpacity
        style={styles.submitButton}
        onPress={() => {
          let item = { key: skill, desc: desc, image: null };
          let indexnum = 1;
          if (type == 'Attack') {
            indexnum = 0;
          }
          datasource[indexnum].data.push(item);
          navigation.navigate('Home');
        }}
      >
        <Text style={styles.buttonText}>SUBMIT</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, padding: 16, backgroundColor: '#F1FAEE' },
  title: { fontSize: 26, fontWeight: 'bold', color: '#1D3557', textAlign: 'center', marginBottom: 10 },
  label: { fontSize: 16, fontWeight: 'bold', color: '#1D3557', marginTop: 12, marginBottom: 6 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#CCCCCC', borderRadius: 8, padding: 10, fontSize: 16 },
  multiline: { height: 100, textAlignVertical: 'top' },
  submitButton: { backgroundColor: '#1D3557', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 24 },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});

export default Add;
