/*
Динамічне отримання та відображення списку завдань:
Напишіть код прямо у Expo Snack (https://snack.expo.dev/) 
та після перевірки вставте результат у ваш поточний файл.

Вимоги:
- Використати React Native компоненти:
    - TextInput для введення числа — кількості завдань для запиту;
    - Button для виконання запиту;
    - FlatList для відображення списку завдань.
- Керувати станом за допомогою useState та useEffect:
    - tasks — масив отриманих завдань;
    - error — для обробки помилок.
    - loading — для індикації завантаження;
- При натисканні кнопки робити запит на API https://jsonplaceholder.typicode.com/todos?_limit=<число з TextInput> та оновлювати список tasks.
  Приклад запиту: якщо у TextInput введено 5, URL буде https://jsonplaceholder.typicode.com/todos?_limit=5
- Відобразити:
    - повідомлення про завантаження, коли loading === true;
    - повідомлення про помилку, якщо error не порожній;
    - список завдань через FlatList, показуючи title кожного елемента.
*/

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

export default function App() {
  const [limit, setLimit] = useState('5');
  const [query, setQuery] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query === null) return;

    setLoading(true);
    setError('');

    fetch(`https://jsonplaceholder.typicode.com/todos?_limit=${query.count}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP помилка: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => setTasks(data))
      .catch((err) => {
        setTasks([]);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [query]);

  const handlePress = () => {
    const count = parseInt(limit, 10);
    if (Number.isNaN(count) || count <= 0) {
      setError('Введіть додатне число');
      setTasks([]);
      return;
    }
    // новий об'єкт, щоб useEffect спрацював навіть для того самого числа
    setQuery({ count });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Список завдань</Text>

      <TextInput
        style={styles.input}
        value={limit}
        onChangeText={setLimit}
        keyboardType="numeric"
        placeholder="Кількість завдань"
      />

      <Button title="Завантажити" onPress={handlePress} />

      {loading && (
        <View style={styles.status}>
          <ActivityIndicator size="small" />
          <Text>Завантаження...</Text>
        </View>
      )}

      {!!error && <Text style={[styles.status, styles.error]}>Помилка: {error}</Text>}

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text style={styles.item}>
            {item.id}. {item.title}
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
  },
  status: {
    marginVertical: 10,
  },
  error: {
    color: 'red',
  },
  item: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
});
