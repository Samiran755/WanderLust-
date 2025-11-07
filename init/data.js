const data= 
  [
  {
    title: "Cozy Beachfront Cottage",
    description:
      "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1500,
    location: "Malibu",
    country: "United States",
    category: "Trending",
    geometry: { type: "Point", coordinates: [ -118.779757, 34.025921 ] }
  },
  {
    title: "Modern Loft in Downtown",
    description:
      "Stay in the heart of the city in this stylish loft apartment. Perfect for urban explorers!",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "New York City",
    country: "United States",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [ -74.0060, 40.7128 ] }
  },
  {
    title: "Mountain Retreat",
    description:
      "Unplug and unwind in this peaceful mountain cabin. Surrounded by nature, it's a perfect place to recharge.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1000,
    location: "Aspen",
    country: "United States",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [ -106.8175, 39.1911 ] }
  },
  {
    title: "Historic Villa in Tuscany",
    description:
      "Experience the charm of Tuscany in this beautifully restored villa. Explore the rolling hills and vineyards.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2500,
    location: "Florence",
    country: "Italy",
    category: "Mountains",
    geometry: { type: "Point", coordinates: [ 11.2558, 43.7696 ] }
  },
  {
    title: "Secluded Treehouse Getaway",
    description:
      "Live among the treetops in this unique treehouse retreat. A true nature lover's paradise.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 800,
    location: "Portland",
    country: "United States",
    category: "Castles",
    geometry: { type: "Point", coordinates: [ -122.6765, 45.5231 ] }
  },
  {
    title: "Beachfront Paradise",
    description:
      "Step out of your door onto the sandy beach. This beachfront condo offers the ultimate relaxation.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2000,
    location: "Cancun",
    country: "Mexico",
    category: "Amazing pools",
    geometry: { type: "Point", coordinates: [ -86.8515, 21.1619 ] }
  },
  {
    title: "Rustic Cabin by the Lake",
    description:
      "Spend your days fishing and kayaking on the serene lake. This cozy cabin is perfect for outdoor enthusiasts.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 900,
    location: "Lake Tahoe",
    country: "United States",
    category: "Camping",
    geometry: { type: "Point", coordinates: [ -120.0440, 39.0968 ] }
  },
  {
    title: "Luxury Penthouse with City Views",
    description:
      "Indulge in luxury living with panoramic city views from this stunning penthouse apartment.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 3500,
    location: "Los Angeles",
    country: "United States",
    category: "Farms",
    geometry: { type: "Point", coordinates: [ -118.2437, 34.0522 ] }
  },
  {
    title: "Ski-In/Ski-Out Chalet",
    description:
      "Hit the slopes right from your doorstep in this ski-in/ski-out chalet in the Swiss Alps.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 3000,
    location: "Verbier",
    country: "Switzerland",
    category: "Arctic",
    geometry: { type: "Point", coordinates: [ 7.2266, 46.0965 ] }
  },
  {
    title: "Safari Lodge in the Serengeti",
    description:
      "Experience the thrill of the wild in a comfortable safari lodge. Witness the Great Migration up close.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 4000,
    location: "Serengeti National Park",
    country: "Tanzania",
    category: "Domes",
    geometry: { type: "Point", coordinates: [ 34.6857, -2.3333 ] }
  },
  {
    title: "Historic Canal House",
    description:
      "Stay in a piece of history in this beautifully preserved canal house in Amsterdam's iconic district.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Amsterdam",
    country: "Netherlands",
    category: "Boats",
    geometry: { type: "Point", coordinates: [ 4.9041, 52.3676 ] }
  },
  
  
  {
    title: "Sunset Surf Villa",
    description: "Catch the waves and soak in the sunset from this luxury villa right on the beach.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"
    },
    price: 2200,
    location: "Byron Bay",
    country: "Australia",
    category: "Trending",
    geometry: { type: "Point", coordinates: [153.614, -28.6474] }
  },
  {
    title: "Chic City Room with Skyline View",
    description: "Modern styled room high above the city skyline – perfect for business or leisure.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"
    },
    price: 900,
    location: "Chicago",
    country: "United States",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [-87.6298, 41.8781] }
  },
  {
    title: "Parisian Loft in the Heart of Paris",
    description: "Live in the charm of Paris in this loft apartment situated minutes from historic landmarks.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"
    },
    price: 1300,
    location: "Paris",
    country: "France",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [2.3522, 48.8566] }
  },
  {
    title: "Alpine Mountain Cabin Retreat",
    description: "Cozy cabin nestled in the alpine mountains—ideal for a scenic and quiet escape.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"
    },
    price: 1100,
    location: "Chamonix",
    country: "France",
    category: "Mountains",
    geometry: { type: "Point", coordinates: [6.8694, 45.9237] }
  },
  {
    title: "Medieval Castle Stay",
    description: "Stay within the walls of a beautifully preserved castle–a fairytale getaway.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"


    },
    price: 2800,
    location: "Edinburgh",
    country: "United Kingdom",
    category: "Castles",
    geometry: { type: "Point", coordinates: [-3.1883, 55.9533] }
  },
  {
    title: "Poolside Villa with Infinity Edge",
    description: "Luxurious villa featuring an infinity-edge pool that seems to blend with the horizon.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"
    },
    price: 2400,
    location: "Santorini",
    country: "Greece",
    category: "Amazing pools",
    geometry: { type: "Point", coordinates: [25.4303, 36.3932] }
  },
  {
    title: "Lakeside Camping Cabin",
    description: "Rustic cabin right on the lake’s edge—bring your fishing gear and unwind under the stars.",
    image: {
      filename: "listingimage",
      url:"https://images.unsplash.com/photo-1527776358065-5e1fce7c1ecb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"


    },
    price: 600,
    location: "Lake District",
    country: "United Kingdom",
    category: "Camping",
    geometry: { type: "Point", coordinates: [-3.0886, 54.4609] }
  },
  {
    title: "Modern Farmhouse Stay",
    description: "Stay in a stylish renovated farmhouse surrounded by fields and nature.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1494526585095-c41746248156?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"
    },
    price: 1500,
    location: "Tuscany",
    country: "Italy",
    category: "Farms",
    geometry: { type: "Point", coordinates: [11.2558, 43.7696] }
  },
  {
    title: "Arctic Glass Igloos",
    description: "Sleep beneath the stars in a glass igloo in the Arctic circle—an unforgettable light show.",
    image: {
      filename: "listingimage",
      url:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"

    },
    price: 3200,
    location: "Lapland",
    country: "Finland",
    category: "Arctic",
    geometry: { type: "Point", coordinates: [25.7482, 67.9222] }
  },
  {
    title: "Luxury Dome Under The Stars",
    description: "Unique dome accommodation with panoramic views–glamping meets high design.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"
    },
    price: 2000,
    location: "Arizona Desert",
    country: "United States",
    category: "Domes",
    geometry: { type: "Point", coordinates: [-111.0937, 34.0489] }
  },
  {
    title: "Canal-side Boat House Stay",
    description: "Floating house on a tranquil canal—wake up to the gentle sway of the water.",
    image: {
      filename: "listingimage",
      url:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"

    },
    price: 1700,
    location: "Amsterdam",
    country: "Netherlands",
    category: "Boats",
    geometry: { type: "Point", coordinates: [4.9041, 52.3676] }
  },
  {
    title: "Boutique Trendy Loft Beachside",
    description: "A stylish loft just steps from the beach, perfect for social media worthy stays.",
    image: {
      filename: "listingimage",
      url:"https://images.unsplash.com/photo-1505714195318-c664a63daffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"

    },
    price: 1800,
    location: "Miami",
    country: "United States",
    category: "Trending",
    geometry: { type: "Point", coordinates: [-80.1918, 25.7617] }
  },
  {
    title: "Cozy Minimalist Room in Tokyo",
    description: "Compact but ultra-stylish room in Tokyo’s downtown—convenient and chic.",
    image: {
      filename: "listingimage",
      url:"https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"
    },
    price: 800,
    location: "Tokyo",
    country: "Japan",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [139.6917, 35.6895] }
  },
  {
    title: "Historic City Centre Apartment",
    description: "Stay in the heart of an iconic city—walkable to history, dining and culture.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1534447677768-be436bb09401?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"
    },
    price: 1400,
    location: "Rome",
    country: "Italy",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [12.4964, 41.9028] }
  },
  {
    title: "High-Altitude Mountain Chalet",
    description: "Chalet tucked high in the mountains with panoramic views and fresh alpine air.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"
    },
    price: 2600,
    location: "Zermatt",
    country: "Switzerland",
    category: "Mountains",
    geometry: { type: "Point", coordinates: [7.7491, 46.0207] }
  },
  {
    title: "Riverside Castle Venue",
    description: "Stay inside a riverside castle turned boutique hotel—royalty meets modern comforts.",
    image: {
      filename: "listingimage",
      url:"https://images.unsplash.com/photo-1534447677768-be436bb09401?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"

    },
    price: 3000,
    location: "Prague",
    country: "Czech Republic",
    category: "Castles",
    geometry: { type: "Point", coordinates: [14.4378, 50.0755] }
  },
  {
    title: "Villa with Rooftop Pool Oasis",
    description: "Luxury villa featuring its own rooftop pool and city skyline views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"

    },
    price: 2300,
    location: "Dubai",
    country: "United Arab Emirates",
    category: "Amazing pools",
    geometry: { type: "Point", coordinates: [55.2708, 25.2048] }
  },
  {
    title: "Forest Edge Camping Lodge",
    description: "Lodge-style accommodation at the forest edge—ideal for campers who prefer soft beds rather than a tent.",
    image: {
      filename: "listingimage",
      url:"https://images.unsplash.com/photo-1501147830916-ce44a6359898?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"

    },
    price: 700,
    location: "British Columbia",
    country: "Canada",
    category: "Camping",
    geometry: { type: "Point", coordinates: [-123.1207, 49.2827] }
  },
  {
    title: "Organic Vineyard Farm Stay",
    description: "Stay on a working vineyard farm—taste the wine, walk the vines, sleep among the grapes.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499673610122-01c7122c5dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"
    },
    price: 1600,
    location: "Napa Valley",
    country: "United States",
    category: "Farms",
    geometry: { type: "Point", coordinates: [-122.2869, 38.5025] }
  },
  {
    title: "Glacier-view Igloo Experience",
    description: "Stay inside a transparent igloo facing the glacier—sleep under northern lights.",
    image: {
      filename: "listingimage",
      url:"https://images.unsplash.com/photo-1494526585095-c41746248156?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"

    },
    price: 3400,
    location: "Iceland",
    country: "Iceland",
    category: "Arctic",
    geometry: { type: "Point", coordinates: [-19.0208, 64.9631] }
  },


];

  


module.exports = data;