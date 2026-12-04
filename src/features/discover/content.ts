// Static content shown on the Discover tab.

export interface DogCategory {
  id: number;
  name: string;
  description: string;
  examples: string;
  image: string;
}

export interface CareTipSection {
  title: string;
  tips: readonly string[];
}

export const DOG_FACTS: readonly string[] = [
  "A dog's sense of smell is about 40 times better than ours, and they can detect some odors in parts per trillion.",
  "Dogs can hear sounds up to four times further away than humans and can detect frequencies humans cannot.",
  "The tallest dog ever was a Great Dane named Zeus who stood 44 inches tall and measured 7'4\" on his hind legs.",
  "Dogs have three eyelids - an upper, lower, and third lid (nictitating membrane) that helps keep their eyes moist and protected.",
  "A Greyhound can run up to 45 miles per hour, making them the fastest dogs and one of the fastest land animals.",
  "Dalmatian puppies are born completely white, with their spots developing as they grow during the first weeks of life.",
  "Dogs' nose prints are unique - just like human fingerprints - and can be used for identification.",
  "The Basenji is the only dog breed that doesn't bark, but they make a yodel-like sound called a 'baroo'.",
  "Newfoundlands have water-resistant coats and webbed feet, making them excellent swimmers and rescue dogs.",
  "The Labrador Retriever has been America's most popular dog breed for over 30 years according to AKC registrations.",
  "Dogs can smell human emotions and can detect when people are stressed or afraid.",
  "The Norwegian Lundehund is the only dog with six toes on each foot, evolved for climbing steep cliffs.",
  "Dogs can be trained to detect medical conditions like cancer, diabetes, and epileptic seizures before they occur.",
  "A dog's average body temperature is higher than humans at about 101-102.5°F (38.3-39.2°C).",
  "The Bloodhound's sense of smell is so accurate that their tracking results are admissible as evidence in court.",
];

export const DOG_CATEGORIES: readonly DogCategory[] = [
  {
    id: 1,
    name: "Working Dogs",
    description:
      "Bred for jobs such as guarding property, pulling sleds and performing water rescues",
    examples: "Siberian Husky, Bernese Mountain Dog, Doberman Pinscher",
    image:
      "https://www.akc.org/wp-content/uploads/2017/11/Siberian-Husky-standing-outdoors-in-the-winter.jpg",
  },
  {
    id: 2,
    name: "Herding Dogs",
    description:
      "Bred to gather, herd, and protect livestock such as sheep and cattle",
    examples: "Border Collie, Australian Shepherd, German Shepherd",
    image:
      "https://www.akc.org/wp-content/uploads/2017/11/Border-Collie-on-seesaw-in-agility.jpg",
  },
  {
    id: 3,
    name: "Sporting Dogs",
    description: "Developed to assist hunters in finding and retrieving game",
    examples: "Labrador Retriever, Golden Retriever, Pointer",
    image:
      "https://www.akc.org/wp-content/uploads/2017/11/Golden-Retriever-Slide-11.jpg",
  },
  {
    id: 4,
    name: "Toy Dogs",
    description:
      "Small companion dogs, perfect for apartment living and lap warming",
    examples: "Chihuahua, Pomeranian, Shih Tzu",
    image:
      "https://www.akc.org/wp-content/uploads/2017/11/Pomeranian-On-White-01.jpg",
  },
  {
    id: 5,
    name: "Hound Dogs",
    description: "Bred for hunting by sight or scent",
    examples: "Beagle, Bloodhound, Greyhound",
    image:
      "https://www.akc.org/wp-content/uploads/2017/11/Beagles-standing-in-a-frosty-field-on-a-cold-morning.jpg",
  },
];

export const TRAINING_TIPS: readonly string[] = [
  "Start training your puppy as soon as you bring them home",
  "Use positive reinforcement with treats and praise",
  "Keep training sessions short (5-10 minutes) and fun",
  "Be consistent with commands and expectations",
  "Socialize your puppy with different people, pets, and environments",
  "Focus on one command at a time until mastered",
  "Always end training sessions on a positive note",
];

export const HEALTH_TIPS: readonly string[] = [
  "Schedule regular veterinary check-ups (at least once a year)",
  "Keep vaccinations up-to-date",
  "Maintain dental hygiene with regular brushing",
  "Provide regular exercise appropriate for your dog's breed and age",
  "Feed high-quality dog food appropriate for your dog's life stage",
  "Monitor weight to prevent obesity",
  "Check ears, eyes, and teeth regularly for signs of problems",
];

export const GROOMING_TIPS: readonly string[] = [
  "Brush your dog regularly based on coat type",
  "Bathe only when necessary to preserve natural oils",
  "Trim nails regularly before they get too long",
  "Clean ears to prevent infection",
  "Brush teeth several times a week to prevent dental issues",
  "Check for parasites like fleas and ticks after outdoor activities",
  "Consider professional grooming for breeds with special coat needs",
];

export const CARE_TIP_SECTIONS: readonly CareTipSection[] = [
  { title: "Basic Training Tips", tips: TRAINING_TIPS },
  { title: "Health & Wellness", tips: HEALTH_TIPS },
  { title: "Grooming Advice", tips: GROOMING_TIPS },
];

/** Breeds linked from the "Popular Breeds" card. */
export const POPULAR_BREEDS: readonly string[] = [
  "Golden Retriever",
  "German Shepherd",
  "Labrador Retriever",
];
