import React from 'react';
import { View, StyleSheet, ActivityIndicator, FlatList } from 'react-native';
import RenderItem from '../ui/RenderItem';
import { useContext } from 'react';
import loadingContext from '../context';

const dummyTickets = [
  {
    ticket_id: 'TCKT001',
    formatedticket_id: 'TK-001',
    assigned_user_id: 'USR123',
    landmark: 'Near Central Park',
    created_date: '2025-09-10T14:48:00.000Z',
    status: 'Open',
    username: 'John Doe',
    image_url:
      'https://media.istockphoto.com/id/95658927/photo/a-large-pot-hole-filled-with-water-on-an-asphalt-road.jpg?s=612x612&w=0&k=20&c=o4V3HZV1HqlopqwJ7DsI8BuwD7k26UKthAZ_FSn8SrY=',
    latitude: '40.7128',
    longitude: '-74.0060',
  },
  {
    ticket_id: 'TCKT002',
    formatedticket_id: 'TK-002',
    assigned_user_id: 'USR456',
    landmark: 'Times Square',
    created_date: '2025-09-08T10:15:00.000Z',
    status: 'In Progress',
    username: 'Jane Smith',
    image_url: 'https://blogs-images.forbes.com/laurenfix/files/2018/04/Pothole-damage.png', 
    latitude: '40.7580',
    longitude: '-73.9855',
  },
  {
    ticket_id: 'TCKT003',
    formatedticket_id: 'TK-003',
    assigned_user_id: 'USR789',
    landmark: '5th Avenue',
    created_date: '2025-09-05T18:30:00.000Z',
    status: 'Closed',
    username: 'Mike Johnson',
    image_url: 'https://t3.ftcdn.net/jpg/02/01/41/92/360_F_201419237_YkYllKIEwJYpm4RfY1TSuBOqvfSAmXkB.jpg',
    latitude: '40.7742',
    longitude: '-73.9654',
  },
];

const PothHole: React.FC = () => {
    const { loading } = useContext(loadingContext);
    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#0057D9" />
            </View>
        );
    }
  return (
    <View style={styles.container}>
      <FlatList
        data={dummyTickets}
        renderItem={({ item }) => <RenderItem item={item} />}
        keyExtractor={item => item.ticket_id.toString()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  pothole: {
    width: 80,
    height: 40,
    backgroundColor: '#444',
    borderRadius: 40,
    borderWidth: 4,
    borderColor: '#222',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 8,
  },
});

export default PothHole;
