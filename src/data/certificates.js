import frontendCertificate from "../assets/frontend.png";
import pythonCertificate from "../assets/python.png";
import ieeeCertificate from "../assets/ieee.png";

export const CERTIFICATES = [
  {
    id: "frontend-piti-2025",
    title: "Frontend Web Development",
    issuer: "Promotezz International Training Institute (PITI)",
    year: "2025",
    category: "Development",
    image: frontendCertificate,
    credential: "",
  },
  {
    id: "python-piti-2026",
    title: "Python Programming",
    issuer: "Promotezz International Training Institute (PITI)",
    year: "2026",
    category: "Python",
    image: pythonCertificate,
    credential: "",
  },
  {
    id: "ieee-iub-2026",
    title: "IEEE IUB Participation",
    issuer: "The Islamia University of Bahawalpur (IUB)",
    year: "2026",
    category: "Participation",
    image: ieeeCertificate,
    credential: "",
  },
];

export const CERTIFICATE_CATEGORIES = ["All", "Development", "Python", "Participation"];
