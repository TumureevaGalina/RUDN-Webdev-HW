import item1 from "../assets/img/item/1 (1).png";
import item2 from "../assets/img/item/1 (2).png";
import item3 from "../assets/img/item/1 (3).png";
import item4 from "../assets/img/item/1 (4).png";
import item5 from "../assets/img/item/1 (5).png";
import item6 from "../assets/img/item/1 (6).png";
import item7 from "../assets/img/item/1 (7).png";
import item8 from "../assets/img/item/1 (8).png";
import item9 from "../assets/img/item/1 (9).png";

export type Item = {
  id: number;
  title: string;
  description: string;
  image: string;
};

export const items: Item[] = [
  {
    id: 1,
    title: "Кремовый замок",
    description: "Нежный крем любого цвета на выбор, ванильная основа",
    image: item1,
  },
  {
    id: 2,
    title: "Малиновый рай",
    description: "Воздушный крем, темная основа и ягода малины",
    image: item2,
  },
  {
    id: 3,
    title: "Фейерверк",
    description: "Разноцветный крем, с бисквитной основой",
    image: item3,
  },
  {
    id: 4,
    title: "Мыс безумия",
    description: "Разноцветная основа, стружка и нежный крем",
    image: item4,
  },
  {
    id: 5,
    title: "Шоколадный мир",
    description: "Ореховая стружка, нежный крем и шоколадная основа",
    image: item5,
  },
  {
    id: 6,
    title: "Слезы дракона",
    description: "Нежный крем любого цвета на выбор, вафельная основа",
    image: item6,
  },
  {
    id: 7,
    title: "Летняя фантазия",
    description: "Украшения в форме сердец, для любимого человека",
    image: item7,
  },
  {
    id: 8,
    title: "Облачная сказка",
    description: "Светлая основа, нежный крем со стружкой сверху",
    image: item8,
  },
  {
    id: 9,
    title: "Темный рыцарь",
    description: "Темная основа, нежный крем и вкусные шарики",
    image: item9,
  },
];
