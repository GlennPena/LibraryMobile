import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function FormScreen({ navigation }) {
  const [form, setForm] = useState({
    title: '',
    author: '',
    isbn: '',
    published_date: '',
    genre: ''
  });

  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Add Book Record</Text>
      <TextInput placeholder="Title" style={styles.input}
        value={form.title} onChangeText={(v) => handleChange('title', v)} />
      <TextInput placeholder="Author" style={styles.input}
        value={form.author} onChangeText={(v) => handleChange('author', v)} />
      <TextInput placeholder="ISBN" style={styles.input}
        value={form.isbn} onChangeText={(v) => handleChange('isbn', v)} />
      <TextInput placeholder="Published Date (YYYY-MM-DD)" style={styles.input}
        value={form.published_date} onChangeText={(v) => handleChange('published_date', v)} />
      <TextInput placeholder="Genre" style={styles.input}
        value={form.genre} onChangeText={(v) => handleChange('genre', v)} />
      
      <Button
        title="Submit"
        onPress={() => navigation.navigate("Confirmation", { form })}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow: 1, 
    justifyContent: 'center', 
    padding: 30, 
    backgroundColor: '#e6dc53ff',
  },

  heading: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 20, 
    textAlign: 'center',
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#aaa', 
    borderRadius: 15, 
    padding: 10, 
    marginBottom: 10, 
    backgroundColor: '#ffffff',
  }
});
