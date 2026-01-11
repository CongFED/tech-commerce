export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  description: string;
  shortDescription: string;
  specs: { label: string; value: string }[];
  inStock: boolean;
  featured: boolean;
  rating: number;
  reviews: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: "1",
    name: "Pin Lithium & BMS",
    slug: "pin-lithium-bms",
    description: "Pin Lithium chất lượng cao và hệ thống quản lý pin BMS tiên tiến",
    image: "https://images.unsplash.com/photo-1619953942547-233eab5a70d6?w=800",
    productCount: 24,
  },
  {
    id: "2",
    name: "Inverter & Biến Tần",
    slug: "inverter-bien-tan",
    description: "Inverter công nghiệp và biến tần hiệu suất cao",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800",
    productCount: 18,
  },
  {
    id: "3",
    name: "Năng Lượng Mặt Trời",
    slug: "nang-luong-mat-troi",
    description: "Tấm pin mặt trời và giải pháp điện năng lượng mặt trời",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800",
    productCount: 32,
  },
  {
    id: "4",
    name: "Hệ Thống Lưu Trữ",
    slug: "he-thong-luu-tru",
    description: "Giải pháp lưu trữ năng lượng quy mô lớn",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800",
    productCount: 15,
  },
  {
    id: "5",
    name: "Thiết Bị Công Nghiệp",
    slug: "thiet-bi-cong-nghiep",
    description: "Máy móc và thiết bị công nghiệp chuyên dụng",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebb6122?w=800",
    productCount: 45,
  },
  {
    id: "6",
    name: "Phụ Tùng Kỹ Thuật",
    slug: "phu-tung-ky-thuat",
    description: "Linh kiện và phụ tùng kỹ thuật chính hãng",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800",
    productCount: 120,
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Pin Lithium LiFePO4 200Ah",
    slug: "pin-lithium-lifepo4-200ah",
    category: "Pin Lithium & BMS",
    categorySlug: "pin-lithium-bms",
    price: 15500000,
    originalPrice: 18000000,
    image: "https://images.unsplash.com/photo-1619953942547-233eab5a70d6?w=800",
    images: [
      "https://images.unsplash.com/photo-1619953942547-233eab5a70d6?w=800",
      "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=800",
    ],
    description: "Pin Lithium LiFePO4 200Ah chất lượng cao, tuổi thọ lên đến 6000 chu kỳ sạc. Phù hợp cho hệ thống năng lượng mặt trời, UPS và xe điện.",
    shortDescription: "Pin Lithium cao cấp 200Ah, tuổi thọ 6000 chu kỳ",
    specs: [
      { label: "Dung lượng", value: "200Ah" },
      { label: "Điện áp", value: "12.8V" },
      { label: "Chu kỳ sạc", value: "6000+" },
      { label: "Bảo hành", value: "5 năm" },
    ],
    inStock: true,
    featured: true,
    rating: 4.9,
    reviews: 156,
  },
  {
    id: "2",
    name: "Inverter Hybrid 5kW",
    slug: "inverter-hybrid-5kw",
    category: "Inverter & Biến Tần",
    categorySlug: "inverter-bien-tan",
    price: 28000000,
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800",
    images: [
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800",
    ],
    description: "Inverter Hybrid 5kW tích hợp sạc MPPT, hỗ trợ kết nối lưới và off-grid. Hiệu suất chuyển đổi lên đến 97.6%.",
    shortDescription: "Inverter Hybrid thông minh, hiệu suất 97.6%",
    specs: [
      { label: "Công suất", value: "5kW" },
      { label: "Hiệu suất", value: "97.6%" },
      { label: "MPPT", value: "2 kênh" },
      { label: "Bảo hành", value: "10 năm" },
    ],
    inStock: true,
    featured: true,
    rating: 4.8,
    reviews: 89,
  },
  {
    id: "3",
    name: "Tấm Pin Mặt Trời 550W Mono",
    slug: "tam-pin-mat-troi-550w-mono",
    category: "Năng Lượng Mặt Trời",
    categorySlug: "nang-luong-mat-troi",
    price: 4200000,
    originalPrice: 4800000,
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800",
    images: [
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800",
    ],
    description: "Tấm pin mặt trời Mono PERC 550W hiệu suất cao, công nghệ Half-cell giảm tổn thất điện năng.",
    shortDescription: "Pin mặt trời Mono 550W, công nghệ Half-cell",
    specs: [
      { label: "Công suất", value: "550W" },
      { label: "Hiệu suất", value: "21.3%" },
      { label: "Loại cell", value: "Mono PERC" },
      { label: "Bảo hành", value: "25 năm" },
    ],
    inStock: true,
    featured: true,
    rating: 4.7,
    reviews: 234,
  },
  {
    id: "4",
    name: "BMS Smart 16S 100A",
    slug: "bms-smart-16s-100a",
    category: "Pin Lithium & BMS",
    categorySlug: "pin-lithium-bms",
    price: 2800000,
    image: "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=800",
    images: [
      "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=800",
    ],
    description: "BMS thông minh 16S 100A với Bluetooth, hỗ trợ app giám sát từ xa. Bảo vệ toàn diện cho hệ thống pin Lithium.",
    shortDescription: "BMS thông minh 16S, kết nối Bluetooth",
    specs: [
      { label: "Cấu hình", value: "16S" },
      { label: "Dòng xả", value: "100A" },
      { label: "Kết nối", value: "Bluetooth 5.0" },
      { label: "Bảo hành", value: "2 năm" },
    ],
    inStock: true,
    featured: false,
    rating: 4.6,
    reviews: 78,
  },
  {
    id: "5",
    name: "Hệ Thống Lưu Trữ 10kWh",
    slug: "he-thong-luu-tru-10kwh",
    category: "Hệ Thống Lưu Trữ",
    categorySlug: "he-thong-luu-tru",
    price: 85000000,
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800",
    images: [
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800",
    ],
    description: "Hệ thống lưu trữ năng lượng 10kWh tích hợp, sẵn sàng lắp đặt. Phù hợp cho hộ gia đình và doanh nghiệp nhỏ.",
    shortDescription: "Hệ thống lưu trữ 10kWh all-in-one",
    specs: [
      { label: "Dung lượng", value: "10kWh" },
      { label: "Inverter", value: "5kW" },
      { label: "Tuổi thọ", value: "15 năm" },
      { label: "Bảo hành", value: "10 năm" },
    ],
    inStock: true,
    featured: true,
    rating: 4.9,
    reviews: 45,
  },
  {
    id: "6",
    name: "Biến Tần ABB 15kW",
    slug: "bien-tan-abb-15kw",
    category: "Inverter & Biến Tần",
    categorySlug: "inverter-bien-tan",
    price: 42000000,
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebb6122?w=800",
    images: [
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebb6122?w=800",
    ],
    description: "Biến tần công nghiệp ABB 15kW, điều khiển vector chính xác. Tiết kiệm năng lượng lên đến 30%.",
    shortDescription: "Biến tần ABB công nghiệp 15kW",
    specs: [
      { label: "Công suất", value: "15kW" },
      { label: "Điện áp", value: "380V 3 pha" },
      { label: "Tần số", value: "0-400Hz" },
      { label: "Bảo hành", value: "3 năm" },
    ],
    inStock: true,
    featured: false,
    rating: 4.8,
    reviews: 67,
  },
];

