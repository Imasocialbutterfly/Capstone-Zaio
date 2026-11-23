import {
  Sparkles,
  MessageCircle,
  DoorOpen,
  BadgeCheck,
  MapPinned,
  Wallet,
} from "lucide-react";

export const reviewSummary = [
  { Icon: Sparkles, label: "Cleanliness", value: 4.9, percent: 95 },
  { Icon: MessageCircle, label: "Communication", value: 5.0, percent: 98 },
  { Icon: DoorOpen, label: "Check-in", value: 4.9, percent: 96 },
  { Icon: BadgeCheck, label: "Accuracy", value: 4.8, percent: 94 },
  { Icon: MapPinned, label: "Location", value: 4.9, percent: 97 },
  { Icon: Wallet, label: "Value", value: 4.8, percent: 92 },
];

export const mockReviews = [
  {
    id: 1,
    name: "Sarah",
    date: "March 2026",
    rating: 4,
    avatar: "https://i.pravatar.cc/150?img=11",
    text: "Beautiful property. Everything was spotless and exactly as described. The host was responsive and check-in was effortless.",
  },
  {
    id: 2,
    name: "David",
    date: "January 2026",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=23",
    text: "Fantastic stay. The location is perfect and the apartment feels much larger than the photos suggest.",
  },
  {
    id: 3,
    name: "Jessica",
    date: "December 2025",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=35",
    text: "We loved the place. Very clean, safe and close to everything we needed. Would definitely book again.",
  },
  {
    id: 4,
    name: "Michael",
    date: "November 2025",
    rating: 2,
    avatar: "https://i.pravatar.cc/150?img=49",
    text: "Excellent communication from the host and an incredibly smooth stay. Highly recommended.",
  },
];