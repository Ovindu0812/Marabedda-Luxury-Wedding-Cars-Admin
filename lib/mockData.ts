export interface Car {
  id: string;
  name: string;
  status: "Available" | "Rented" | "Maintenance";
  pricePerDay: number;
  advancePayment?: number;
  type?: string;
  imageUrl: string;
  gallery?: string[];
}

export interface Booking {
  id: string;
  customerName: string;
  date: string;
  car: string;
  status: "Confirmed" | "Pending" | "Cancelled";
  price: number;
}

export const mockKpiData = {
  totalBookings: 142,
  revenue: "Rs 45,200",
  availableCars: 8,
  pendingRequests: 5,
};

export const mockCars: Car[] = [
  {
    id: "c1",
    name: "Rolls Royce Phantom",
    status: "Rented",
    pricePerDay: 1500,
    imageUrl: "https://images.unsplash.com/photo-1631269584346-6019315d18d0?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "c2",
    name: "Bentley Flying Spur",
    status: "Available",
    pricePerDay: 1200,
    imageUrl: "https://images.unsplash.com/photo-1621252178229-7be716e2b17a?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "c3",
    name: "Mercedes-Maybach S-Class",
    status: "Available",
    pricePerDay: 1000,
    imageUrl: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "c4",
    name: "Range Rover Autobiography",
    status: "Maintenance",
    pricePerDay: 800,
    imageUrl: "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?q=80&w=600&auto=format&fit=crop",
  },
];

export const mockBookings: Booking[] = [
  {
    id: "b1",
    customerName: "Eleanor Vance",
    date: "2026-07-12",
    car: "Rolls Royce Phantom",
    status: "Confirmed",
    price: 3000,
  },
  {
    id: "b2",
    customerName: "Arthur Pendelton",
    date: "2026-07-15",
    car: "Bentley Flying Spur",
    status: "Pending",
    price: 1200,
  },
  {
    id: "b3",
    customerName: "Sophia Sterling",
    date: "2026-08-02",
    car: "Mercedes-Maybach S-Class",
    status: "Confirmed",
    price: 2000,
  },
  {
    id: "b4",
    customerName: "James Harrison",
    date: "2026-06-30",
    car: "Range Rover Autobiography",
    status: "Cancelled",
    price: 800,
  },
];

export interface User {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  status: "Active" | "Suspended";
  lastLogin: string;
}

export const mockUsers: User[] = [
  { id: "u1", name: "Admin User", email: "admin@marabedda.com", role: "Admin", status: "Active", lastLogin: "2026-06-25 10:30" },
  { id: "u2", name: "John Doe", email: "john@marabedda.com", role: "Editor", status: "Active", lastLogin: "2026-06-24 15:45" },
  { id: "u3", name: "Jane Smith", email: "jane@marabedda.com", role: "Viewer", status: "Suspended", lastLogin: "2026-05-12 09:20" },
];

export interface Photography {
  id: string;
  title: string;
  photographer: string;
  price: number;
  status: "Available" | "Archived";
  imageUrl: string;
}

export const mockPhotography: Photography[] = [
  { id: "p1", title: "Premium Wedding Shoot", photographer: "Studio Elite", price: 1200, status: "Available", imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop" },
  { id: "p2", title: "Classic Pre-shoot", photographer: "Lens Masters", price: 850, status: "Available", imageUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=600&auto=format&fit=crop" },
  { id: "p3", title: "Drone & Video Package", photographer: "Skyline Visuals", price: 1500, status: "Archived", imageUrl: "https://images.unsplash.com/photo-1574768390977-96a9d701df61?q=80&w=600&auto=format&fit=crop" },
];
