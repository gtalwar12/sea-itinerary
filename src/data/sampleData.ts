// Sample data matching Google Sheet schema
// This is used when Google Sheets API is not configured

export const sampleData: string[][] = [
  // Header row
  ['ID', 'Date', 'Time', 'Country', 'City', 'Type', 'Hotel', 'Activity', 'Location', 'Weather', 'Notes', 'Tips', 'Photo_Tips', 'Source'],

  // Day 1 - Dec 14 (Travel to Cambodia)
  ['1', '2025-12-14', '06:00', 'Cambodia', 'Phnom Penh', 'Flight', '', 'Depart SFO to Phnom Penh', 'SFO Airport', '', 'Long flight with layover', 'Bring entertainment for flight', '', ''],
  ['2', '2025-12-14', '23:30', 'Cambodia', 'Phnom Penh', 'Check-in', 'Raffles Le Royal', 'Hotel check-in', 'Raffles Le Royal', '', 'Late arrival', 'Pre-arrange airport pickup', '', ''],

  // Day 2 - Dec 15 (Phnom Penh)
  ['3', '2025-12-15', '08:00', 'Cambodia', 'Phnom Penh', 'Breakfast', 'Raffles Le Royal', 'Breakfast at hotel', 'Raffles Le Royal', 'Warm, 28C', '', '', '', ''],
  ['4', '2025-12-15', '10:00', 'Cambodia', 'Phnom Penh', 'Sightseeing', '', 'Royal Palace visit', 'Royal Palace', 'Warm, 28C', 'Dress modestly - knees and shoulders covered', 'Visit early to avoid crowds', 'Golden spires at sunrise', ''],
  ['5', '2025-12-15', '13:00', 'Cambodia', 'Phnom Penh', 'Lunch', '', 'Khmer cuisine lunch', 'Friends the Restaurant', 'Warm, 28C', 'Social enterprise supporting youth', '', '', ''],
  ['6', '2025-12-15', '15:00', 'Cambodia', 'Phnom Penh', 'Museum', '', 'National Museum', 'National Museum of Cambodia', 'Warm, 28C', 'Excellent Khmer art collection', 'Hire a guide for context', 'Courtyard garden photos', ''],
  ['7', '2025-12-15', '18:00', 'Cambodia', 'Phnom Penh', 'Sunset', '', 'Riverside sunset walk', 'Sisowath Quay', 'Warm, 28C', '', 'Great for evening stroll', 'Sunset over Mekong', ''],

  // Day 3 - Dec 16 (Phnom Penh)
  ['8', '2025-12-16', '09:00', 'Cambodia', 'Phnom Penh', 'Historical', '', 'Tuol Sleng Museum', 'Tuol Sleng', 'Warm, 28C', 'Emotionally heavy visit', 'Allow time for reflection', '', ''],
  ['9', '2025-12-16', '12:00', 'Cambodia', 'Phnom Penh', 'Lunch', '', 'Local market lunch', 'Russian Market', 'Warm, 28C', 'Good for souvenirs too', '', '', ''],
  ['10', '2025-12-16', '14:00', 'Cambodia', 'Phnom Penh', 'Historical', '', 'Killing Fields memorial', 'Choeung Ek', 'Warm, 28C', 'Audio guide highly recommended', 'Respectful visit', '', ''],

  // Day 4 - Dec 17 (Travel to Siem Reap)
  ['11', '2025-12-17', '07:00', 'Cambodia', 'Phnom Penh', 'Check-out', 'Raffles Le Royal', 'Hotel check-out', 'Raffles Le Royal', '', '', '', '', ''],
  ['12', '2025-12-17', '08:00', 'Cambodia', 'Siem Reap', 'Flight', '', 'Fly to Siem Reap', 'Phnom Penh Airport', '', '45 minute flight', '', '', ''],
  ['13', '2025-12-17', '10:00', 'Cambodia', 'Siem Reap', 'Check-in', 'Shinta Mani Angkor', 'Hotel check-in', 'Shinta Mani Angkor', 'Warm, 29C', '', '', '', ''],
  ['14', '2025-12-17', '14:00', 'Cambodia', 'Siem Reap', 'Sightseeing', '', 'Explore Pub Street area', 'Pub Street', 'Warm, 29C', 'Good for orientation', '', '', ''],
  ['15', '2025-12-17', '18:00', 'Cambodia', 'Siem Reap', 'Dinner', '', 'Khmer dinner', 'Cuisine Wat Damnak', 'Warm, 29C', 'Tasting menu recommended', 'Book ahead', '', ''],

  // Day 5 - Dec 18 (Angkor)
  ['16', '2025-12-18', '04:30', 'Cambodia', 'Siem Reap', 'Sunrise', '', 'Angkor Wat sunrise', 'Angkor Wat', 'Clear, 26C', 'Wake up early!', 'Arrive by 5am', 'Reflection pools at dawn', ''],
  ['17', '2025-12-18', '07:00', 'Cambodia', 'Siem Reap', 'Breakfast', '', 'Breakfast at temples', 'Angkor Complex', 'Warm, 29C', '', 'Bring snacks', '', ''],
  ['18', '2025-12-18', '08:00', 'Cambodia', 'Siem Reap', 'Temple', '', 'Angkor Thom', 'Bayon Temple', 'Warm, 29C', 'Famous face towers', 'Morning light best', 'Stone faces in golden light', ''],
  ['19', '2025-12-18', '11:00', 'Cambodia', 'Siem Reap', 'Temple', '', 'Ta Prohm temple', 'Ta Prohm', 'Warm, 30C', 'Tree roots over ruins', '', 'Trees embracing stones', ''],
  ['20', '2025-12-18', '13:00', 'Cambodia', 'Siem Reap', 'Lunch', '', 'Lunch break', 'Hotel', 'Hot, 32C', 'Rest during peak heat', '', '', ''],
  ['21', '2025-12-18', '16:00', 'Cambodia', 'Siem Reap', 'Temple', '', 'Pre Rup sunset', 'Pre Rup', 'Warm, 29C', 'Good sunset spot', '', 'Sunset over rice paddies', ''],

  // Day 6 - Dec 19 (More Angkor)
  ['22', '2025-12-19', '06:00', 'Cambodia', 'Siem Reap', 'Temple', '', 'Banteay Srei', 'Banteay Srei', 'Clear, 27C', 'Pink sandstone carvings', 'Go early before crowds', 'Intricate carvings', ''],
  ['23', '2025-12-19', '10:00', 'Cambodia', 'Siem Reap', 'Experience', '', 'Floating village tour', 'Tonle Sap Lake', 'Warm, 30C', 'Boat tour of floating communities', '', 'Life on water', ''],
  ['24', '2025-12-19', '14:00', 'Cambodia', 'Siem Reap', 'Free time', '', 'Rest and spa', 'Hotel', 'Hot, 32C', '', '', '', ''],
  ['25', '2025-12-19', '19:00', 'Cambodia', 'Siem Reap', 'Cultural', '', 'Apsara dance show', 'Raffles Grand Hotel', 'Warm, 28C', 'Traditional Khmer dance', 'Book dinner show', '', ''],

  // Day 7 - Dec 20 (Travel to Laos)
  ['26', '2025-12-20', '08:00', 'Cambodia', 'Siem Reap', 'Check-out', 'Shinta Mani Angkor', 'Hotel check-out', 'Shinta Mani Angkor', '', '', '', '', ''],
  ['27', '2025-12-20', '10:00', 'Laos', 'Luang Prabang', 'Flight', '', 'Fly to Luang Prabang', 'Siem Reap Airport', '', 'Direct flight', '', '', ''],
  ['28', '2025-12-20', '13:00', 'Laos', 'Luang Prabang', 'Check-in', 'Amantaka', 'Hotel check-in', 'Amantaka', 'Pleasant, 24C', '', '', '', ''],
  ['29', '2025-12-20', '15:00', 'Laos', 'Luang Prabang', 'Walking', '', 'Old town exploration', 'Old Town', 'Pleasant, 25C', 'UNESCO World Heritage', 'Walk along Mekong', 'French colonial architecture', ''],
  ['30', '2025-12-20', '17:00', 'Laos', 'Luang Prabang', 'Sunset', '', 'Mount Phousi sunset', 'Mount Phousi', 'Pleasant, 23C', '300+ steps to top', '', 'Panoramic views', ''],

  // Day 8 - Dec 21 (Luang Prabang)
  ['31', '2025-12-21', '05:30', 'Laos', 'Luang Prabang', 'Cultural', '', 'Alms giving ceremony', 'Main Street', 'Cool, 20C', 'Watch respectfully from distance', 'Do not disturb monks', 'Dawn procession', ''],
  ['32', '2025-12-21', '07:00', 'Laos', 'Luang Prabang', 'Breakfast', '', 'Morning market', 'Morning Market', 'Cool, 22C', 'Local breakfast options', '', '', ''],
  ['33', '2025-12-21', '09:00', 'Laos', 'Luang Prabang', 'Temple', '', 'Wat Xieng Thong', 'Wat Xieng Thong', 'Pleasant, 25C', 'Most beautiful temple in Laos', '', 'Mosaic details', ''],
  ['34', '2025-12-21', '12:00', 'Laos', 'Luang Prabang', 'Lunch', '', 'Lao cuisine', 'Tamarind Restaurant', 'Warm, 27C', 'Cooking class available', '', '', ''],
  ['35', '2025-12-21', '14:00', 'Laos', 'Luang Prabang', 'Waterfall', '', 'Kuang Si Falls', 'Kuang Si Falls', 'Warm, 28C', 'Swim in turquoise pools', 'Bring swimsuit', 'Cascading turquoise water', ''],

  // Day 9 - Dec 22 (Luang Prabang)
  ['36', '2025-12-22', '08:00', 'Laos', 'Luang Prabang', 'Boat', '', 'Mekong River cruise', 'Mekong River', 'Pleasant, 24C', 'Visit Pak Ou Caves', '', 'River landscapes', ''],
  ['37', '2025-12-22', '12:00', 'Laos', 'Luang Prabang', 'Village', '', 'Whiskey village visit', 'Ban Xang Hai', 'Warm, 27C', 'Traditional rice whiskey', '', '', ''],
  ['38', '2025-12-22', '15:00', 'Laos', 'Luang Prabang', 'Free time', '', 'Explore night market', 'Night Market', 'Warm, 26C', 'Great for handicrafts', '', '', ''],
  ['39', '2025-12-22', '19:00', 'Laos', 'Luang Prabang', 'Dinner', '', 'Fine dining', 'Manda de Laos', 'Pleasant, 23C', 'Waterfront setting', '', '', ''],

  // Day 10 - Dec 23 (Travel to Indonesia)
  ['40', '2025-12-23', '07:00', 'Laos', 'Luang Prabang', 'Check-out', 'Amantaka', 'Hotel check-out', 'Amantaka', '', '', '', '', ''],
  ['41', '2025-12-23', '09:00', 'Indonesia', 'Bali', 'Flight', '', 'Fly to Bali', 'Luang Prabang Airport', '', 'Via Bangkok or KL', '', '', ''],
  ['42', '2025-12-23', '18:00', 'Indonesia', 'Bali', 'Check-in', 'Four Seasons Sayan', 'Hotel check-in', 'Four Seasons Sayan', 'Tropical, 28C', 'Jungle setting', '', '', ''],
  ['43', '2025-12-23', '20:00', 'Indonesia', 'Bali', 'Dinner', '', 'Welcome dinner', 'Hotel Restaurant', 'Tropical, 27C', '', '', '', ''],

  // Day 11 - Dec 24 (Christmas Eve in Ubud)
  ['44', '2025-12-24', '06:00', 'Indonesia', 'Bali', 'Wellness', '', 'Morning yoga', 'Hotel', 'Tropical, 26C', 'Complimentary class', '', '', ''],
  ['45', '2025-12-24', '08:00', 'Indonesia', 'Bali', 'Breakfast', '', 'Floating breakfast', 'Villa Pool', 'Tropical, 28C', '', '', '', ''],
  ['46', '2025-12-24', '10:00', 'Indonesia', 'Bali', 'Culture', '', 'Ubud Palace visit', 'Ubud Palace', 'Tropical, 30C', 'Traditional architecture', '', 'Balinese carvings', ''],
  ['47', '2025-12-24', '12:00', 'Indonesia', 'Bali', 'Market', '', 'Ubud Art Market', 'Art Market', 'Tropical, 31C', 'Bargain for crafts', '', '', ''],
  ['48', '2025-12-24', '15:00', 'Indonesia', 'Bali', 'Rice fields', '', 'Tegallalang Rice Terraces', 'Tegallalang', 'Tropical, 30C', 'Iconic rice paddies', 'Avoid midday heat', 'Emerald green layers', ''],
  ['49', '2025-12-24', '19:00', 'Indonesia', 'Bali', 'Dinner', '', 'Christmas Eve dinner', 'Locavore', 'Tropical, 27C', 'Award-winning restaurant', 'Book well ahead', '', ''],

  // Day 12 - Dec 25 (Christmas Day)
  ['50', '2025-12-25', '09:00', 'Indonesia', 'Bali', 'Brunch', '', 'Christmas brunch', 'Hotel', 'Tropical, 28C', 'Special holiday menu', '', '', ''],
  ['51', '2025-12-25', '11:00', 'Indonesia', 'Bali', 'Spa', '', 'Couples spa treatment', 'Hotel Spa', 'Tropical, 29C', 'Traditional Balinese massage', 'Book ahead', '', ''],
  ['52', '2025-12-25', '14:00', 'Indonesia', 'Bali', 'Pool', '', 'Relaxation day', 'Hotel Pool', 'Tropical, 31C', '', '', '', ''],
  ['53', '2025-12-25', '18:00', 'Indonesia', 'Bali', 'Dinner', '', 'Christmas dinner', 'Hotel', 'Tropical, 27C', '', '', '', ''],

  // Day 13 - Dec 26 (Transfer to beach)
  ['54', '2025-12-26', '09:00', 'Indonesia', 'Bali', 'Check-out', 'Four Seasons Sayan', 'Hotel check-out', 'Four Seasons Sayan', '', '', '', '', ''],
  ['55', '2025-12-26', '10:00', 'Indonesia', 'Bali', 'Transfer', '', 'Drive to Jimbaran', '', 'Tropical, 30C', '1.5 hour drive', '', '', ''],
  ['56', '2025-12-26', '12:00', 'Indonesia', 'Bali', 'Check-in', 'Ayana Resort', 'Hotel check-in', 'Ayana Resort', 'Tropical, 31C', 'Beach setting', '', '', ''],
  ['57', '2025-12-26', '14:00', 'Indonesia', 'Bali', 'Beach', '', 'Beach time', 'Jimbaran Beach', 'Tropical, 31C', '', '', '', ''],
  ['58', '2025-12-26', '18:00', 'Indonesia', 'Bali', 'Sunset', '', 'Rock Bar sunset', 'Rock Bar', 'Tropical, 28C', 'Famous cliff-side bar', 'Book for sunset', 'Sunset over Indian Ocean', ''],

  // Day 14 - Dec 27 (Beach day)
  ['59', '2025-12-27', '08:00', 'Indonesia', 'Bali', 'Breakfast', '', 'Beachfront breakfast', 'Hotel', 'Tropical, 29C', '', '', '', ''],
  ['60', '2025-12-27', '10:00', 'Indonesia', 'Bali', 'Temple', '', 'Uluwatu Temple', 'Uluwatu', 'Tropical, 30C', 'Clifftop temple', 'Watch for monkeys', 'Temple on cliff edge', ''],
  ['61', '2025-12-27', '13:00', 'Indonesia', 'Bali', 'Beach', '', 'Beach and pool day', 'Hotel', 'Tropical, 32C', '', '', '', ''],
  ['62', '2025-12-27', '18:00', 'Indonesia', 'Bali', 'Dinner', '', 'Seafood dinner', 'Jimbaran Bay', 'Tropical, 27C', 'Fresh seafood on beach', '', 'Lanterns at dusk', ''],

  // Day 15 - Dec 28 (More beach)
  ['63', '2025-12-28', '09:00', 'Indonesia', 'Bali', 'Wellness', '', 'Morning swim', 'Hotel Pool', 'Tropical, 29C', '', '', '', ''],
  ['64', '2025-12-28', '11:00', 'Indonesia', 'Bali', 'Surfing', '', 'Surf lesson', 'Padang Padang Beach', 'Tropical, 30C', 'Beginner friendly', '', '', ''],
  ['65', '2025-12-28', '14:00', 'Indonesia', 'Bali', 'Spa', '', 'Spa afternoon', 'Hotel Spa', 'Tropical, 31C', '', '', '', ''],
  ['66', '2025-12-28', '19:00', 'Indonesia', 'Bali', 'Dinner', '', 'Fine dining', 'Cuca', 'Tropical, 27C', 'Tapas style', '', '', ''],

  // Day 16 - Dec 29 (Exploration)
  ['67', '2025-12-29', '06:00', 'Indonesia', 'Bali', 'Sunrise', '', 'Sunrise at temple', 'Ulun Danu Beratan', 'Tropical, 25C', '2 hour drive, leave early', '', 'Temple on lake', ''],
  ['68', '2025-12-29', '10:00', 'Indonesia', 'Bali', 'Waterfall', '', 'Git Git Waterfall', 'Git Git', 'Tropical, 27C', '', '', 'Jungle waterfall', ''],
  ['69', '2025-12-29', '13:00', 'Indonesia', 'Bali', 'Lunch', '', 'Mountain lunch', 'Munduk area', 'Tropical, 24C', 'Cooler in mountains', '', '', ''],
  ['70', '2025-12-29', '16:00', 'Indonesia', 'Bali', 'Return', '', 'Return to hotel', 'Hotel', 'Tropical, 29C', '', '', '', ''],

  // Day 17 - Dec 30 (Last full day)
  ['71', '2025-12-30', '09:00', 'Indonesia', 'Bali', 'Breakfast', '', 'Leisurely breakfast', 'Hotel', 'Tropical, 29C', '', '', '', ''],
  ['72', '2025-12-30', '11:00', 'Indonesia', 'Bali', 'Culture', '', 'Balinese cooking class', 'Hotel', 'Tropical, 30C', '', '', '', ''],
  ['73', '2025-12-30', '15:00', 'Indonesia', 'Bali', 'Shopping', '', 'Last minute shopping', 'Seminyak', 'Tropical, 31C', '', '', '', ''],
  ['74', '2025-12-30', '19:00', 'Indonesia', 'Bali', 'Dinner', '', 'Farewell dinner', 'KU DE TA', 'Tropical, 27C', 'Beach club atmosphere', '', 'Sunset farewell', ''],

  // Day 18 - Dec 31 (New Year's Eve)
  ['75', '2025-12-31', '10:00', 'Indonesia', 'Bali', 'Free time', '', 'Morning relaxation', 'Hotel', 'Tropical, 30C', '', '', '', ''],
  ['76', '2025-12-31', '14:00', 'Indonesia', 'Bali', 'Beach', '', 'Beach afternoon', 'Jimbaran Beach', 'Tropical, 31C', '', '', '', ''],
  ['77', '2025-12-31', '19:00', 'Indonesia', 'Bali', 'Dinner', '', 'NYE gala dinner', 'Hotel', 'Tropical, 27C', 'New Year celebration', '', '', ''],
  ['78', '2025-12-31', '23:30', 'Indonesia', 'Bali', 'Celebration', '', 'Midnight celebration', 'Hotel Beach', 'Tropical, 27C', 'Fireworks at midnight', '', '', ''],

  // Day 19 - Jan 1 (Return)
  ['79', '2026-01-01', '10:00', 'Indonesia', 'Bali', 'Check-out', 'Ayana Resort', 'Hotel check-out', 'Ayana Resort', '', '', '', '', ''],
  ['80', '2026-01-01', '12:00', 'Indonesia', 'Bali', 'Airport', '', 'Transfer to airport', 'Ngurah Rai Airport', 'Tropical, 30C', '', '', '', ''],
  ['81', '2026-01-01', '15:00', 'Indonesia', 'Bali', 'Flight', '', 'Depart Bali', 'Ngurah Rai Airport', '', 'Long journey home', '', '', ''],
];
