export type CampaignCreate = {
  name?: string;
  language?: string;
  startDate?: string;
  endDate?: string;
  coordinators?: string;
  description?: string;
  rules?: string;
  isPublic?: boolean;
};

export const initialCampaignCreate: CampaignCreate = {
  name: "",
  language: "",
  startDate: "",
  endDate: "",
  coordinators: "",
  description: "",
  rules: "",
  isPublic: true,
};