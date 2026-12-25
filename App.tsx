import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

// The usual React Native way to upload a photo. The file doesn't have to exist:
// fetch refuses the object before it reads anything or goes online.
async function upload() {
  const form = new FormData();
  form.append('photo', { uri: 'file:///photo.jpg', name: 'photo.jpg', type: 'image/jpeg' } as any);
  try {
    const response = await fetch('https://example.com', { method: 'POST', body: form });
    return `Sent, status ${response.status}`;
  } catch (error) {
    return String(error);
  }
}

export default function App() {
  const [result, setResult] = useState('Uploading…');
  useEffect(() => {
    upload().then(setResult);
  }, []);
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#fff' },
  text: { fontSize: 18 },
});
