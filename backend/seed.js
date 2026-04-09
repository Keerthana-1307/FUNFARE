const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Activity = require('./models/Activity');

const activities = [
  {
    name: 'Central Park Morning Walk',
    description: 'A peaceful walk through scenic trails and open meadows.',
    type: 'Outdoor',
    category: 'outdoor',
    price: 0,
    rating: 4.8,
    reviewCount: 320,
    ageGroup: 'All ages',
    distance: 1.2,
    locationText: 'Central Park, New York, NY',
    latitude: 40.7829,
    longitude: -73.9654,
    bookingAvailable: false,
  },
  {
    name: 'Natural History Museum',
    description: 'Explore dinosaur fossils, space exhibits and more.',
    type: 'Museum',
    category: 'museum',
    price: 23,
    rating: 4.9,
    reviewCount: 1500,
    ageGroup: 'All ages',
    distance: 2.1,
    locationText: 'Museum of Natural History, NY',
    latitude: 40.7813,
    longitude: -73.9741,
    bookingAvailable: true,
  },
  {
    name: 'Hudson River Kayaking',
    description: 'Weekend kayaking for beginners and families.',
    type: 'Outdoor',
    category: 'outdoor',
    price: 35,
    rating: 4.6,
    reviewCount: 98,
    ageGroup: 'Adults',
    distance: 3.5,
    locationText: 'Hudson River Park, NY',
    latitude: 40.7282,
    longitude: -74.0099,
    bookingAvailable: true,
  },
  {
    name: 'Brooklyn Botanical Garden',
    description: 'Beautiful seasonal flowers and peaceful walking paths.',
    type: 'Outdoor',
    category: 'outdoor',
    price: 15,
    rating: 4.7,
    reviewCount: 450,
    ageGroup: 'All ages',
    distance: 4.2,
    locationText: 'Brooklyn Botanic Garden, NY',
    latitude: 40.6676,
    longitude: -73.9628,
    bookingAvailable: true,
  },
  {
    name: 'Chelsea Art Gallery Tour',
    description: 'Self-guided tour of world-class contemporary art galleries.',
    type: 'Arts',
    category: 'arts',
    price: 0,
    rating: 4.5,
    reviewCount: 210,
    ageGroup: 'Adults',
    distance: 2.8,
    locationText: 'Chelsea, Manhattan, NY',
    latitude: 40.7465,
    longitude: -74.0014,
    bookingAvailable: false,
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    await Activity.deleteMany({});
    console.log('Old activities cleared');

    await Activity.insertMany(activities);
    console.log(`✅ Seeded ${activities.length} activities with coordinates`);

    mongoose.connection.close();
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seed();