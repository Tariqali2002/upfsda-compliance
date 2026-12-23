export type StockStatus = "In Stock" | "Limited";
export type FilterTab = "All" | StockStatus;

export interface Medicine {
  id: string;
  brandName: string;
  genericSalt: string;
  packSize: string;
  category: string;
  status: StockStatus;
}

export interface StoreInfo {
  name: string;
  tagline: string;
  proprietor: string;
  address: string;
  phone: string;
  circularRef: string;
  dlForm20: string;
  dlForm20ValidTill: string;
  dlForm21: string;
  dlForm21ValidTill: string;
  pharmacist: {
    name: string;
    uppcRegNo: string;
    photoSrc: string;
  };
}