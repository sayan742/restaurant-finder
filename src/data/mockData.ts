export interface Review {
    id: string;
    user: string;
    rating: number;
    text: string;
    highlight?: boolean; // If true, this is the review that makes it "relevant"
    date?: string;
}

export interface Restaurant {
    id: string;
    name: string;
    image: string;
    rating: number;
    distance: string; // e.g., "0.5 mi"
    cuisine: string[];
    reviews: Review[];
    relevantFoodItem?: string; // The food item the user searched for
    location: { lat: number; lng: number };
    description: string;
}

export const mockRestaurants: Restaurant[] = [
    {
        id: '1',
        name: "Meghana Foods",
        image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        distance: "0.5 km",
        cuisine: ["Andhra", "Biryani"],
        relevantFoodItem: "Boneless Chicken Biryani",
        location: { lat: 12.9365, lng: 77.6134 },
        description: "Renowned for its spicy Andhra-style cuisine, Meghana Foods is a cult favorite in Bengaluru, especially famous for its generous portions of flavorful Biryani.",
        reviews: [
            {
                id: 'r1',
                user: "Rahul K.",
                rating: 5,
                text: "The Boneless Chicken Biryani is the legendary stuff of Bengaluru. Spicy and flavorful!",
                highlight: true,
                date: "2 days ago"
            },
            {
                id: 'r2',
                user: "Sneha P.",
                rating: 4,
                text: "Crowded as always, but worth the wait.",
                date: "1 week ago"
            },
            {
                id: 'r1-3',
                user: "Amit Verma",
                rating: 5,
                text: "Absolutely love the spice levels. Not for the faint-hearted!",
                date: "3 weeks ago"
            },
            {
                id: 'r1-4',
                user: "Deepa S.",
                rating: 4.5,
                text: "Consistent taste every single time. A must-visit in Koramangala.",
                date: "1 month ago"
            }
        ]
    },
    {
        id: '2',
        name: "Truffles",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        distance: "1.2 km",
        cuisine: ["Continental", "Burgers"],
        relevantFoodItem: "All American Cheese Burger",
        location: { lat: 12.9719, lng: 77.6412 },
        description: "A casual dining hotspot loved by students and professionals alike, Truffles offers a vast menu of burgers, pastas, and steaks with a vibrant atmosphere.",
        reviews: [
            {
                id: 'r3',
                user: "Vikram R.",
                rating: 5,
                text: "Best burgers in town. The All American is a classic.",
                highlight: true,
                date: "4 days ago"
            },
            {
                id: 'r2-2',
                user: "Pooja M.",
                rating: 4,
                text: "Great pasta too, but the service can be slow during weekends.",
                date: "2 weeks ago"
            },
            {
                id: 'r2-3',
                user: "Karan Johar",
                rating: 5,
                text: "The ferrero rocher shake is heavenly!",
                date: "1 month ago"
            }
        ]
    },
    {
        id: '3',
        name: "Vidyarthi Bhavan",
        image: "https://images.unsplash.com/photo-1668236543090-d2f8969463d6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        distance: "3.5 km",
        cuisine: ["South Indian", "Dosa"],
        relevantFoodItem: "Masala Dosa",
        location: { lat: 12.9446, lng: 77.5655 },
        description: "A heritage institution in Gandhi Bazaar since 1943, celebrated for its unique, thick, and crispy Masala Dosa served with generous dollops of butter.",
        reviews: [
            {
                id: 'r4',
                user: "Anjali S.",
                rating: 5,
                text: "Crispy, buttery Masala Dosa. A Bengaluru heritage spot.",
                highlight: true,
                date: "Yesterday"
            },
            {
                id: 'r3-2',
                user: "Suresh Raina",
                rating: 5,
                text: "The nostalgia hits hard. Same taste for decades.",
                date: "3 days ago"
            },
            {
                id: 'r3-3',
                user: "Meera K.",
                rating: 4,
                text: "Wait times are crazy, but the dosa makes up for it.",
                date: "1 week ago"
            }
        ]
    },
    {
        id: '4',
        name: "Toit",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        distance: "1.0 km",
        cuisine: ["Brewery", "Italian"],
        relevantFoodItem: "Wood Fire Pizza",
        location: { lat: 12.9792, lng: 77.6405 },
        description: "One of Bengaluru's pioneer microbreweries, Toit combines excellent craft beers with a lively pub ambience and delicious wood-fired pizzas.",
        reviews: [
            {
                id: 'r5',
                user: "Arjun M.",
                rating: 5,
                text: "Great ambience and the wood fire pizza matches perfectly with their brews.",
                highlight: true,
                date: "5 days ago"
            },
            {
                id: 'r4-2',
                user: "Nikhil T.",
                rating: 4.5,
                text: "One of the best breweries in Indiranagar. Pizza is top notch.",
                date: "2 weeks ago"
            },
            {
                id: 'r4-3',
                user: "Sara Ali",
                rating: 4,
                text: "Bit noisy, but fun vibe with friends.",
                date: "3 weeks ago"
            }
        ]
    },
    {
        id: '5',
        name: "Rameshwaram Cafe",
        image: "https://images.unsplash.com/photo-1589301760576-41f4724daded?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        distance: "2.1 km",
        cuisine: ["South Indian", "Vegetarian"],
        relevantFoodItem: "Ghee Podi Idli",
        location: { lat: 12.9716, lng: 77.6412 },
        description: "A modern quick-service vegetarian hub famous for its high-quality South Indian tiffin items, especially the Ghee Podi Idli and Filter Coffee.",
        reviews: [
            {
                id: 'r6',
                user: "Priya S.",
                rating: 5,
                text: "The Ghee Podi Idli melts in your mouth. Best breakfast spot!",
                highlight: true,
                date: "Yesterday"
            },
            {
                id: 'r5-2',
                user: "Rohan D.",
                rating: 4,
                text: "Expensive for a self-service place, but quality is good.",
                date: "4 days ago"
            },
            {
                id: 'r5-3',
                user: "Aditi Rao",
                rating: 5,
                text: "The filter coffee is strong and perfect.",
                date: "1 week ago"
            }
        ]
    },
    {
        id: '6',
        name: "Empire Restaurant",
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        rating: 4.3,
        distance: "0.8 km",
        cuisine: ["North Indian", "Non-Veg"],
        relevantFoodItem: "Ghee Rice & Kabab",
        location: { lat: 12.9738, lng: 77.6074 },
        description: "The go-to spot for late-night foodies in Bengaluru, Empire serves famous Ghee Rice, Kebabs, and Grill Chicken until the early hours.",
        reviews: [
            {
                id: 'r7',
                user: "Zoheb A.",
                rating: 4,
                text: "Late night cravings sorted. Chicken Kabab is mandatory.",
                highlight: true,
                date: "2 days ago"
            },
            {
                id: 'r6-2',
                user: "Varun D.",
                rating: 4.5,
                text: "Best place for late night food in Bangalore.",
                date: "1 week ago"
            },
            {
                id: 'r6-3',
                user: "Swati M.",
                rating: 3.5,
                text: "Service can be improved.",
                date: "2 weeks ago"
            }
        ]
    },
    {
        id: '7',
        name: "Corner House",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        distance: "1.5 km",
        cuisine: ["Dessert", "Ice Cream"],
        relevantFoodItem: "Death By Chocolate",
        location: { lat: 12.9669, lng: 77.6011 },
        description: "An iconic ice cream parlor chain that has been serving delectable sundaes and desserts like 'Death By Chocolate' for generations.",
        reviews: [
            {
                id: 'r8',
                user: "Neha G.",
                rating: 5,
                text: "DBC is an emotion. Cannot visit Bengaluru without having one.",
                highlight: true,
                date: "1 day ago"
            },
            {
                id: 'r7-2',
                user: "Akash Chopra",
                rating: 5,
                text: "Cake fudge is also amazing. Love the old school vibe.",
                date: "3 days ago"
            },
            {
                id: 'r7-3',
                user: "Simran K.",
                rating: 5,
                text: "Generous portions and reasonable prices.",
                date: "1 week ago"
            }
        ]
    },
    {
        id: '8',
        name: "Nagarjuna",
        image: "https://images.unsplash.com/photo-1606471191009-63994c53433b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        distance: "0.9 km",
        cuisine: ["Andhra", "Spicy"],
        relevantFoodItem: "Andhra Meals",
        location: { lat: 12.9664, lng: 77.6067 },
        description: "Famous for its authentic Andhra-style vegetarian meals served on banana leaves, and known for its fiery Chilli Chicken.",
        reviews: [
            {
                id: 'r9',
                user: "Karthik V.",
                rating: 5,
                text: "Spicy, authentic, and unlimited rice. The Chilli Chicken is fiery!",
                highlight: true,
                date: "2 days ago"
            },
            {
                id: 'r8-2',
                user: "Pallavi J.",
                rating: 4,
                text: "Food is great but it's always very crowded.",
                date: "5 days ago"
            },
            {
                id: 'r8-3',
                user: "Manish P.",
                rating: 5,
                text: "Best Andhra meals in the city.",
                date: "2 weeks ago"
            }
        ]
    },
    {
        id: '9',
        name: "CTR (Shri Sagar)",
        image: "https://images.unsplash.com/photo-1644319803138-043743c7b270?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        distance: "5.0 km",
        cuisine: ["South Indian", "Dosa"],
        relevantFoodItem: "Benne Masala Dosa",
        location: { lat: 13.0034, lng: 77.5714 },
        description: "A legendary spot in Malleshwaram known for its 'Benne Masala Dosa' - crispy, golden, and slathered in butter.",
        reviews: [
            {
                id: 'r10',
                user: "Amit J.",
                rating: 5,
                text: "Golden, crispy, and dripping with butter. Best dosa in the world.",
                highlight: true,
                date: "Yesterday"
            },
            {
                id: 'r9-2',
                user: "Preeti Z.",
                rating: 5,
                text: "Worth the travel to Malleshwaram.",
                date: "1 week ago"
            },
            {
                id: 'r9-3',
                user: "Rajeev K.",
                rating: 4.5,
                text: "Coffee is also very good.",
                date: "2 weeks ago"
            }
        ]
    }
];
