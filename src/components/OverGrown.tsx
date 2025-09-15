import React, { use } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import RenderItem from '../ui/RenderItem';
import { useContext } from 'react';
import loadingContext from '../context';
import { ActivityIndicator } from 'react-native';

const dummyOvergrownTrees = [
  {
    ticket_id: 'OGT001',
    formatedticket_id: 'OGT-001',
    assigned_user_id: 'USR111',
    landmark: 'Near Riverside Park',
    created_date: '2025-09-11T11:05:00.000Z',
    status: 'Open',
    username: 'Sneha Kulkarni',
    image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW9AmlSDeUacGBKtQ4hInkJrwJ_TY1ok2fmQ&s',
    latitude: '18.6468',
    longitude: '73.7677',
  },
  {
    ticket_id: 'OGT002',
    formatedticket_id: 'OGT-002',
    assigned_user_id: 'USR222',
    landmark: 'Church Street',
    created_date: '2025-09-08T15:30:00.000Z',
    status: 'In Progress',
    username: 'Arjun Mehta',
    image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuAbemroeA8BIqjCp7tLbTuPJXojdr0ouuhA&s',
    latitude: '51.5074',
    longitude: '-0.1278',
  },
  {
    ticket_id: 'OGT003',
    formatedticket_id: 'OGT-003',
    assigned_user_id: 'USR333',
    landmark: 'Greenwood Colony',
    created_date: '2025-09-05T08:50:00.000Z',
    status: 'Closed',
    username: 'Fatima Khan',
    image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVQGyh2LqelXE2mWeJCqmKGCtFtcv32QVOqA&s',
    latitude: '48.8566',
    longitude: '2.3522',
  },
];


const EncroachmentPage = () => {
    const { loading } = useContext(loadingContext);
    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#0057D9" />
            </View>
        );
    }
    return (
        <SafeAreaView style={styles.container}>
           <FlatList
              data={dummyOvergrownTrees}
              renderItem={({ item }) => <RenderItem item={item} />}
              keyExtractor={item => item.ticket_id.toString()}
           />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    content: {
        padding: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 16,
        color: '#222',
    },
    description: {
        fontSize: 16,
        color: '#444',
        marginBottom: 24,
    },
});

export default EncroachmentPage;