const baseImages = [
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=600&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&auto=format&fit=crop&q=60",
];

let roomsData = [
  // ĐÀ NẴNG (8 Phòng)
  {
    id: 1,
    name: "Deluxe Ocean Suite",
    location: "Đà Nẵng",
    price: 2500000,
    guests: 2,
    image: baseImages[0],
  },
  {
    id: 2,
    name: "Presidential Panorama",
    location: "Đà Nẵng",
    price: 5500000,
    guests: 4,
    image: baseImages[1],
  },
  {
    id: 3,
    name: "Family Beachfront Villa",
    location: "Đà Nẵng",
    price: 4200000,
    guests: 4,
    image: baseImages[2],
  },
  {
    id: 4,
    name: "Couple Retreat Room",
    location: "Đà Nẵng",
    price: 1800000,
    guests: 2,
    image: baseImages[3],
  },
  {
    id: 5,
    name: "Executive Sea View",
    location: "Đà Nẵng",
    price: 3200000,
    guests: 3,
    image: baseImages[4],
  },
  {
    id: 6,
    name: "Standard City View",
    location: "Đà Nẵng",
    price: 1200000,
    guests: 2,
    image: baseImages[5],
  },
  {
    id: 7,
    name: "Royal Da Nang Penthouse",
    location: "Đà Nẵng",
    price: 8500000,
    guests: 6,
    image: baseImages[6],
  },
  {
    id: 8,
    name: "Cozy Studio Apartment",
    location: "Đà Nẵng",
    price: 1500000,
    guests: 2,
    image: baseImages[7],
  },

  // HẠ LONG (8 Phòng)
  {
    id: 9,
    name: "Heritage Bay View",
    location: "Hạ Long",
    price: 2100000,
    guests: 2,
    image: baseImages[1],
  },
  {
    id: 10,
    name: "Dragon Pearl Suite",
    location: "Hạ Long",
    price: 3800000,
    guests: 3,
    image: baseImages[2],
  },
  {
    id: 11,
    name: "Cruise Cabin Style",
    location: "Hạ Long",
    price: 2600000,
    guests: 2,
    image: baseImages[3],
  },
  {
    id: 12,
    name: "Island Panorama Villa",
    location: "Hạ Long",
    price: 6000000,
    guests: 5,
    image: baseImages[4],
  },
  {
    id: 13,
    name: "Sunset Standard Room",
    location: "Hạ Long",
    price: 1400000,
    guests: 2,
    image: baseImages[5],
  },
  {
    id: 14,
    name: "Royal Halong Executive",
    location: "Hạ Long",
    price: 4500000,
    guests: 4,
    image: baseImages[6],
  },
  {
    id: 15,
    name: "Explorer Family Room",
    location: "Hạ Long",
    price: 2900000,
    guests: 4,
    image: baseImages[7],
  },
  {
    id: 16,
    name: "Bayfront Honeymoon",
    location: "Hạ Long",
    price: 3300000,
    guests: 2,
    image: baseImages[0],
  },

  // HÀ NỘI (8 Phòng)
  {
    id: 17,
    name: "Old Quarter Suite",
    location: "Hà Nội",
    price: 1800000,
    guests: 2,
    image: baseImages[2],
  },
  {
    id: 18,
    name: "Hoan Kiem Lake View",
    location: "Hà Nội",
    price: 2400000,
    guests: 2,
    image: baseImages[3],
  },
  {
    id: 19,
    name: "Capital Executive Room",
    location: "Hà Nội",
    price: 3100000,
    guests: 3,
    image: baseImages[4],
  },
  {
    id: 20,
    name: "French Colonial Villa",
    location: "Hà Nội",
    price: 5200000,
    guests: 4,
    image: baseImages[5],
  },
  {
    id: 21,
    name: "Hanoi Penthouse",
    location: "Hà Nội",
    price: 7800000,
    guests: 6,
    image: baseImages[6],
  },
  {
    id: 22,
    name: "Standard City Center",
    location: "Hà Nội",
    price: 1100000,
    guests: 2,
    image: baseImages[7],
  },
  {
    id: 23,
    name: "Luxury Boutique Room",
    location: "Hà Nội",
    price: 2700000,
    guests: 2,
    image: baseImages[0],
  },
  {
    id: 24,
    name: "Presidential Capital",
    location: "Hà Nội",
    price: 9500000,
    guests: 4,
    image: baseImages[1],
  },

  // HỒ CHÍ MINH (8 Phòng)
  {
    id: 25,
    name: "Saigon Skyline Room",
    location: "Hồ Chí Minh",
    price: 2200000,
    guests: 2,
    image: baseImages[3],
  },
  {
    id: 26,
    name: "District 1 Suite",
    location: "Hồ Chí Minh",
    price: 3500000,
    guests: 3,
    image: baseImages[4],
  },
  {
    id: 27,
    name: "Riverside Apartment",
    location: "Hồ Chí Minh",
    price: 2800000,
    guests: 4,
    image: baseImages[5],
  },
  {
    id: 28,
    name: "Ben Thanh Standard",
    location: "Hồ Chí Minh",
    price: 1300000,
    guests: 2,
    image: baseImages[6],
  },
  {
    id: 29,
    name: "Pearl of the Orient",
    location: "Hồ Chí Minh",
    price: 6400000,
    guests: 4,
    image: baseImages[7],
  },
  {
    id: 30,
    name: "Business Executive",
    location: "Hồ Chí Minh",
    price: 3900000,
    guests: 2,
    image: baseImages[0],
  },
  {
    id: 31,
    name: "Urban Oasis Villa",
    location: "Hồ Chí Minh",
    price: 8200000,
    guests: 6,
    image: baseImages[1],
  },
  {
    id: 32,
    name: "Southern Comfort",
    location: "Hồ Chí Minh",
    price: 1700000,
    guests: 2,
    image: baseImages[2],
  },
];

