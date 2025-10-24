export type User = {
  _id: string;
  name: string;
  email: string;
  phoneNumber: string;
  bloodGroup: string;
  bloodDisease: string[];
  dateOfBirth: string;
  eligible: boolean;
  lastDonationDate: string | null;
  verified: boolean;
  donations: number;
  height: number;
  weight: number;
  bmi: number;
  bloodReports: string[];
  health: string;
};
