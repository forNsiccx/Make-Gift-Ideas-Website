import { CategoryData } from './types';

export const categories: CategoryData[] = [
  {
    title: "Gifts for people who have everything",
    description: "They buy whatever they want, whenever they want. Here are unique, experiential, or highly specific gifts they probably haven't thought of.",
    slug: "gift-ideas-for-people-who-have-everything",
    preset: { relationship: "Person who has everything", budget: 150, occasion: "Any" }
  },
  {
    title: "Gifts for your crush",
    description: "Thoughtful but not overly intense. Perfect gift ideas to show you care without making things weird.",
    slug: "gift-ideas-for-crush",
    preset: { relationship: "Crush", budget: 30, occasion: "Just because" }
  },
  {
    title: "Gifts for Wife",
    description: "Make her feel truly special with these curated, high-quality gift ideas tailored for wives.",
    slug: "gift-ideas-for-wife",
    preset: { relationship: "Wife", budget: 200, occasion: "Anniversary" }
  },
  {
    title: "Gifts for gamers",
    description: "Level up their setup with these accessories, merch, and practical items every gamer needs.",
    slug: "gift-ideas-for-gamers",
    preset: { relationship: "Gamer", interests: "Gaming, Video Games, PC, Console", budget: 100 }
  },
  {
    title: "Gifts for moms who say they don't want anything",
    description: "She says 'don't get me anything,' but she'll absolutely love these thoughtful, pampering ideas.",
    slug: "gift-ideas-for-mom",
    preset: { relationship: "Mom", budget: 75, interests: "Relaxation, Home, Sentimental" }
  },
  {
    title: "Gifts under $20",
    description: "Tight on budget? These highly-rated, clever gifts look way more expensive than they actually are.",
    slug: "gift-ideas-under-20",
    preset: { budget: 20 }
  },
  {
    title: "Last-minute gifts",
    description: "Forgot an occasion? Don't panic. These are instantly deliverable or easily accessible last-minute winners.",
    slug: "last-minute-gift-ideas",
    preset: { occasion: "Last-minute", interests: "Digital, Subscriptions, Quick Delivery" }
  },
  {
    title: "Unique gifts",
    description: "Skip the generic store-bought items and get them something weird, wonderful, and totally unique.",
    slug: "unique-gift-ideas",
    preset: { interests: "Quirky, Unique, Unusual, Artisan" }
  },
  {
    title: "Funny gifts",
    description: "Bring a smile to their face with these hilarious, lighthearted gag gifts and funny novelties.",
    slug: "funny-gift-ideas",
    preset: { interests: "Comedy, Humor, Pranks" }
  },
  {
    title: "Personalized gifts",
    description: "Add a custom touch. Gifts with their name, a special date, or a custom message that they'll treasure forever.",
    slug: "personalized-gift-ideas",
    preset: { interests: "Custom, Personalized, Monogram, Sentimental" }
  },
  {
    title: "Gifts for Boyfriend",
    description: "Find the perfect gift for your boyfriend, whether he's into tech, sports, or just needs a good upgrade.",
    slug: "gift-ideas-for-boyfriend",
    preset: { relationship: "Boyfriend", budget: 100 }
  },
  {
    title: "Gifts for Girlfriend",
    description: "Spoil your girlfriend with these top-rated, thoughtful ideas she's guaranteed to love.",
    slug: "gift-ideas-for-girlfriend",
    preset: { relationship: "Girlfriend", budget: 100 }
  },
  {
    title: "Gifts for Dad",
    description: "Dads are notoriously hard to shop for. Here are practical, cool, and useful gifts for fathers.",
    slug: "gift-ideas-for-dad",
    preset: { relationship: "Dad", budget: 100, interests: "Practical, Tools, Tech, Dad jokes" }
  }
];
