// Sample data. Replace with API results once the backend has a rooms endpoint.
export const rooms = [
  { id: 1, title: "Sunny single room", area: "Baneshwor", rent: 8500, detail: "Shared bathroom, 24h water" },
  { id: 2, title: "2BHK flat", area: "Jhamsikhel", rent: 28000, detail: "Parking, balcony" },
  { id: 3, title: "Room near campus", area: "Kirtipur", rent: 6000, detail: "Furnished, Wi-Fi" },
];
export const npr = (n: number) => `Rs ${n.toLocaleString("en-IN")}`;
