import Geolocation from '@react-native-community/geolocation';
import {BloodRequest} from '../types/request';
import {geocodeLocation} from '../services/location/location';
import {Linking} from 'react-native';

let userLocation = {lat: 0, lng: 0};

Geolocation.getCurrentPosition(
  async info => {
    await geocodeLocation(info.coords.latitude, info.coords.longitude);
    userLocation = {lat: info.coords.latitude, lng: info.coords.longitude};
  },
  err => {
    console.log(err.PERMISSION_DENIED);
    if (err.PERMISSION_DENIED) {
      Linking.sendIntent('android.settings.LOCATION_SOURCE_SETTINGS');
    }
  },
);

type FilterOptions = {
  requests: BloodRequest[];
  userBloodGroup?: string;
  filterBy: 'nearest' | 'farthest' | 'urgent' | 'recent';
  selectedBloodGroup?: string;
};

const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number => {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = (lat2 - lat1) * (Math.PI / 180); // Degrees to radians
  const dLon = (lon2 - lon1) * (Math.PI / 180); // Degrees to radians
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Distance in kilometers
};

const filterRequests = ({
  requests,
  userBloodGroup,
  filterBy,
  selectedBloodGroup,
}: FilterOptions): BloodRequest[] => {
  let filtered = requests.filter(r => {
    if (!r.createdBy) return false;

    // If selectedBloodGroup is set, use that
    if (selectedBloodGroup) {
      return r.bloodGroup === selectedBloodGroup;
    }

    // Otherwise, fallback to user's blood group
    if (userBloodGroup) {
      return r.bloodGroup === userBloodGroup;
    }

    // If neither is set, show all
    return true;
  });

  // Add distance calculation for each request
  filtered = filtered.map(r => {
    const distance = calculateDistance(
      userLocation.lat,
      userLocation.lng,
      r?.coordinates?.lat ?? 0, // assuming r.location has lat and lon properties
      r?.coordinates?.lng ?? 0,
    );
    return {...r, distance}; // Attach the distance to each request
  });

  // Sorting based on the filter criteria
  switch (filterBy) {
    case 'nearest':
      filtered = filtered
        .sort((r: any, b: any) => r.distance - b.distance)
        .filter((r: any) => {
          console.log('Distance:', r.distance);

          return r.distance < 20;
        });

      break;
    case 'farthest':
      filtered = filtered
        .map(r => {
          const distance = calculateDistance(
            userLocation.lat,
            userLocation.lng,
            r?.coordinates?.lat ?? 0,
            r?.coordinates?.lng ?? 0,
          );
          return {...r, distance}; // attach distance
        })
        .sort((a: any, b: any) => b.distance - a.distance); // sort farthest first
      break;
    case 'urgent':
      filtered = filtered
        .filter(r => r.amount > 3) // Urgency based on amount
        .sort((a, b) => b.amount - a.amount);
      break;
    case 'recent':
      filtered.sort(
        (r: any, b: any) =>
          new Date(r.createdAt).getTime() - new Date(b.dateTime).getTime(),
      );
      break;
    default:
      return requests;
  }

  return filtered;
};

export default filterRequests;