export const news = [
  {
    id: "1",
    title: "Xu hướng năng lượng mặt trời 2024: Công nghệ và thị trường",
    slug: "xu-huong-nang-luong-mat-troi-2024",
    excerpt: "Khám phá những xu hướng mới nhất trong ngành năng lượng mặt trời và cách chúng đang thay đổi thị trường Việt Nam.",
    content: "Nội dung chi tiết về xu hướng năng lượng mặt trời...",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800",
    category: "Tin tức ngành",
    date: "2024-01-15",
    author: "Nguyễn Văn A",
  },
  {
    id: "2",
    title: "Hướng dẫn chọn pin Lithium phù hợp cho hệ thống solar",
    slug: "huong-dan-chon-pin-lithium-solar",
    excerpt: "Bài viết hướng dẫn chi tiết cách lựa chọn pin Lithium phù hợp với nhu cầu sử dụng của bạn.",
    content: "Nội dung chi tiết về cách chọn pin Lithium...",
    image: "https://images.unsplash.com/photo-1619953942547-233eab5a70d6?w=800",
    category: "Hướng dẫn",
    date: "2024-01-10",
    author: "Trần Thị B",
  },
  {
    id: "3",
    title: "Giải pháp lưu trữ năng lượng cho doanh nghiệp",
    slug: "giai-phap-luu-tru-nang-luong-doanh-nghiep",
    excerpt: "Tìm hiểu các giải pháp lưu trữ năng lượng hiệu quả cho doanh nghiệp vừa và nhỏ.",
    content: "Nội dung chi tiết về giải pháp lưu trữ...",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800",
    category: "Giải pháp",
    date: "2024-01-05",
    author: "Lê Văn C",
  },
];
