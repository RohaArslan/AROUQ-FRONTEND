import { BloodRequest } from '../types/request'; // adjust path
import {serverTimestamp} from 'firebase/firestore';
type BloodRequestWithDistance = BloodRequest & { distance: number };

type FilterOptions = {
  requests: BloodRequest[];
  userBloodGroup?: string;
  currentLocation?: {
    latitude: number;
    longitude: number;
  };
  filterBy: 'nearest' | 'farthest' | 'urgent' | 'recent';
  selectedBloodGroup?: string;
};

// Function to calculate distance between two points (lat, lng) in kilometers
const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371; // Radius of the Earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLng = (lon2 - lon1) * (Math.PI / 180);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
            Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Distance in km
};

const filterRequests = ({
  requests,
  userBloodGroup,
  currentLocation,
  filterBy,
  selectedBloodGroup,
}: FilterOptions): BloodRequest[] => {
//if (!currentLocation) return requests;
let filtered: BloodRequestWithDistance[] = requests
  .filter(r => {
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
  })
  .map(r => {
    const distance = currentLocation
      ? calculateDistance(
          currentLocation.latitude,
          currentLocation.longitude,
          r.coordinates.lat,
          r.coordinates.lng,
        )
      : Infinity; 

    return {...r, distance};
  });

  switch (filterBy) {
    case 'nearest':
      filtered.sort((a, b) => a.distance - b.distance);
      break;
    case 'farthest':
      filtered.sort((a, b) => b.distance - a.distance);
      break;
    case 'urgent':
      filtered = filtered
        .filter(r => r.amount > 3)
        .sort((a, b) => b.amount - a.amount);
      break;
    case 'recent':
       filtered.sort((a, b) => new Date(b.dateTime) - new Date(a.dateTime));
console.log(
  'Sorted by recent:',
  filtered.map(f => f.dateTime),
);

      break;
  }
console.log(
  'Final filtered list:',
  filtered.map(r => ({
    bloodGroup: r.bloodGroup,
    dateTime: r.dateTime,
    distance: r.distance,
    amount: r.amount,
  })),
);

  return filtered;
};

export default filterRequests;
