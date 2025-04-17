import {BloodRequest} from '../types/request'; // adjust path
type BloodRequestWithDistance = BloodRequest & {distance: number};

type FilterOptions = {
  requests: BloodRequestWithDistance[];
  userBloodGroup?: string;
  filterBy: 'nearest' | 'farthest' | 'urgent' | 'recent';
  selectedBloodGroup?: string;
};

const filterRequests = ({
  requests,
  userBloodGroup,
  filterBy,
  selectedBloodGroup,
}: FilterOptions): BloodRequestWithDistance[] => {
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
      filtered.sort(
        (a, b) =>
          new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime(),
      );
      break;
    default:
      return requests;
  }

  return filtered;
};

export default filterRequests;
