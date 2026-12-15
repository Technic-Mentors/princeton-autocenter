import { images } from "./images";

export const blogCategories = [
  "All",
  "Maintenance",
  "Engine",
  "Tires & Brakes",
  "Seasonal Tips",
  "Diagnostics",
];

export const blogPosts = [
  {
    slug: "signs-your-car-needs-engine-repair",
    title: "5 Signs Your Car Needs Engine Repair Before It's Too Late",
    category: "Engine",
    excerpt:
      "Strange noises, warning lights, and power loss can all signal engine trouble. Here's what to watch for and when to get it checked.",
    image: images.engineRepair,
    date: "2026-11-12",
    author: "Princeton Auto Repair Team",
    featured: true,
    content: [
      "Your engine rarely fails without warning. In most cases, it gives you several signals long before a serious breakdown — the key is knowing what to look and listen for.",
      "Unusual noises like knocking, ticking, or grinding are often the first sign something is wrong internally. These sounds shouldn't be ignored, even if your car still seems to drive fine.",
      "A noticeable loss of power, rough idling, or stalling at stops can point to fuel delivery, ignition, or sensor issues that are best diagnosed with a full computer scan.",
      "Overheating is one of the most serious warning signs, and continuing to drive an overheating vehicle can cause permanent engine damage.",
      "If your check engine light comes on, don't wait. A quick diagnostic scan can catch a minor issue before it turns into a major repair bill.",
    ],
  },
  {
    slug: "how-often-should-you-rotate-tires",
    title: "How Often Should You Rotate Your Tires?",
    category: "Tires & Brakes",
    excerpt:
      "Regular tire rotation extends tire life and improves handling. Here's how often you should do it and why it matters.",
    image: images.tireService,
    date: "2026-10-28",
    author: "Princeton Auto Repair Team",
    featured: false,
    content: [
      "Tire rotation moves each tire to a different position on your vehicle to promote even tread wear across all four tires.",
      "Most manufacturers recommend rotating tires every 5,000 to 7,500 miles, or roughly every other oil change.",
      "Even wear means more predictable handling, better traction in wet or winter conditions, and a longer overall tire lifespan.",
      "Skipping rotations can lead to uneven wear patterns that force you to replace tires sooner than necessary.",
    ],
  },
  {
    slug: "winter-car-maintenance-checklist",
    title: "Winter Car Maintenance Checklist for New Jersey Drivers",
    category: "Seasonal Tips",
    excerpt:
      "Cold weather is tough on vehicles. Use this checklist to make sure your car is ready for winter driving conditions.",
    image: images.carBattery,
    date: "2026-11-02",
    author: "Princeton Auto Repair Team",
    featured: false,
    content: [
      "Cold temperatures put extra strain on your battery, tires, fluids, and belts. A pre-winter inspection can help you avoid getting stranded.",
      "Battery performance drops significantly in cold weather, so it's smart to have your battery and charging system tested before temperatures fall.",
      "Check your tire tread depth and pressure — cold air causes tire pressure to drop, which affects handling and fuel economy.",
      "Make sure your coolant, oil, and wiper fluid are all at the correct levels and rated for cold temperatures.",
    ],
  },
  {
    slug: "what-does-check-engine-light-mean",
    title: "What Does a Check Engine Light Actually Mean?",
    category: "Diagnostics",
    excerpt:
      "A check engine light can mean a dozen different things. Here's how to tell the difference between minor and serious issues.",
    image: images.engineComponents,
    date: "2026-09-18",
    author: "Princeton Auto Repair Team",
    featured: false,
    content: [
      "The check engine light is triggered whenever your vehicle's computer detects a reading outside of normal parameters.",
      "A steady light usually means a non-urgent issue, such as a loose gas cap or a failing sensor, while a flashing light often signals a serious problem like an engine misfire.",
      "Only a proper diagnostic scan can tell you exactly which system triggered the light — guessing can lead to replacing the wrong parts.",
      "If your check engine light comes on, schedule a diagnostic appointment as soon as possible to avoid further damage.",
    ],
  },
  {
    slug: "brake-pad-replacement-warning-signs",
    title: "7 Warning Signs You Need New Brake Pads",
    category: "Tires & Brakes",
    excerpt:
      "Squealing, grinding, and vibration are just a few signs your brake pads may need attention. Here's the full list.",
    image: images.brakeRepair,
    date: "2026-08-22",
    author: "Princeton Auto Repair Team",
    featured: false,
    content: [
      "Brake pads wear down gradually, which means the warning signs can be subtle at first.",
      "A high-pitched squeal is often an intentional wear indicator built into the pad, designed to alert you before pads wear down completely.",
      "A grinding noise means the pads have worn through, and metal is now contacting metal — this requires immediate attention.",
      "Vibration in the brake pedal, longer stopping distances, or your vehicle pulling to one side are all reasons to schedule a brake inspection.",
    ],
  },
  {
    slug: "importance-of-regular-oil-changes",
    title: "Why Regular Oil Changes Matter More Than You Think",
    category: "Maintenance",
    excerpt:
      "Oil changes are the simplest way to protect your engine. Here's what happens when you skip them — and how often you really need one.",
    image: images.modernWorkshop,
    date: "2026-07-15",
    author: "Princeton Auto Repair Team",
    featured: false,
    content: [
      "Engine oil lubricates moving parts, reduces friction, and helps regulate engine temperature. Over time, oil breaks down and loses its effectiveness.",
      "Skipping oil changes allows contaminants to build up, which accelerates engine wear and can lead to costly repairs.",
      "Most vehicles need an oil change every 5,000–7,500 miles, though synthetic oil can sometimes extend that interval.",
      "A routine oil change also includes a multi-point inspection, which often catches small issues before they become expensive ones.",
    ],
  },
];

export const getPostBySlug = (slug) =>
  blogPosts.find((post) => post.slug === slug);

export const getRelatedPosts = (post, limit = 3) =>
  blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, limit);
