import FruitbatImg from '../media/project-media/fruitbat.webp';
import CaseStudy from '../projects/CaseStudy';

// Fruitbat is featured on the About page, not in the projects grid, but her
// page uses the same shape and route as a project.
const fruitbat = {
  title: "Fruitbat",
  description: "My assistant: a mutt with astounding toy-throwing accuracy, a passion for parkour, and a strict cheese-and-meat diet. Allegedly 8 years old.",
  image: FruitbatImg,
  page: CaseStudy,
  url: "fruitbat",
  year: 2018,
  type: ["dog"],
  tags: ["dog", "mutt", "assistant", "parkour", "cheese"],
  caseStudy: {
    title: "Fruitbat",
    year: 2018,
    image: FruitbatImg,
    organization: "The Pine Household",
    role: "Assistant & Chief Parkour Officer",
    timeline: "2018 – Present",
    summary: [
      "Fruitbat is my assistant. She's a mutt, so her exact lineage is confidential, even to her.",
      "Despite her name, she won't touch fruit. Her diet is cheese and meat, and she considers the matter closed.",
      "She is 8 years old. Nobody believes this, and she has no plans to help her case.",
    ],
    highlights: [
      "Throws toys with astounding accuracy. Yes, she throws them.",
      "Treats every surface as a parkour course.",
      "Remains, at 8 years old, frankly unbelievable.",
    ],
    stack: ["Cheese", "Meat", "Parkour", "Precision toy throwing", "Ears"],
    hero: {
      src: FruitbatImg,
      alt: "Fruitbat, a small black dog with a gray muzzle, amber eyes, and huge upright ears, sitting on the grass in an orange harness and a Halloween-print collar.",
      caption: "Fruitbat, on duty.",
    },
    note: {
      icon: "fa-paw",
      text: "Fruitbat isn't taking new clients, but offers of cheese will be considered.",
    },
  },
};

export default fruitbat;
