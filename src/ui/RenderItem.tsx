import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  Alert,
  Image,
  ActivityIndicator,
} from 'react-native';
import { getLocation } from '../../utils/location';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../types/navigation';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useContext } from 'react';
import loadingContext from '../context';
import { useEffect } from 'react';

const formatCreatedDate = (rawDate: string): string => {
  if (!rawDate) return '';

  const date = new Date(rawDate);

  if (isNaN(date.getTime())) {
    return rawDate; // fallback if invalid
  }

  // Format: DD/MM/YYYY HH:mm AM/PM
  return new Intl.DateTimeFormat('en-ind', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);
};

type DetailsTicketScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ticketdetails'
>;

const RenderItem = ({ item }: { item: any }) => {
  const { setLoading, loading } = useContext(loadingContext);
  useEffect(() => {
    console.log('Loading changed:', loading);
  }, [loading]);

  const navigate = useNavigation<DetailsTicketScreenNavigationProp>();

  const checkLocation = async (item: any) => {
    try {
      setLoading(true);
      console.log(loading);
      const coords: any = await getLocation();
      if (item.latitude && item.longitude) {
        const latDiff = Math.abs(coords.latitude - parseFloat(item.latitude));
        const longDiff = Math.abs(
          coords.longitude - parseFloat(item.longitude),
        );
        if (latDiff <= 0.001 && longDiff <= 0.001) {
          navigate.navigate('ticketdetails');
        } else {
          Alert.alert(
            'Location Mismatch',
            `Your current location does not match the ticket location.\n\nTicket Location: (${
              item.latitude
            }, ${item.longitude})\nYour Location: (${coords.latitude.toFixed(
              4,
            )}, ${coords.longitude.toFixed(4)})`,
          );
        }
      }
    } catch (err) {
      console.error('Error getting location:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <TouchableOpacity
        style={styles.card}
        onPress={() => {
          checkLocation(item);
        }}
      >
        <InfoRow label="Ticket ID" value={item.formatedticket_id} />
        <InfoRow label="Assigned User ID" value={item.assigned_user_id} />
        <InfoRow label="Landmark" value={item.landmark} />
        {/* <InfoRow label="Created Date" value={formatCreatedDate(item.created_date)} /> */}

        <View style={styles.row}>
          <Text style={styles.label}>{'Created Date'}</Text>
          <Text style={styles.value}>
            : {formatCreatedDate(item.created_date)}
          </Text>
        </View>

        <InfoRow label="Status" value={item.status} />

        <InfoRow label="User" value={item.username} />

        <Text style={styles.label}>Image:</Text>

        <View style={styles.imageWrapper}>
          {item.image_url && (
            <Image source={{ uri: item.image_url }} style={styles.image} />
          )}
        </View>
        <View style={styles.latLongRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.labelInline}>
              Latitude: <Text style={styles.value}>{item.latitude}</Text>
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.labelInline}>
              Longitude: <Text style={styles.value}>{item.longitude}</Text>
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const InfoRow = ({ label, value }: { label: string; value: string }) => (
  <View style={rowStyles.row}>
    <Text style={rowStyles.label}>{label}</Text>
    <Text style={[rowStyles.value, { textTransform: 'capitalize' }]}>
      : {value}
    </Text>
  </View>
);

const rowStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  label: {
    fontWeight: '600',
    color: '#333',
    width: 140,
  },
  value: {
    color: '#555',
    flex: 1,
    flexWrap: 'wrap',
  },
});

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f4f4f4',
    width: '100%',
    height: '100%',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heading: {
    fontSize: 20,
    fontWeight: '600',
    marginVertical: 10,
    color: '#222',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    marginBottom: 20,
    marginVertical: 15,
    marginHorizontal: 10,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  label: {
    fontWeight: '600',
    color: '#333',
    width: 140,
  },
  value: {
    color: '#555',
    flex: 1,
    flexWrap: 'wrap',
  },
  imageWrapper: {
    width: '100%',
    height: 200,
    marginVertical: 10,
    borderRadius: 8,
    backgroundColor: '#f6f6f6',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageLoader: {
    position: 'absolute',
    zIndex: 10,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  noImageText: {
    position: 'absolute',
    top: '20%',
    width: '60%',
    height: '60%',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: 280,
    padding: 20,
    borderRadius: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  modalMessage: {
    fontSize: 16,
    marginBottom: 20,
    color: '#333',
    textAlign: 'justify',
  },
  modalButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#007bff',
    borderRadius: 6,
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  latLongRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  labelInline: {
    fontWeight: '600',
    color: '#333',
  },
  logoutBtn: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  refreshBtn: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  filterBtn: {
    position: 'absolute',
    top: 25,
    right: 20,
  },
  filterMainView: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    // backgroundColor: '#FFFFFF',
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chooseButton: {
    borderWidth: 1,
    borderColor: '#4299E1',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    width: '40%',
    height: 40,
  },
  chooseButtonText: {
    color: '#4299E1',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  filterView: {
    backgroundColor: '#FFFFFF',
    position: 'absolute',
    top: 10,
    right: 10,
    width: '40%',
    borderRadius: 10,
    padding: 10,
    // height: 200
  },
  commentContainer: {
    marginTop: 10,
    backgroundColor: '#f9f9f9',
    padding: 10,
    borderRadius: 8,
    borderColor: '#ddd',
    borderWidth: 1,
  },
  commentLabel: {
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  commentText: {
    color: '#555',
    fontSize: 14,
    lineHeight: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginHorizontal: 10,
    marginBottom: 10,
    top: 20,
    width: '85%',
    elevation: 2,
  },

  clearButton: {
    padding: 4,
  },
  searchFilterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
    marginBottom: 10,
    marginTop: 20,
  },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingHorizontal: 12,
    height: 40,
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },

  filterText: {
    fontSize: 14,
    color: '#666',
  },
});
export default RenderItem;
