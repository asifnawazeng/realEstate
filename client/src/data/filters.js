export const propertyTypes = [
  "House",
  "Apartment",
  "Condo",
  "Townhouse",
  "Villa",
  "Land",
  "Commercial",
];

export const amenities = [
  "Swimming Pool",
  "Gym",
  "Parking",
  "Garden",
  "Balcony",
  "Terrace",
  "Air Conditioning",
  "Heating",
  "Security",
  "Wi-Fi",
  "Elevator",
  "Furnished",
];

export const priceRanges = [
  { min: 0, max: 100000, label: "Under $100K" },
  { min: 100000, max: 300000, label: "$100K - $300K" },
  { min: 300000, max: 500000, label: "$300K - $500K" },
  { min: 500000, max: 1000000, label: "$500K - $1M" },
  { min: 1000000, max: Infinity, label: "Over $1M" },
];

export const bedrooms = [
  { value: 1, label: "1 Bedroom" },
  { value: 2, label: "2 Bedrooms" },
  { value: 3, label: "3 Bedrooms" },
  { value: 4, label: "4 Bedrooms" },
  { value: 5, label: "5+ Bedrooms" },
];

export const bathrooms = [
  { value: 1, label: "1 Bathroom" },
  { value: 2, label: "2 Bathrooms" },
  { value: 3, label: "3 Bathrooms" },
  { value: 4, label: "4+ Bathrooms" },
];
