import GeoLocation from 'react-native-geolocation-service';
import { PermissionsAndroid, Platform } from 'react-native';
import type { PermissionStatus } from 'react-native/Libraries/PermissionsAndroid/PermissionsAndroid';

const hasLocationPermission = async () => {
  if (Platform.OS === 'ios') return true;
  if (Platform.OS === 'android' && Platform.Version < 23) return true;

  const hasPermission: Boolean = await PermissionsAndroid.check(
    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
  );
  if (hasPermission) return true;

  const granted: PermissionStatus = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    {
      title: 'Location Permission',
      message: 'This app needs access to your location.',
      buttonNeutral: 'Ask Me Later',
      buttonNegative: 'Cancel',
      buttonPositive: 'OK',
    },
  );
  return granted === PermissionsAndroid.RESULTS.GRANTED;
};

const getLocation = async () => {
  const hasPermission = await hasLocationPermission();
  if (!hasPermission) return null;

  return new Promise((resolve, reject) => {
    GeoLocation.getCurrentPosition(
      position => {
        resolve(position.coords);
      },
      error => {
        reject(error);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
    );
  });
};

export { getLocation, hasLocationPermission };
