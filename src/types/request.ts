export type BloodRequest = {
  _id: string;
  forSomeoneElse: boolean;
  name: string;
  bloodGroup: string;
  amount: number;
  dateTime: string; // ISO date string
  hospitalName: string;
  reason: string;
  createdBy: {_id: string; name: string; phoneNumber: string}; // ObjectId as a string
  status: string;
  coordinates: {
    lat?: number;
    lng?: number;
  };
  distance: number;
};
