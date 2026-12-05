import type { MenuCategory, MenuItemDoc } from "@/types";

import { drinkOptionGroups } from "./options";

export const categoryLabels: Record<MenuCategory, string> = {
  coffee: "กาแฟ",
  non_coffee: "ไม่ใช่กาแฟ",
  bakery: "เบเกอรี่",
};

/**
 * Starting menu. The live menu is in Firestore (menuItems); the owner writes
 * this list there once with the "ตั้งค่าข้อมูลเริ่มต้น" button.
 */
export const seedMenuItems: (MenuItemDoc & { id: string })[] = [
  {
    id: "brown-sugar-latte",
    name: "Brown sugar latte",
    thaiName: "บราวน์ชูการ์ลาเต้",
    description: "เอสเพรสโซ นมสด และบราวน์ชูการ์หอมละมุน",
    price: 75,
    category: "coffee",
    isPopular: true,
    available: true,
    sortOrder: 10,
    optionGroups: drinkOptionGroups,
  },
  {
    id: "iced-matcha",
    name: "Iced matcha",
    thaiName: "มัทฉะลาเต้",
    description: "มัทฉะเกรดพิธีการ นมสด และความหวานพอดี",
    price: 85,
    category: "non_coffee",
    isPopular: true,
    available: true,
    sortOrder: 20,
    optionGroups: drinkOptionGroups,
  },
  {
    id: "dirty",
    name: "Dirty",
    thaiName: "เดอร์ตี้",
    description: "นมเย็นจัด ราดช็อตเอสเพรสโซเข้มข้น",
    price: 85,
    category: "coffee",
    isNew: true,
    available: true,
    sortOrder: 30,
    optionGroups: drinkOptionGroups,
  },
  {
    id: "orange-black",
    name: "Orange black",
    thaiName: "ออเรนจ์แบล็ก",
    description: "อเมริกาโน่เย็นกับน้ำส้มคั้นสด",
    price: 80,
    category: "coffee",
    isNew: true,
    available: true,
    sortOrder: 40,
    optionGroups: drinkOptionGroups,
  },
  {
    id: "butter-croissant",
    name: "Butter croissant",
    thaiName: "ครัวซองต์เนยสด",
    description: "อบใหม่ทุกเช้า หอมเนยฝรั่งเศส",
    price: 65,
    category: "bakery",
    available: true,
    sortOrder: 50,
    optionGroups: [],
  },
  {
    id: "banana-bread",
    name: "Banana bread",
    thaiName: "เค้กกล้วยหอม",
    description: "เค้กกล้วยหอมเนื้อนุ่ม วอลนัตกรุบกรอบ",
    price: 70,
    category: "bakery",
    available: true,
    sortOrder: 60,
    optionGroups: [],
  },
];