const roomDetailsLookup = {
  1: {
    area: 52,
    view: "View biển tuyệt đẹp",
    highlights:
      "Ban công hướng thẳng ra biển Mỹ Khê, thu trọn hoàng hôn yên bình.",
    description:
      "Deluxe Ocean Suite với nội thất hiện đại, giường king-size và khu vực nghỉ ngơi rộng rãi. Thiết kế mở giúp không khí trong lành lan tỏa khắp căn phòng.",
    features: [
      "Ban công riêng nhìn biển",
      "Vòi sen mưa và bồn tắm đôi",
      "TV 55 inch Smart TV",
      "Mini bar và trà cà phê miễn phí",
      "Wifi tốc độ cao",
    ],
  },
  2: {
    area: 78,
    view: "Tầm nhìn toàn cảnh thành phố và bến cảng",
    highlights:
      "Penthouse sang trọng với sân hiên rộng rãi và ánh sáng tự nhiên tràn ngập.",
    description:
      "Presidential Panorama sở hữu phòng khách riêng biệt và khu vực làm việc cao cấp. Hoàn hảo cho khách cần sự riêng tư và dịch vụ chuẩn 5 sao.",
    features: [
      "Phòng khách riêng biệt",
      "Bàn làm việc tiện nghi",
      "Bồn tắm ngâm rộng",
      "Đường dây điện thoại riêng",
      "Dịch vụ phòng 24/7",
    ],
  },
  3: {
    area: 70,
    view: "View biển và công viên xanh mát",
    highlights:
      "Nằm sát bãi biển, villa có không gian gia đình lớn và khu sinh hoạt chung thoáng đãng.",
    description:
      "Family Beachfront Villa cung cấp hai phòng ngủ riêng biệt, phòng khách ấm cúng và ban công rộng rãi phù hợp cho gia đình hoặc nhóm bạn.",
    features: [
      "Phòng khách gia đình",
      "Hai phòng ngủ riêng",
      "Ban công hướng biển",
      "Tiện nghi nấu ăn nhẹ",
      "Sofa giường cao cấp",
    ],
  },
  4: {
    area: 45,
    view: "View sân vườn riêng tư",
    highlights:
      "Couple Retreat Room dành cho cặp đôi với không gian ấm cúng và ánh sáng dịu nhẹ.",
    description:
      "Thiết kế tối giản, sang trọng và ấm áp cho cặp đôi. Phòng được trang bị giường king-size, tiện nghi cao cấp và đồ dùng tinh tế.",
    features: [
      "Giường king-size",
      "Dịch vụ phòng lãng mạn",
      "Phòng tắm vách kính",
      "Âm thanh Bluetooth",
      "Két an toàn cá nhân",
    ],
  },
  5: {
    area: 58,
    view: "View biển và hồ bơi riêng",
    highlights:
      "Executive Sea View mang đến không gian rộng rãi, tiện nghi hội họp nhẹ ngay trong phòng.",
    description:
      "Phòng Executive Sea View phù hợp khách công tác với bàn làm việc rộng và kết nối ổn định. Căn phòng giúp nghỉ ngơi sau một ngày thành phố sôi động.",
    features: [
      "Bàn làm việc lớn",
      "Nước uống chào đón",
      "Đầu đọc Blu-ray",
      "Dịch vụ ủi ủi nhanh",
      "Bồn tắm vòi sen phân tách",
    ],
  },
  6: {
    area: 39,
    view: "View thành phố năng động",
    highlights:
      "Standard City View là lựa chọn tiết kiệm nhưng vẫn đầy đủ tiện nghi và gần trung tâm.",
    description:
      "Phòng Standard City View có diện tích vừa phải, trang trí tinh tế và tiện ích chuẩn 4 sao. Lý tưởng cho khách kinh doanh ngắn ngày.",
    features: [
      "Wifi miễn phí",
      "Máy pha cà phê",
      "Điều hòa inverter",
      "Sàn gỗ cao cấp",
      "Dụng cụ ủi đồ",
    ],
  },
  7: {
    area: 94,
    view: "Toàn cảnh thành phố và biển",
    highlights:
      "Royal Da Nang Penthouse là không gian sang trọng dành cho nhóm khách VIP hoặc gia đình lớn.",
    description:
      "Penthouse VIP cung cấp phòng ngủ chính lớn, phòng khách mở và bàn ăn riêng. Thiết kế đẳng cấp, phù hợp cho kỳ nghỉ cao cấp.",
    features: [
      "Phòng khách mở rộng",
      "Ăn sáng tại phòng",
      "Sảnh tiếp khách riêng",
      "Hệ thống âm thanh cao cấp",
      "Dịch vụ quản gia",
    ],
  },
  8: {
    area: 42,
    view: "View nội khu yên tĩnh",
    highlights:
      "Cozy Studio Apartment tiện nghi, ấm áp, phù hợp cho chuyến nghỉ ngắn ngày.",
    description:
      "Studio nhỏ gọn nhưng đầy đủ với khu vực tiếp khách, giường đôi và nhà tắm tiện nghi. Phù hợp khách đi một mình hoặc cặp đôi.",
    features: [
      "Bếp nấu nhỏ tiện lợi",
      "Két an toàn",
      "Bàn làm việc nhỏ",
      "TV 42 inch",
      "Vòi sen nóng lạnh",
    ],
  },
  9: {
    area: 48,
    view: "View vịnh Hạ Long kỳ ảo",
    highlights:
      "Heritage Bay View mang đến không gian lãng mạn với tầm nhìn vịnh mênh mang.",
    description:
      "Phòng Heritage Bay View có decor tinh tế, không gian yên tĩnh và cửa sổ lớn đón ánh sáng tự nhiên. Lý tưởng cho cặp đôi và khách thư giãn.",
    features: [
      "Cửa sổ panorama",
      "Dịch vụ phòng 24/7",
      "Mini bar cao cấp",
      "Ga trải giường sang trọng",
      "Bồn tắm massage",
    ],
  },
  10: {
    area: 65,
    view: "View vịnh và đường chân trời",
    highlights:
      "Dragon Pearl Suite có nội thất hiện đại, chiều sâu cảm giác không gian cao cấp.",
    description:
      "Suite dành cho khách muốn trải nghiệm đẳng cấp với phòng khách riêng, bàn ăn nhỏ và giường lớn. Không gian yên tĩnh, dịch vụ khéo léo.",
    features: [
      "Phòng khách riêng",
      "Bàn làm việc đa năng",
      "Bồn rửa mặt đôi",
      "Kệ rượu mini",
      "Truyền hình quốc tế",
    ],
  },
  11: {
    area: 56,
    view: "Hướng du thuyền và biển khơi",
    highlights:
      "Cruise Cabin Style tạo cảm giác như nghỉ trên du thuyền sang trọng giữa vịnh.",
    description:
      "Thiết kế nội thất gần gũi với phong cách du thuyền, phòng có giường đôi và khu vực ngồi thư giãn. Phù hợp cho kỳ nghỉ nghỉ dưỡng độc đáo.",
    features: [
      "Giường queen-size",
      "Âm thanh Bluetooth",
      "Mini bar tiện nghi",
      "Bảng điều khiển ánh sáng thông minh",
      "Vòi sen kiểu spa",
    ],
  },
  12: {
    area: 82,
    view: "View vịnh rộng mở",
    highlights:
      "Island Panorama Villa sở hữu sảnh đón riêng và không gian sinh hoạt lớn.",
    description:
      "Villa VIP với hai phòng ngủ lớn, phòng khách và ban công hướng vịnh. Màu sắc trang nhã và tiện ích gia đình đầy đủ.",
    features: [
      "Ban công rộng",
      "Phòng khách riêng",
      "Bàn ăn 6 ghế",
      "Wifi tốc độ cao",
      "Dịch vụ đưa đón sân bay",
    ],
  },
  13: {
    area: 44,
    view: "Hoàng hôn vịnh Hạ Long",
    highlights: "Sunset Standard Room trang bị tiện ích đầy đủ với giá hợp lý.",
    description:
      "Phòng cơ bản nhưng thoải mái, với giường êm và cửa sổ view hoàng hôn. Lý tưởng cho khách muốn tiết kiệm nhưng vẫn chất lượng.",
    features: [
      "Điều hòa cá nhân",
      "Wifi tốc độ cao",
      "TV thông minh",
      "Dụng cụ pha trà/cà phê",
      "Tủ lạnh mini",
    ],
  },
  14: {
    area: 72,
    view: "View vịnh và đồi núi",
    highlights:
      "Royal Halong Executive dành cho khách cần không gian làm việc và nghỉ ngơi cao cấp.",
    description:
      "Executive room có khu vực tiếp khách, bàn làm việc lớn và phòng tắm hiện đại. Thuận tiện cho công tác và thư giãn.",
    features: [
      "Bàn làm việc chuyên dụng",
      "Ghế thư giãn",
      "Sảnh tiếp khách nhỏ",
      "Ghế sofa da",
      "Dịch vụ ủi đồ nhanh",
    ],
  },
  15: {
    area: 75,
    view: "View vịnh và quảng trường",
    highlights:
      "Explorer Family Room mang lại không gian rộng rãi cho gia đình hoặc nhóm bạn.",
    description:
      "Phòng dành cho gia đình với nhiều giường và không gian sinh hoạt chung rộng. Tiện nghi phục vụ đầy đủ cho trẻ em và người lớn.",
    features: [
      "2 giường đôi",
      "Khu vực ăn uống nhỏ",
      "Két an toàn",
      "Bồn tắm + vòi sen",
      "Mini bar cao cấp",
    ],
  },
  16: {
    area: 47,
    view: "View vịnh lãng mạn",
    highlights:
      "Bayfront Honeymoon là lựa chọn cho cặp đôi muốn kỳ nghỉ riêng tư và lãng mạn.",
    description:
      "Phòng dành cho tuần trăng mật với trang trí dịu dàng, giường king và ánh sáng ấm áp. Bao gồm dịch vụ hoa tươi khi đặt trước.",
    features: [
      "Giường king lãng mạn",
      "Trang trí hoa tươi",
      "Bồn tắm đôi",
      "Mini bar sang trọng",
      "Dịch vụ phòng 24/7",
    ],
  },
  17: {
    area: 55,
    view: "View phố cổ Hà Nội",
    highlights: "Old Quarter Suite kết hợp nét di sản và tiện nghi hiện đại.",
    description:
      "Suite cổ điển nằm giữa trung tâm phố cổ, không gian ấm áp và kể cả bàn làm việc nhỏ cho khách du lịch.",
    features: [
      "Bếp nhỏ tiện lợi",
      "Nội thất gỗ truyền thống",
      "TV thông minh",
      "Wifi miễn phí",
      "Dịch vụ phòng nhanh",
    ],
  },
  18: {
    area: 50,
    view: "View Hồ Hoàn Kiếm",
    highlights:
      "Hoan Kiem Lake View có cửa sổ lớn đón ánh sáng và phong cảnh hồ thơ mộng.",
    description:
      "Phòng được thiết kế lịch lãm, mang đến cảm giác thư thái cùng tầm nhìn hồ yên bình. Phù hợp cho khách yêu sự tao nhã.",
    features: [
      "Cửa sổ view hồ",
      "Nệm êm cao cấp",
      "Bàn làm việc cá nhân",
      "Truyền hình cáp",
      "Quầy minibar",
    ],
  },
  19: {
    area: 60,
    view: "View trung tâm thành phố",
    highlights:
      "Capital Executive Room cung cấp không gian chuyên nghiệp cho khách công tác.",
    description:
      "Phòng rộng rãi, bàn làm việc lớn, ghế êm, và kết nối mạng ổn định. Lý tưởng cho khách doanh nhân và tiếp khách nhẹ.",
    features: [
      "Bàn làm việc lớn",
      "Dịch vụ in/scan",
      "Đầu đĩa Blu-ray",
      "Cà phê miễn phí",
      "Gin và tonic mini bar",
    ],
  },
  20: {
    area: 80,
    view: "View khu phố Pháp",
    highlights:
      "French Colonial Villa có phong cách tinh tế, yên tĩnh giữa phố cổ.",
    description:
      "Villa cổ điển với đồ nội thất châu Âu, phòng khách thoáng và phòng ngủ sang trọng. Mọi chi tiết đều được chăm chút.",
    features: [
      "Phong cách kiến trúc Pháp",
      "Bàn trà thư giãn",
      "TV 4K",
      "Mini bar cao cấp",
      "Dịch vụ đưa đón sân bay",
    ],
  },
  21: {
    area: 90,
    view: "View toàn cảnh Hà Nội",
    highlights:
      "Hanoi Penthouse đem lại tầm nhìn đắt giá cùng dịch vụ VIP chu đáo.",
    description:
      "Penthouse VIP với phòng khách rộng, phòng ăn riêng và khu vực giải trí. Lý tưởng cho khách doanh nhân cao cấp hoặc nhóm gia đình.",
    features: [
      "Sảnh tiếp khách riêng",
      "Khu vực bếp nhỏ",
      "Phòng tắm vòi sen và bồn",
      "Bộ đồ uống chào mừng",
      "Nhận phòng ưu tiên",
    ],
  },
  22: {
    area: 40,
    view: "View trung tâm sân vườn",
    highlights:
      "Standard City Center tối giản nhưng tiện nghi đầy đủ ngay trung tâm Hà Nội.",
    description:
      "Phòng dành cho khách di chuyển nhiều với tiện ích cơ bản, sạch sẽ và thoải mái.",
    features: [
      "Điều hòa inverter",
      "Tv màn hình phẳng",
      "Wifi miễn phí",
      "Két an toàn",
      "Dụng cụ pha trà/cà phê",
    ],
  },
  23: {
    area: 54,
    view: "View khu boutique thanh lịch",
    highlights:
      "Luxury Boutique Room mang phong cách tinh tế và trải nghiệm cá nhân hóa.",
    description:
      "Phòng boutique nhỏ nhắn với nội thất hiện đại, ánh sáng ấm áp và dịch vụ chu đáo. Phù hợp cho khách thích không gian sang trọng.",
    features: [
      "Gối lụa cao cấp",
      "Mini bar miễn phí",
      "Bồn tắm riêng",
      "Wifi chuẩn cao tốc",
      "Dịch vụ phòng 24/7",
    ],
  },
  24: {
    area: 95,
    view: "View skyline Hà Nội",
    highlights:
      "Presidential Capital là lựa chọn đỉnh cao với diện tích rộng và nội thất xa hoa.",
    description:
      "Phòng tổng thống có khu tiếp khách, phòng làm việc và phòng ngủ lớn. Thiết kế đắt giá, phù hợp cho đại diện công ty và VIP.",
    features: [
      "Sảnh VIP riêng",
      "Bàn họp nhỏ",
      "Hệ thống rạp mini",
      "Phục vụ phòng cao cấp",
      "Quà chào mừng",
    ],
  },
  25: {
    area: 50,
    view: "View sông Sài Gòn lãng mạn",
    highlights: "Saigon Skyline Room với cửa sổ lớn và tầm nhìn thời thượng.",
    description:
      "Phòng hiện đại, sáng sủa, phương hướng skyline. Lý tưởng cho khách muốn cảm nhận nhịp sống đô thị.",
    features: [
      "Cửa sổ panorama",
      "TV 55 inch",
      "Wifi tốc độ cao",
      "Mini bar đầy đủ",
      "Máy pha espresso",
    ],
  },
  26: {
    area: 62,
    view: "View trung tâm quận 1",
    highlights:
      "District 1 Suite có không gian rộng rãi, phù hợp cho khách công tác cao cấp.",
    description:
      "Suite quận 1 sở hữu phòng ngủ riêng biệt, phòng khách nhỏ và tiện ích giải trí hiện đại.",
    features: [
      "Phòng khách riêng",
      "Dịch vụ giặt ủi nhanh",
      "Khu vực làm việc",
      "Máy pha cà phê",
      "Bồn tắm nằm",
    ],
  },
  27: {
    area: 68,
    view: "View bến sông và cầu",
    highlights:
      "Riverside Apartment mang đến cảm giác nghỉ dưỡng ngay giữa lòng thành phố.",
    description:
      "Căn hộ sang trọng với layout 1 phòng ngủ, phòng khách và ban công hướng sông. Nội thất tiện nghi và phong cách hiện đại.",
    features: [
      "Ban công hướng sông",
      "Bếp nhỏ tiện lợi",
      "Wifi miễn phí",
      "TV 4K",
      "Dịch vụ ủi đồ",
    ],
  },
  28: {
    area: 38,
    view: "View thành phố nhộn nhịp",
    highlights: "Ben Thanh Standard bình dân nhưng vẫn sạch sẽ và thoải mái.",
    description:
      "Phòng tiêu chuẩn với thiết kế đơn giản, thích hợp cho khách du lịch ngắn ngày và kinh phí hợp lý.",
    features: [
      "Điều hòa tự động",
      "Wifi miễn phí",
      "Bồn tắm vòi sen",
      "Thay drap mỗi ngày",
      "Két an toàn",
    ],
  },
  29: {
    area: 84,
    view: "View trung tâm thành phố và sông Sài Gòn",
    highlights:
      "Pearl of the Orient có không gian rộng, nội thất cao cấp và dịch vụ năm sao.",
    description:
      "Phòng suite sang trọng với khu vực phòng khách, bàn ăn và ban công lớn. Lành mạnh cho kỳ nghỉ gia đình hoặc đối tác.",
    features: [
      "Phòng khách riêng",
      "Ban công rộng",
      "Bồn tắm vòi sen",
      "Mini bar miễn phí",
      "Sảnh đón riêng",
    ],
  },
  30: {
    area: 55,
    view: "View tòa nhà văn phòng",
    highlights:
      "Business Executive dành cho khách doanh nhân cần không gian làm việc hiệu quả.",
    description:
      "Phòng có bàn làm việc rộng, ghế êm và kết nối mạng ổn định. Lý tưởng cho doanh nghiệp và khách đi công tác.",
    features: [
      "Bàn làm việc lớn",
      "Wifi doanh nghiệp",
      "Dịch vụ in ấn",
      "Trà/cà phê miễn phí",
      "Tiện nghi giải trí",
    ],
  },
  31: {
    area: 88,
    view: "View vườn treo và thành phố",
    highlights:
      "Urban Oasis Villa có nhiều không gian thư giãn, phù hợp gia đình hoặc nhóm bạn.",
    description:
      "Villa sáu khách với phòng khách rộng, góc đọc sách và ban công xanh mát. Thiết kế mang đến cảm giác như ở nhà.",
    features: [
      "Phòng khách lớn",
      "Ban công vườn",
      "Bàn ăn 6 ghế",
      "Mini bar đầy đủ",
      "Wifi tốc độ cao",
    ],
  },
  32: {
    area: 46,
    view: "View khu trung tâm hiện đại",
    highlights:
      "Southern Comfort là phòng tiện nghi với gam màu ấm và cảm giác thư thái.",
    description:
      "Phòng ấm áp phù hợp khách nghỉ ngơi sau ngày dài tham quan. Trang bị đầy đủ tiện nghi và đồ dùng cao cấp.",
    features: [
      "Giường đôi êm ái",
      "Bồn tắm vòi sen",
      "Wifi miễn phí",
      "TV thông minh",
      "Két an toàn điện tử",
    ],
  },
};

