import { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator
} from 'react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { supabase } from '../supabase';
import { TimeOfDay } from '../types';
import { v4 as uuidv4 } from 'uuid';

export default function AddRunScreen() {
  const [location, setLocation] = useState('');
  const [distance, setDistance] = useState('');
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('เช้า');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'กรุณาอนุญาตการเข้าถึงรูปภาพ');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  };

  const uploadImage = async (uri: string): Promise<string | null> => {
    try {
      const response = await fetch(uri);
      const blob = await response.blob();
      
      const fileName = `${uuidv4()}.jpg`;
      const filePath = `runs/${fileName}`;
      
      const { error: uploadError } = await supabase.storage
        .from('run_bk')
        .upload(filePath, blob, {
          contentType: 'image/jpeg',
          upsert: false,
        });

      if (uploadError) {
        console.error('Upload error:', uploadError);
        return null;
      }

      const { data } = supabase.storage
        .from('run_bk')
        .getPublicUrl(filePath);

      return data.publicUrl;
    } catch (error) {
      console.error('Error uploading image:', error);
      return null;
    }
  };

  const handleSave = async () => {
    if (!location.trim()) {
      Alert.alert('Error', 'กรุณากรอกสถานที่');
      return;
    }

    if (!distance.trim() || isNaN(Number(distance))) {
      Alert.alert('Error', 'กรุณากรอกระยะทางที่ถูกต้อง');
      return;
    }

    setLoading(true);

    try {
      let imageUrl = '';
      
      if (imageUri) {
        const uploadedUrl = await uploadImage(imageUri);
        if (uploadedUrl) {
          imageUrl = uploadedUrl;
        }
      }

      const today = new Date().toISOString().split('T')[0];

      const { error } = await supabase
        .from('runs')
        .insert([
          {
            location: location.trim(),
            distance: Number(distance),
            time_of_day: timeOfDay,
            run_date: today,
            image_url: imageUrl,
          },
        ]);

      if (error) {
        Alert.alert('Error', 'เกิดข้อผิดพลาดในการบันทึกข้อมูล');
        console.error('Error:', error);
        return;
      }

      Alert.alert('Success', 'บันทึกข้อมูลสำเร็จ', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error) {
      console.error('Error:', error);
      Alert.alert('Error', 'เกิดข้อผิดพลาด');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.image} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>📷</Text>
            <Text style={styles.placeholderLabel}>เลือกรูปภาพ</Text>
          </View>
        )}
      </TouchableOpacity>

      <View style={styles.form}>
        <Text style={styles.label}>สถานที่</Text>
        <TextInput
          style={styles.input}
          value={location}
          onChangeText={setLocation}
          placeholder="กรอกสถานที่วิ่ง"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>ระยะทาง (กม.)</Text>
        <TextInput
          style={styles.input}
          value={distance}
          onChangeText={setDistance}
          placeholder="กรอกระยะทาง"
          placeholderTextColor="#999"
          keyboardType="numeric"
        />

        <Text style={styles.label}>ช่วงเวลา</Text>
        <View style={styles.timePicker}>
          <TouchableOpacity
            style={[
              styles.timeOption,
              timeOfDay === 'เช้า' && styles.timeOptionSelected
            ]}
            onPress={() => setTimeOfDay('เช้า')}
          >
            <Text style={[
              styles.timeText,
              timeOfDay === 'เช้า' && styles.timeTextSelected
            ]}>
              🌅 เช้า
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.timeOption,
              timeOfDay === 'เย็น' && styles.timeOptionSelected
            ]}
            onPress={() => setTimeOfDay('เย็น')}
          >
            <Text style={[
              styles.timeText,
              timeOfDay === 'เย็น' && styles.timeTextSelected
            ]}>
              🌇 เย็น
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleSave}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.buttonText}>บันทึกข้อมูล</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    padding: 20,
  },
  imagePicker: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
    backgroundColor: '#f5f5f5',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 50,
  },
  placeholderLabel: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  form: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
    color: '#333',
  },
  timePicker: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },
  timeOption: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  timeOptionSelected: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  timeText: {
    fontSize: 16,
    color: '#333',
  },
  timeTextSelected: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

