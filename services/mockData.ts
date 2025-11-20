
import { Product, StyleCategory } from "../types";

// =============================================================================
// [SIMULATED BACKEND / 模拟后台数据]
//
// This file acts as the database for the application demo.
// In a real-world scenario, this data would come from your Product Management System (CMS/ERP).
//
// To edit products in this demo, simply modify the objects in the PRODUCT_LIBRARY below.
// 若要在此演示中编辑商品，请直接修改下方 PRODUCT_LIBRARY 中的对象。
// =============================================================================

const PRODUCT_LIBRARY: Record<string, Product[]> = {
  casual: [
    {
      id: 'c1',
      nameEn: 'Classic White Sneakers',
      nameZh: '简约小白鞋',
      price: '$89.00',
      imageUrl: 'https://images.unsplash.com/photo-1560769629-975e13f0c470?auto=format&fit=crop&w=200&q=80',
      descriptionEn: 'Versatile and comfortable white sneakers made from premium sustainable leather. Perfect for all-day wear.',
      descriptionZh: '百搭舒适的小白鞋，采用优质环保皮革制成。非常适合全天穿着。',
      storeNameEn: 'IFC Mall',
      storeNameZh: '国际金融中心店',
      distance: '0.5km'
    },
    {
      id: 'c2',
      nameEn: 'Vintage Denim Jacket',
      nameZh: '复古牛仔外套',
      price: '$120.00',
      imageUrl: 'https://images.unsplash.com/photo-1584370848010-d7fe6bc0d9de?auto=format&fit=crop&w=200&q=80',
      descriptionEn: 'A timeless classic. This oversized denim jacket features distressed details and a soft, worn-in feel.',
      descriptionZh: '永恒的经典。这款宽松牛仔外套具有做旧细节，穿着柔软舒适，自带复古感。',
      storeNameEn: 'Taikoo Li Sanlitun',
      storeNameZh: '三里屯太古里店',
      distance: '2.3km'
    },
    {
      id: 'c3',
      nameEn: 'Canvas Tote Bag',
      nameZh: '帆布托特包',
      price: '$45.00',
      imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=200&q=80',
      descriptionEn: 'Durable organic cotton canvas tote with reinforced handles. Spacious enough for your laptop and daily essentials.',
      descriptionZh: '耐用的有机棉帆布托特包，手柄加固。容量大，足以放下笔记本电脑和日常必需品。',
      storeNameEn: 'Grand Gateway 66',
      storeNameZh: '港汇恒隆广场店',
      distance: '1.1km'
    }
  ],
  business: [
    {
      id: 'b1',
      nameEn: 'Structured Blazer',
      nameZh: '职场西装外套',
      price: '$199.00',
      imageUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=200&q=80',
      descriptionEn: 'Sharp and sophisticated. This tailored blazer elevates any work outfit with its clean lines and premium fabric.',
      descriptionZh: '干练精致。这款剪裁考究的西装外套凭借利落的线条和优质面料，瞬间提升职场气场。',
      storeNameEn: 'World Financial Center',
      storeNameZh: '环球金融中心店',
      distance: '0.2km'
    },
    {
      id: 'b2',
      nameEn: 'Leather Loafers',
      nameZh: '真皮乐福鞋',
      price: '$150.00',
      imageUrl: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=200&q=80',
      descriptionEn: 'Handcrafted leather loafers combining elegance with ease. Features a cushioned insole for office comfort.',
      descriptionZh: '手工制作的真皮乐福鞋，集优雅与舒适于一身。配有软垫鞋垫，适合办公室久坐久站。',
      storeNameEn: 'Plaza 66',
      storeNameZh: '恒隆广场店',
      distance: '3.5km'
    },
    {
      id: 'b3',
      nameEn: 'Slim Fit Trousers',
      nameZh: '修身西裤',
      price: '$95.00',
      imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=200&q=80',
      descriptionEn: 'Modern slim fit trousers that offer flexibility and style. Wrinkle-resistant fabric keeps you looking crisp.',
      descriptionZh: '现代修身西裤，兼顾活动自如与时尚感。抗皱面料让您时刻保持利落形象。',
      storeNameEn: 'K11 Art Mall',
      storeNameZh: 'K11 购物艺术中心店',
      distance: '0.8km'
    }
  ],
  night_out: [
    {
      id: 'n1',
      nameEn: 'Strappy Stilettos',
      nameZh: '细高跟凉鞋',
      price: '$130.00',
      imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=200&q=80',
      descriptionEn: 'Make an entrance with these elegant stilettos. The delicate straps provide support while elongating the legs.',
      descriptionZh: '这款优雅的细高跟鞋让您惊艳登场。精致的带子在提供支撑的同时，完美修饰腿部线条。',
      storeNameEn: 'MixC World',
      storeNameZh: '万象天地店',
      distance: '5.0km'
    },
    {
      id: 'n2',
      nameEn: 'Velvet Clutch',
      nameZh: '丝绒手拿包',
      price: '$75.00',
      imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=200&q=80',
      descriptionEn: 'Luxurious soft velvet clutch with gold hardware. The perfect accessory to hold your evening essentials.',
      descriptionZh: '奢华柔软的丝绒手拿包，配有金色配件。是存放晚宴必需品的完美配饰。',
      storeNameEn: 'Reel Department Store',
      storeNameZh: '芮欧百货店',
      distance: '1.5km'
    },
    {
      id: 'n3',
      nameEn: 'Statement Earrings',
      nameZh: '水晶耳环',
      price: '$55.00',
      imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=200&q=80',
      descriptionEn: 'Eye-catching crystal drop earrings that catch the light beautifully. Lightweight design for comfortable wear.',
      descriptionZh: '引人注目的水晶吊坠耳环，光彩夺目。轻量化设计，佩戴舒适。',
      storeNameEn: 'Joy City',
      storeNameZh: '大悦城店',
      distance: '4.2km'
    }
  ]
};

/**
 * Simulates a "Smart Search" against the product library based on the generated style.
 */
export const getSuggestedProducts = (category: StyleCategory): Product[] => {
  // Map the StyleCategory enum (which now contains simple keys) to the keys in PRODUCT_LIBRARY
  // PRODUCT_LIBRARY keys are 'casual', 'business', 'night_out'
  return PRODUCT_LIBRARY[category] || [];
};