const defaultRoomFeatures = [
  "WiFi miễn phí",
  "TV màn hình phẳng",
  "Mini bar cao cấp",
  "Máy điều hòa đời mới",
  "Dịch vụ phòng 24/7",
];

const roomViewMap = {
  beach: "View biển",
  ocean: "View biển",
  bay: "View vịnh",
  lake: "View hồ",
  skyline: "View thành phố",
  district: "View trung tâm thành phố",
};

const getRoomView = (room) => {
  const name = room.name.toLowerCase();
  if (name.includes("ocean") || name.includes("beach"))
    return roomViewMap.ocean;
  if (
    name.includes("bay") ||
    name.includes("halong") ||
    room.location === "Hạ Long"
  )
    return roomViewMap.bay;
  if (name.includes("lake") || room.location === "Hà Nội")
    return roomViewMap.lake;
  if (name.includes("skyline") || room.location === "Hồ Chí Minh")
    return roomViewMap.skyline;
  return "View thành phố";
};

const getRoomHighlights = (room) => {
  if (room.location === "Đà Nẵng")
    return "Căn phòng nằm gần bãi biển, thuận tiện ngắm hoàng hôn tuyệt đẹp.";
  if (room.location === "Hạ Long")
    return "Nằm bên vịnh Hạ Long, có tầm nhìn nước mênh mông và không khí trong lành.";
  if (room.location === "Hà Nội")
    return "Vị trí trung tâm, chỉ cách những điểm tham quan nổi tiếng vài phút đi bộ.";
  if (room.location === "Hồ Chí Minh")
    return "View thành phố sôi động, gần khu trung tâm thương mại và ẩm thực.";
  return "Vị trí đắc địa, phù hợp cho kỳ nghỉ sang trọng.";
};

