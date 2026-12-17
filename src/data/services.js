import { serviceImages } from "./images";
import { images } from "./images";

export const services = [
  {
    slug: "engine-repair",
    title: "Engine Repair",
    icon: "Cog",
    cardCaption: "Keep your engine running smoothly.",
    image: serviceImages.engineRepair,
    shortDescription:
      "Complete engine diagnostics and repair to keep your vehicle running smoothly and efficiently.",
    tagline: { line1: "Power You Can", line2: "Count On" },
    benefitsIntro: "Professional engine care for a smoother, more reliable drive.",
    intro:
      "Your engine is the heart of your vehicle, and keeping it in top condition is essential for safety, performance, and reliability. Our ASE-trained technicians use advanced diagnostic equipment to pinpoint engine issues quickly and perform lasting repairs, from minor tune-ups to complete overhauls.",
    commonProblems: [
      "Engine overheating or running hot",
      "Noticeable loss of power or acceleration",
      "Unusual knocking, ticking, or grinding noises",
      "Rough idling or stalling",
      "Excessive oil consumption or visible leaks",
      "Check engine light staying on",
    ],
    whatsIncluded: [
      "Full engine inspection and computer diagnostics",
      "Fault code analysis and root-cause diagnosis",
      "Professional repair using quality parts",
      "Gasket, seal, and timing component replacement as needed",
      "Post-repair road test and verification",
    ],
    benefits: [
      { icon: "Gauge", text: "Restored power and fuel efficiency" },
      { icon: "ShieldCheck", text: "Reduced risk of breakdowns" },
      { icon: "Hourglass", text: "Extended engine lifespan" },
      { icon: "DollarSign", text: "Lower long-term repair costs" },
    ],
    faqs: [
      {
        q: "How do I know if my engine needs repair?",
        a: "Warning signs include strange noises, loss of power, overheating, excessive exhaust smoke, or a check engine light. If you notice any of these, schedule a diagnostic as soon as possible.",
      },
      {
        q: "How long does an engine repair take?",
        a: "Minor repairs can often be completed same-day, while larger jobs like a full rebuild may take several days. We'll give you an accurate timeline after diagnostics.",
      },
      {
        q: "Do you use OEM or aftermarket parts?",
        a: "We offer both OEM and high-quality aftermarket parts depending on your vehicle, budget, and preference, and we'll walk you through the options.",
      },
    ],
    related: ["car-diagnostics", "check-engine-light", "oil-lube-filter"],
  },
  {
    slug: "car-diagnostics",
    title: "Car Diagnostics",
    icon: "Gauge",
    cardCaption: "Find and fix problems quickly.",
    image: serviceImages.carDiagnostics,
    shortDescription:
      "Advanced computer diagnostics to accurately identify issues across every vehicle system.",
    tagline: { line1: "Find The Problem,", line2: "Fast and Accurate" },
    benefitsIntro: "Accurate diagnostics that save you time and unnecessary repairs.",
    intro:
      "Modern vehicles rely on dozens of interconnected computer systems. Our diagnostic technology scans your vehicle's onboard systems to accurately identify the source of a problem, saving you time and avoiding unnecessary repairs.",
    commonProblems: [
      "Dashboard warning lights",
      "Unexplained performance issues",
      "Electrical or sensor malfunctions",
      "Poor fuel economy",
      "Transmission or drivability concerns",
    ],
    whatsIncluded: [
      "Full computer scan of engine and vehicle systems",
      "Detailed fault code interpretation",
      "Visual and physical inspection to confirm findings",
      "Clear explanation of results and recommended repairs",
      "Written diagnostic report",
    ],
    benefits: [
      { icon: "Zap", text: "Accurate, fast problem identification" },
      { icon: "PiggyBank", text: "Avoid paying for guesswork repairs" },
      { icon: "ShieldCheck", text: "Catch small issues before they become expensive" },
      { icon: "Smile", text: "Peace of mind before long trips" },
    ],
    faqs: [
      {
        q: "Will diagnostics tell me exactly what's wrong?",
        a: "Diagnostics identify the systems and components reporting issues. Our technicians then verify the findings with hands-on inspection before recommending repairs.",
      },
      {
        q: "How long does a diagnostic scan take?",
        a: "Most diagnostic scans take 30–60 minutes depending on the complexity of the issue.",
      },
    ],
    related: ["engine-repair", "check-engine-light", "brake-service"],
  },
  {
    slug: "tire-shop",
    title: "Tire Shop",
    icon: "Disc3",
    cardCaption: "Drive with confidence.",
    image: serviceImages.tireShop,
    shortDescription:
      "Tire sales, mounting, balancing, rotation, and repair for safer, longer-lasting tires.",
    tagline: { line1: "Keep Moving", line2: "With Confidence" },
    benefitsIntro: "Professional tire care for a safer, smoother, and more comfortable ride.",
    intro:
      "From new tire sales to rotations and repairs, our tire shop keeps you safely on the road. We carry a wide range of tire brands and sizes, and our technicians ensure every tire is properly mounted, balanced, and aligned.",
    commonProblems: [
      "Uneven or premature tire wear",
      "Vibration while driving",
      "Low tread depth",
      "Slow leaks or punctures",
      "Pulling to one side",
    ],
    whatsIncluded: [
      "Tire inspection and tread depth check",
      "Mounting and precision balancing",
      "Tire rotation and pressure checks",
      "Flat repair and puncture patching",
      "Alignment recommendations",
    ],
    benefits: [
      { icon: "ShieldCheck", text: "Improved handling and safety" },
      { icon: "Disc3", text: "Longer tire life" },
      { icon: "Fuel", text: "Better fuel efficiency" },
      { icon: "Car", text: "Smoother, quieter ride" },
    ],
    faqs: [
      {
        q: "How often should I rotate my tires?",
        a: "We recommend rotating tires every 5,000–7,500 miles to promote even wear and extend tire life.",
      },
      {
        q: "Do you sell new tires?",
        a: "Yes, we offer a range of tire brands and sizes to fit your vehicle and budget. Contact us for current availability.",
      },
    ],
    related: ["brake-service", "car-diagnostics", "belts-hoses"],
  },
  {
    slug: "check-engine-light",
    title: "Check Engine Light Service",
    icon: "AlertTriangle",
    cardCaption: "Get expert diagnosis.",
    image: serviceImages.checkEngineLight,
    shortDescription:
      "Fast, accurate check engine light diagnostics so you know exactly what's going on.",
    tagline: { line1: "Clarity Over", line2: "Guesswork" },
    benefitsIntro: "Fast, honest answers so small issues never become big repairs.",
    intro:
      "A check engine light can mean anything from a loose gas cap to a serious mechanical issue. Our team quickly reads and interprets your vehicle's fault codes to determine the real cause and recommend the right fix.",
    commonProblems: [
      "Illuminated or flashing check engine light",
      "Reduced engine performance",
      "Rough idle or hesitation",
      "Increased fuel consumption",
    ],
    whatsIncluded: [
      "Complete fault code scan",
      "Inspection of related components and sensors",
      "Clear explanation of the cause",
      "Repair recommendations and cost estimate",
      "Light reset after confirmed repair",
    ],
    benefits: [
      { icon: "Eye", text: "Avoid driving with unknown issues" },
      { icon: "PiggyBank", text: "Prevent minor problems from becoming major repairs" },
      { icon: "Smile", text: "Clarity and peace of mind" },
      { icon: "Zap", text: "Fast, accurate answers" },
    ],
    faqs: [
      {
        q: "Is it safe to keep driving with the check engine light on?",
        a: "A steady light usually allows for short-term driving, but a flashing light signals a serious issue and you should stop driving and have it inspected immediately.",
      },
      {
        q: "Will clearing the code fix the problem?",
        a: "No, clearing the code only turns off the light temporarily. The underlying issue needs to be diagnosed and repaired to prevent it from returning.",
      },
    ],
    related: ["engine-repair", "car-diagnostics", "air-filter-replacement"],
  },
  {
    slug: "air-filter-replacement",
    title: "Air Filter Replacement",
    icon: "Wind",
    cardCaption: "Improve air quality.",
    image: serviceImages.airFilterReplacement,
    shortDescription:
      "Keep your engine breathing clean air with timely air filter inspection and replacement.",
    tagline: { line1: "Breathe Easy,", line2: "Drive Stronger" },
    benefitsIntro: "Clean air in, better performance out.",
    intro:
      "A clean air filter protects your engine from dirt and debris while supporting optimal fuel efficiency and performance. We inspect and replace both engine and cabin air filters as part of routine maintenance.",
    commonProblems: [
      "Reduced acceleration or power",
      "Decreased fuel economy",
      "Unusual engine sounds on startup",
      "Musty odors from cabin vents",
    ],
    whatsIncluded: [
      "Inspection of engine air filter condition",
      "Cabin air filter inspection",
      "Replacement with quality filters",
      "Visual check of the air intake system",
    ],
    benefits: [
      { icon: "Wind", text: "Improved engine performance" },
      { icon: "Fuel", text: "Better fuel economy" },
      { icon: "Leaf", text: "Cleaner cabin air quality" },
      { icon: "ShieldCheck", text: "Protection against premature engine wear" },
    ],
    faqs: [
      {
        q: "How often should air filters be replaced?",
        a: "Most manufacturers recommend replacing the engine air filter every 12,000–15,000 miles, though driving conditions can shorten that interval.",
      },
    ],
    related: ["engine-repair", "oil-lube-filter", "air-conditioning"],
  },
  {
    slug: "brake-service",
    title: "Brake Service and Repair",
    icon: "Disc",
    cardCaption: "Stay safe on the road.",
    image: serviceImages.brakeService,
    shortDescription:
      "Comprehensive brake inspections, pad and rotor replacement, and brake system repair.",
    tagline: { line1: "Stop With", line2: "Total Confidence" },
    benefitsIntro: "Dependable stopping power for total peace of mind.",
    intro:
      "Your brakes are one of the most critical safety systems on your vehicle. We provide thorough brake inspections and repairs, including pads, rotors, calipers, and brake fluid service, to keep you stopping safely every time.",
    commonProblems: [
      "Squealing or grinding noises when braking",
      "Vibration or pulsing in the brake pedal",
      "Longer stopping distances",
      "Soft or spongy brake pedal",
      "Vehicle pulling when braking",
    ],
    whatsIncluded: [
      "Full brake system inspection",
      "Brake pad and rotor measurement and replacement",
      "Brake fluid inspection and flush",
      "Caliper and brake line inspection",
      "Road test to confirm proper operation",
    ],
    benefits: [
      { icon: "ShieldCheck", text: "Improved stopping power and safety" },
      { icon: "Volume2", text: "Quieter, smoother braking" },
      { icon: "Disc", text: "Reduced wear on rotors and calipers" },
      { icon: "Smile", text: "Confidence in every stop" },
    ],
    faqs: [
      {
        q: "How do I know if my brake pads need replacing?",
        a: "Squealing noises, grinding sounds, or a spongy pedal are common signs. We recommend a brake inspection at every oil change.",
      },
      {
        q: "How long do brake pads typically last?",
        a: "Brake pads typically last 30,000–70,000 miles depending on driving habits and conditions.",
      },
    ],
    related: ["tire-shop", "car-diagnostics", "belts-hoses"],
  },
  {
    slug: "battery-maintenance",
    title: "Battery Maintenance and Charging Service",
    icon: "BatteryCharging",
    cardCaption: "Never get stranded.",
    image: serviceImages.batteryMaintenance,
    shortDescription:
      "Battery testing, charging, and replacement to prevent unexpected starting issues.",
    tagline: { line1: "Never Get", line2: "Stranded Again" },
    benefitsIntro: "Reliable starts, every time, in every season.",
    intro:
      "A weak or failing battery is one of the most common causes of breakdowns. We test battery health, charging system output, and terminal condition to make sure your vehicle starts reliably in every season.",
    commonProblems: [
      "Slow or difficult engine starts",
      "Dashboard battery warning light",
      "Corroded or loose battery terminals",
      "Dimming headlights or electrical issues",
      "Battery older than 3–5 years",
    ],
    whatsIncluded: [
      "Battery load and voltage testing",
      "Charging system and alternator check",
      "Terminal cleaning and inspection",
      "Battery replacement with quality options",
      "Charging system verification",
    ],
    benefits: [
      { icon: "BatteryCharging", text: "Reliable starts in all weather" },
      { icon: "ShieldAlert", text: "Avoid unexpected breakdowns" },
      { icon: "Zap", text: "Protect sensitive electronics" },
      { icon: "Hourglass", text: "Extended battery and charging system life" },
    ],
    faqs: [
      {
        q: "How long do car batteries typically last?",
        a: "Most batteries last 3–5 years depending on climate, driving habits, and vehicle electrical load.",
      },
      {
        q: "Can you test my battery without replacing it?",
        a: "Yes, we offer complete battery and charging system testing to determine whether replacement is actually needed.",
      },
    ],
    related: ["car-diagnostics", "air-conditioning", "engine-repair"],
  },
  {
    slug: "air-conditioning",
    title: "Air Conditioning Services",
    icon: "Snowflake",
    cardCaption: "Stay comfortable.",
    image: serviceImages.airConditioning,
    shortDescription:
      "Full A/C system inspection, recharge, and repair to keep you cool year-round.",
    tagline: { line1: "Stay Cool,", line2: "Mile After Mile" },
    benefitsIntro: "Cool, comfortable drives no matter the weather.",
    intro:
      "A properly functioning A/C system does more than keep you comfortable — it helps defog windows and maintain cabin air quality. We diagnose and repair A/C issues, from refrigerant recharges to compressor replacement.",
    commonProblems: [
      "Weak or warm airflow",
      "Unusual odors from vents",
      "Unusual noises when A/C is running",
      "A/C cycling on and off repeatedly",
      "Visible refrigerant leaks",
    ],
    whatsIncluded: [
      "Full A/C system performance check",
      "Refrigerant level inspection and recharge",
      "Leak detection and repair",
      "Compressor and component inspection",
      "Cabin air filter check",
    ],
    benefits: [
      { icon: "Snowflake", text: "Reliable cold air in every season" },
      { icon: "Leaf", text: "Improved cabin air quality" },
      { icon: "Gauge", text: "Reduced strain on the engine and compressor" },
      { icon: "Eye", text: "Clear windows and better visibility" },
    ],
    faqs: [
      {
        q: "Why is my A/C blowing warm air?",
        a: "This is often caused by low refrigerant, a failing compressor, or an electrical issue. A full inspection will pinpoint the cause.",
      },
      {
        q: "How often should A/C systems be serviced?",
        a: "We recommend an annual A/C performance check, ideally before the warmer months.",
      },
    ],
    related: ["air-filter-replacement", "battery-maintenance", "belts-hoses"],
  },
  {
    slug: "belts-hoses",
    title: "Belts and Hoses Inspection",
    icon: "Waves",
    cardCaption: "Prevent breakdowns.",
    image: serviceImages.beltsHoses,
    shortDescription:
      "Preventive inspection of belts and hoses to avoid overheating and breakdowns.",
    tagline: { line1: "Small Parts,", line2: "Big Protection" },
    benefitsIntro: "Preventive care that keeps bigger problems off your road.",
    intro:
      "Belts and hoses keep critical engine systems running in sync, from the cooling system to power steering. Routine inspection catches cracking, fraying, or leaks before they cause a breakdown.",
    commonProblems: [
      "Squealing noises from under the hood",
      "Visible cracking or fraying on belts",
      "Coolant leaks or puddles under the vehicle",
      "Engine overheating",
      "Loss of power steering assistance",
    ],
    whatsIncluded: [
      "Visual inspection of all accessible belts and hoses",
      "Check for cracking, glazing, and wear",
      "Leak and connection point inspection",
      "Replacement of worn components",
      "Tension and fitment verification",
    ],
    benefits: [
      { icon: "ShieldCheck", text: "Prevent sudden breakdowns" },
      { icon: "Thermometer", text: "Avoid overheating and related engine damage" },
      { icon: "RefreshCw", text: "Extend the life of connected systems" },
      { icon: "DollarSign", text: "Lower-cost preventive maintenance" },
    ],
    faqs: [
      {
        q: "How often should belts and hoses be inspected?",
        a: "We recommend inspecting belts and hoses at every oil change and replacing them proactively every 60,000–100,000 miles depending on the manufacturer.",
      },
    ],
    related: ["engine-repair", "air-conditioning", "battery-maintenance"],
  },
  {
    slug: "oil-lube-filter",
    title: "Oil, Lube, and Filter Changing Service",
    icon: "Droplet",
    cardCaption: "Keep your engine healthy.",
    image: serviceImages.oilLubeFilter,
    shortDescription:
      "Routine oil, lubrication, and filter service to protect your engine and extend its life.",
    tagline: { line1: "Protect Your Engine,", line2: "Every Mile" },
    benefitsIntro: "Simple maintenance, the biggest impact on engine life.",
    intro:
      "Regular oil changes are the single most important thing you can do to protect your engine. Our service includes a full oil and filter change, chassis lubrication, and a multi-point inspection to catch issues early.",
    commonProblems: [
      "Oil change due or overdue",
      "Oil change reminder light",
      "Dark, dirty, or low oil level",
      "Engine noise due to poor lubrication",
    ],
    whatsIncluded: [
      "Oil and oil filter replacement",
      "Chassis lubrication where applicable",
      "Multi-point vehicle inspection",
      "Fluid level top-off",
      "Oil life reminder reset",
    ],
    benefits: [
      { icon: "Hourglass", text: "Extended engine life" },
      { icon: "Fuel", text: "Improved fuel efficiency" },
      { icon: "Wrench", text: "Reduced wear on engine components" },
      { icon: "Eye", text: "Early detection of other issues" },
    ],
    faqs: [
      {
        q: "How often should I get an oil change?",
        a: "Most vehicles need an oil change every 5,000–7,500 miles, though this varies by vehicle and oil type. We'll confirm the right interval for your car.",
      },
      {
        q: "What type of oil do you use?",
        a: "We use manufacturer-recommended conventional, synthetic blend, or full synthetic oil based on your vehicle's needs.",
      },
    ],
    related: ["engine-repair", "air-filter-replacement", "car-diagnostics"],
  },
  {
    slug: "diesel-engine-repair",
    title: "Diesel Engine Repair & Smog Inspection",
    icon: "Flame",
    cardCaption: "Diesel know-how, done right.",
    image: images.engineComponents,
    shortDescription:
      "Specialized diesel engine diagnostics, repair, and New Jersey smog inspection services.",
    tagline: { line1: "Diesel Expertise,", line2: "Done Right" },
    benefitsIntro: "Specialized diesel care backed by inspection-ready results.",
    intro:
      "Diesel engines run differently than gas engines, and they deserve technicians who know the difference. From fuel injection issues to emissions testing, our team handles diesel repair and New Jersey smog inspections with the specialized knowledge diesel vehicles require.",
    commonProblems: [
      "Hard starting or rough idling",
      "Excessive black or white smoke from the exhaust",
      "Failed or upcoming smog/emissions inspection",
      "Loss of power under load",
      "Unusual knocking from the engine",
    ],
    whatsIncluded: [
      "Diesel engine diagnostics and inspection",
      "Fuel injection system testing",
      "State smog/emissions inspection",
      "Exhaust and emissions system check",
      "Repair recommendations and cost estimate",
    ],
    benefits: [
      { icon: "ShieldCheck", text: "Pass inspection with confidence" },
      { icon: "Gauge", text: "Restored diesel performance" },
      { icon: "Hourglass", text: "Longer engine lifespan" },
      { icon: "DollarSign", text: "Avoid costly injector damage" },
    ],
    faqs: [
      {
        q: "Do you perform state smog/emissions inspections?",
        a: "Yes, we perform New Jersey smog and emissions inspections along with any repairs needed to help your vehicle pass.",
      },
      {
        q: "Are diesel engines more expensive to repair than gas engines?",
        a: "Diesel repairs can cost more due to specialized parts and fuel systems, but routine maintenance helps avoid the most expensive failures.",
      },
    ],
    related: ["engine-repair", "fuel-system-repair", "car-diagnostics"],
  },
  {
    slug: "fuel-system-repair",
    title: "Fuel System Repair & Replacement",
    icon: "Fuel",
    cardCaption: "Smooth, efficient fuel delivery.",
    image: images.speedometerCar,
    shortDescription:
      "Fuel pump, injector, and fuel line repair to keep your engine running efficiently.",
    tagline: { line1: "Fuel Delivery,", line2: "Done Right" },
    benefitsIntro: "Reliable fuel delivery for smoother starts and better mileage.",
    intro:
      "A healthy fuel system is essential for smooth starts, steady acceleration, and good fuel economy. We diagnose and repair fuel pumps, injectors, filters, and lines to restore proper fuel delivery to your engine.",
    commonProblems: [
      "Engine sputtering or hesitating during acceleration",
      "Difficulty starting or long cranking times",
      "Reduced fuel economy",
      "Fuel odor near the vehicle",
      "Engine stalling at idle or low speed",
    ],
    whatsIncluded: [
      "Fuel pump and pressure testing",
      "Fuel injector cleaning and testing",
      "Fuel filter and line inspection",
      "Leak detection and repair",
      "Post-repair performance verification",
    ],
    benefits: [
      { icon: "Fuel", text: "Improved fuel efficiency" },
      { icon: "Gauge", text: "Smoother acceleration" },
      { icon: "ShieldCheck", text: "Reduced risk of stalling or breakdown" },
      { icon: "DollarSign", text: "Prevent costlier engine damage" },
    ],
    faqs: [
      {
        q: "What are signs of a failing fuel pump?",
        a: "Difficulty starting, sputtering at highway speeds, and a whining noise from the fuel tank are common warning signs.",
      },
      {
        q: "How often should fuel filters be replaced?",
        a: "Most manufacturers recommend every 20,000–30,000 miles, though this varies by vehicle.",
      },
    ],
    related: ["engine-repair", "diesel-engine-repair", "car-diagnostics"],
  },
  {
    slug: "electrical-repair",
    title: "Auto Electrical Repair & Maintenance",
    icon: "Zap",
    cardCaption: "Wiring, sensors, and electronics.",
    image: images.carBattery,
    shortDescription:
      "Diagnosis and repair of wiring, sensors, lighting, and electrical system issues.",
    tagline: { line1: "Electrical Issues,", line2: "Fully Resolved" },
    benefitsIntro: "Accurate electrical diagnostics so problems get fixed right the first time.",
    intro:
      "Modern vehicles depend on dozens of electrical circuits and sensors working together. From dead shorts to flickering lights and failing sensors, our technicians trace electrical issues to their source and repair them correctly.",
    commonProblems: [
      "Dashboard warning lights that won't clear",
      "Flickering or non-working headlights and taillights",
      "Dead or draining battery",
      "Power windows, locks, or accessories not working",
      "Intermittent electrical faults",
    ],
    whatsIncluded: [
      "Full electrical system diagnostics",
      "Wiring and connector inspection",
      "Sensor testing and replacement",
      "Lighting and accessory circuit repair",
      "Battery and charging system check",
    ],
    benefits: [
      { icon: "Zap", text: "Reliable electrical performance" },
      { icon: "Eye", text: "Accurate fault-finding, no guesswork" },
      { icon: "ShieldCheck", text: "Safer driving with working lights and signals" },
      { icon: "Smile", text: "Peace of mind on every drive" },
    ],
    faqs: [
      {
        q: "Why is my dashboard warning light staying on?",
        a: "It usually points to a sensor or circuit fault. A full diagnostic scan will identify the exact cause.",
      },
      {
        q: "Can you fix intermittent electrical issues?",
        a: "Yes, intermittent faults take more time to trace, but our diagnostic process is built to find issues that come and go.",
      },
    ],
    related: ["battery-maintenance", "car-diagnostics", "check-engine-light"],
  },
  {
    slug: "collision-repair-painting",
    title: "Collision Repair & Painting",
    icon: "PaintBucket",
    cardCaption: "Restore your vehicle's finish.",
    image: images.modernWorkshop,
    shortDescription:
      "Collision repair and professional painting services to restore your vehicle's look and structure.",
    tagline: { line1: "Like It Never", line2: "Happened" },
    benefitsIntro: "Quality bodywork and paint matching that restores your vehicle inside and out.",
    intro:
      "From minor dents and scrapes to full collision repair, our team restores both the structure and finish of your vehicle. We handle bodywork, panel repair, and professional painting with careful color matching.",
    commonProblems: [
      "Collision or accident damage",
      "Dents, dings, and scrapes",
      "Chipped, faded, or mismatched paint",
      "Misaligned panels or doors after an impact",
      "Rust forming at damaged paint spots",
    ],
    whatsIncluded: [
      "Collision damage assessment",
      "Panel repair and alignment",
      "Dent and bodywork repair",
      "Professional color-matched painting",
      "Final quality and finish inspection",
    ],
    benefits: [
      { icon: "ShieldCheck", text: "Restored structural safety" },
      { icon: "Smile", text: "Like-new appearance" },
      { icon: "Eye", text: "Seamless color matching" },
      { icon: "DollarSign", text: "Protect your vehicle's resale value" },
    ],
    faqs: [
      {
        q: "Can you match my vehicle's exact paint color?",
        a: "Yes, we use professional color-matching to blend repairs seamlessly with your vehicle's existing paint.",
      },
      {
        q: "Do you work with insurance claims?",
        a: "We can provide repair estimates and documentation to support your insurance claim process.",
      },
    ],
    related: ["engine-repair", "brake-service", "tire-shop"],
  },
  {
    slug: "local-pickup-delivery",
    title: "Free Local Pickup & Delivery",
    icon: "Car",
    cardCaption: "Convenient service, from pickup to return.",
    image: images.heroWorkshop,
    shortDescription:
      "Free local vehicle pickup and delivery when you arrange service with our team.",
    tagline: { line1: "Service Made", line2: "More Convenient" },
    benefitsIntro: "Local pickup and delivery makes it easier to get your vehicle serviced.",
    intro:
      "The Princeton Auto Center Google Maps listing offers free local pickup and delivery. Contact our team to confirm availability for your location and arrange a pickup time.",
    commonProblems: [
      "You need vehicle service but cannot bring your car to the shop",
    ],
    whatsIncluded: [
      "Coordinate a local pickup time with our team",
      "Vehicle pickup for your scheduled service",
      "Delivery after service is complete",
    ],
    benefits: [
      { icon: "Car", text: "Convenient local vehicle pickup" },
      { icon: "CalendarCheck", text: "Arrange a time with our team" },
      { icon: "CheckCircle2", text: "Vehicle delivered after service" },
      { icon: "DollarSign", text: "Pickup and delivery described as free" },
    ],
    faqs: [
      {
        q: "Is local pickup and delivery available?",
        a: "Our Google Maps listing describes free local pickup and delivery. Contact us to confirm availability for your address and schedule.",
      },
      {
        q: "How do I arrange pickup?",
        a: "Contact Princeton Auto Center to coordinate pickup details and your vehicle's service appointment.",
      },
    ],
    related: ["engine-repair", "car-diagnostics", "oil-lube-filter"],
  },
];

export const getServiceBySlug = (slug) =>
  services.find((service) => service.slug === slug);

export const getRelatedServices = (service) =>
  services.filter((s) => service.related?.includes(s.slug));
