const P = ["photo-1503376780353-7e6692767b70","photo-1555215695-3004980ad54e","photo-1618843479313-40f8afb4b4d8","photo-1583121274602-3e2820c69888","photo-1544636331-e26879cd4d9b","photo-1580273916550-e323be2ae537","photo-1492144534655-ae79c964c9d7","photo-1606664515524-ed2f786a0bd6","photo-1494976388531-d1058494cdd8","photo-1552519507-da3b142c6e3d","photo-1542362567-b07e54358753","photo-1549317661-bd32c8ce0db2"];
export const img = (i) => `https://images.unsplash.com/${P[Math.abs(i) % P.length]}?auto=format&fit=crop&w=1200&q=70`;
const v = (id, brand, model, type, year, price, mileage, transmission, engine, fuel, ext, int, available, cond) => ({
  id, brand, model, type, year, price, mileage, transmission, engine, fuel, exterior: ext, interior: int, available, condition: cond,
  images: [img(id - 1), img(id), img(id + 1)],
});
export const SEED = [
  v(1, "Porsche", "911 Carrera S", "Sports", 2023, 142000, 4200, "Automatic", "3.0L twin-turbo flat-six, 443 hp", "Petrol", "GT Silver Metallic, 20-inch Carrera wheels, sport exhaust", "Black leather, Sport Chrono dial, 18-way seats", true, "Used"),
  v(2, "BMW", "M4 Competition", "Sports", 2024, 98500, 0, "Automatic", "3.0L twin-turbo inline-six, 503 hp", "Petrol", "Brooklyn Grey, carbon roof, M compound brakes", "Merino leather, M carbon bucket seats", true, "New"),
  v(3, "Mercedes-Benz", "S 500 4MATIC", "Luxury", 2022, 112000, 18500, "Automatic", "3.0L inline-six mild hybrid, 429 hp", "Hybrid", "Obsidian Black, AMG line, panoramic roof", "Nappa leather, rear executive package, ambient lighting", true, "Used"),
  v(4, "Ferrari", "Roma", "Sports", 2021, 238000, 9800, "Automatic", "3.9L twin-turbo V8, 612 hp", "Petrol", "Rosso Corsa, forged wheels, carbon mirrors", "Cream leather, dual-cockpit dashboard", false, "Used"),
  v(5, "Mercedes-Benz", "G 63 AMG", "SUV", 2023, 189000, 6100, "Automatic", "4.0L twin-turbo V8, 577 hp", "Petrol", "Matte Black, AMG night package, side exhausts", "Macchiato leather, Burmester audio", true, "Used"),
  v(6, "Audi", "RS6 Avant", "Luxury", 2023, 124000, 7400, "Automatic", "4.0L twin-turbo V8, 591 hp", "Petrol", "Nardo Grey, carbon package, ceramic brakes", "Valcona leather, Bang & Olufsen 3D", true, "Used"),
  v(7, "Toyota", "Camry Hybrid XSE", "Everyday", 2024, 36500, 1200, "Automatic", "2.5L hybrid, 225 hp", "Hybrid", "Pearl White, two-tone roof, 19-inch alloys", "Red leather, 12.3-inch display", true, "New"),
  v(8, "Ford", "Mustang GT", "Sports", 2022, 52900, 14200, "Manual", "5.0L Coyote V8, 480 hp", "Petrol", "Race Red, black stripes, Brembo brakes", "Recaro seats, digital cluster", true, "Used"),
  v(9, "Lamborghini", "Huracán EVO", "Sports", 2022, 276000, 5300, "Automatic", "5.2L V10, 631 hp", "Petrol", "Verde Mantis, forged wheels, carbon fibre aero", "Black Alcantara, digital cockpit", true, "Used"),
  v(10, "Bentley", "Continental GT", "Luxury", 2023, 245000, 3900, "Automatic", "4.0L twin-turbo V8, 542 hp", "Petrol", "Beluga Black, 22-inch alloys, chrome pack", "Hand-stitched hide, diamond-quilted seats", true, "Used"),
  v(11, "Range Rover", "Sport Autobiography", "SUV", 2023, 134000, 8800, "Automatic", "3.0L inline-six mild hybrid, 395 hp", "Hybrid", "Santorini Black, panoramic roof, air suspension", "Ivory leather, Meridian audio, massage seats", true, "Used"),
  v(12, "Tesla", "Model S Plaid", "Luxury", 2023, 108000, 6500, "Automatic", "Tri-motor electric, 1,020 hp", "Electric", "Pearl White, 21-inch Arachnid wheels", "Black and white interior, 17-inch cinematic display", true, "Used"),
  v(13, "Lexus", "RX 350h", "SUV", 2024, 61500, 800, "Automatic", "2.5L hybrid, 246 hp", "Hybrid", "Sonic Titanium, 20-inch alloys, panoramic roof", "Palomino leather, 14-inch touchscreen", true, "New"),
  v(14, "Honda", "Civic Type R", "Sports", 2023, 46500, 3100, "Manual", "2.0L turbo inline-four, 315 hp", "Petrol", "Championship White, red accents, aero kit", "Red bucket seats, metal shift knob", true, "Used"),
  v(15, "Toyota", "Land Cruiser 300", "SUV", 2024, 92000, 0, "Automatic", "3.3L twin-turbo diesel V6, 304 hp", "Diesel", "Attitude Black, 18-inch alloys, roof rails", "Leather seats, multi-terrain monitor", true, "New"),
  v(16, "BMW", "X5 xDrive40i", "SUV", 2022, 69800, 21500, "Automatic", "3.0L turbo inline-six, 375 hp", "Petrol", "Mineral White, M Sport package", "Cognac leather, Harman Kardon sound", false, "Used"),
  v(17, "Mercedes-Benz", "C 300 AMG Line", "Everyday", 2023, 49200, 12400, "Automatic", "2.0L turbo inline-four, 255 hp", "Petrol", "Polar White, AMG line body kit", "Black leather, ambient lighting", true, "Used"),
  v(18, "Honda", "Accord Hybrid", "Everyday", 2024, 34900, 600, "Automatic", "2.0L hybrid, 204 hp", "Hybrid", "Platinum White Pearl, 19-inch alloys", "Gray leather, Bose audio", true, "New"),
  v(19, "Audi", "Q8 e-tron", "SUV", 2023, 79500, 9200, "Automatic", "Dual-motor electric, 402 hp", "Electric", "Glacier White, matrix LED lights", "Black leather, dual touchscreens", true, "Used"),
  v(20, "Ford", "Ranger Raptor", "Everyday", 2023, 58400, 11000, "Automatic", "3.0L twin-turbo V6, 288 hp", "Petrol", "Code Orange, Fox shocks, bash plates", "Raptor sport seats, SYNC 4 display", true, "Used"),
];