const roomFeatureOverrides = (room) => {
  const features = [...defaultRoomFeatures];
  if (room.name.toLowerCase().includes("villa")) {
    features.push("Ban công riêng");
    features.push("Phòng khách rộng rãi");
  }
  if (
    room.name.toLowerCase().includes("suite") ||
    room.name.toLowerCase().includes("presidential")
  ) {
    features.push("Bồn tắm riêng");
    features.push("Dịch vụ cao cấp tại phòng");
  }
  if (
    room.name.toLowerCase().includes("oasis") ||
    room.name.toLowerCase().includes("river") ||
    room.name.toLowerCase().includes("bay")
  ) {
    features.push("Tầm nhìn đắt giá");
    features.push("Sân hiên thư giãn");
  }
  return features.slice(0, 7);
};

roomsData = roomsData.map((room) => {
  const detail = roomDetailsLookup[room.id];
  if (detail) {
    return {
      ...room,
      ...detail,
    };
  }

  const area = 28 + room.guests * 8;
  return {
    ...room,
    area,
    view: getRoomView(room),
    highlights: getRoomHighlights(room),
    description: `Phòng ${room.name} rộng ${area}m², thiết kế thanh lịch và trang bị đầy đủ tiện nghi cho cả kỳ nghỉ lẫn công tác. Đây là lựa chọn lý tưởng để tận hưởng trải nghiệm khách sạn 5 sao với không gian riêng tư, hiện đại và thoải mái.`,
    features: roomFeatureOverrides(room),
  };
});
