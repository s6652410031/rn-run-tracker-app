import { useEffect, useState, useLocalSearchParams, useNavigation } from 'react';
import { 
  View, 
  Text, 
  Image, 
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView
} from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../supabase';
import { Run } from '../types';

export default function RunDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const navigation = useNavigation();
  const [run, setRun] = useState<Run | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (id) {
      fetchRunDetails();
    }
  }, [id]);

  const fetchRunDetails = async () => {
    try {
      const { data, error } = await supabase
        .from('runs')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error('Error fetching run:', error);
        Alert.alert('Error', 'ไม่สามารถโหลดข้อมูลได้');
        return;
      }

      setRun(data);
    } catch (error) {
      console.error('Error:', error);
      Alert.alert('Error', 'เกิดข้อผิดพลาด');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'ยืนยันการลบ',
      'คุณแน่ใจหรือไม่ที่จะลบรายการนี้?',
      [
        { text: 'ยกเลิก', style: 'cancel' },
        { 
          text: 'ลบ', 
          style: 'destructive',
          onPress: deleteRun 
        },
      ]
    );
  };

  const deleteRun = async () => {
    if (!id) return;

    setDeleting(true);

    try {
      // Delete image from storage if exists
      if (run?.image_url) {
        const imagePath = run.image_url.split('/storage/v1/object/public/run_bk/')[1];
        if (imagePath) {
          await supabase.storage.from('run_bk').remove([imagePath]);
        }
      }

      // Delete from database
      const { error } = await supabase
        .from('runs')
        .delete()
        .eq('id', id);

      if (error) {
        Alert.alert('Error', 'ไม่สามารถลบข้อมูลได้');
        console.error('Error:', error);
        return;
      }

      Alert.alert('Success', 'ลบข้อมูลสำเร็จ', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error) {
      console.error('Error:', error);
      Alert.alert('Error', 'เกิดข้อผิดพลาด');
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </View>
    );
  }

  if (!run) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>ไม่พบข้อมูล</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: run.image_url || 'https://via.placeholder.com/400x300' }}
        style={styles.image}
        resizeMode="cover"
      />
      
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.location}>{run.location}</Text>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>📅 วันที่:</Text>
            <Text style={styles.detailValue}>{formatDate(run.run_date)}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>🏃 ระยะทาง:</Text>
            <Text style={styles.detailValue}>{run.distance} กม.</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>🕐 ช่วงเวลา:</Text>
            <Text style={styles.detailValue}>
              {run.time_of_day === 'เช้า' ? '🌅 เช้า' : '🌇 เย็น'}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.deleteButton, deleting && styles.deleteButtonDisabled]}
          onPress={handleDelete}
          disabled={deleting}
        >
          {deleting ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.deleteButtonText}>ลบรายการนี้</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: '#666',
  },
  image: {
    width: '100%',
    height: 300,
  },
  content: {
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  location: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 16,
    color: '#666',
    marginRight: 8,
  },
  detailValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  deleteButton: {
    backgroundColor: '#f44336',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  deleteButtonDisabled: {
    opacity: 0.7,
  },
  deleteButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

