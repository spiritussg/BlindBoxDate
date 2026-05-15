export const users = [
    {
        id: 1,
        name: "CollectorA",
        collection: [
            { series: "Sweet Bean Galaxy", name: "Astronaut", owned: 2, duplicate: 1, img: "https://source.unsplash.com/150x150/?astronaut" },
            { series: "Sweet Bean Galaxy", name: "Alien", owned: 1, duplicate: 0, img: "https://source.unsplash.com/150x150/?alien" },
            { series: "Animal Crossing", name: "Tom Nook", owned: 3, duplicate: 2, img: "https://source.unsplash.com/150x150/?raccoon" },
        ],
        wishlist: [
            { series: "Sweet Bean Galaxy", name: "Rocket" },
            { series: "Pucky", name: "Picky Mouse" },
        ]
    },
    {
        id: 2,
        name: "CollectorB",
        collection: [
            { series: "Sweet Bean Galaxy", name: "Rocket", owned: 1, duplicate: 0, img: "https://source.unsplash.com/150x150/?rocket" },
            { series: "Pucky", name: "Picky Mouse", owned: 2, duplicate: 1, img: "https://source.unsplash.com/150x150/?mouse" },
            { series: "Animal Crossing", name: "Isabelle", owned: 1, duplicate: 0, img: "https://source.unsplash.com/150x150/?dog" },
        ],
        wishlist: [
            { series: "Sweet Bean Galaxy", name: "Alien" },
            { series: "Animal Crossing", name: "Tom Nook" },
        ]
    },
    {
        id: 3,
        name: "CollectorC",
        collection: [
            { series: "Pucky", name: "Picky Mouse", owned: 1, duplicate: 0, img: "https://source.unsplash.com/150x150/?mouse" },
            { series: "Animal Crossing", name: "Isabelle", owned: 2, duplicate: 1, img: "https://source.unsplash.com/150x150/?dog" },
        ],
        wishlist: [
            { series: "Sweet Bean Galaxy", name: "Astronaut" },
        ]
    },
    {
        id: 4,
        name: "CollectorD",
        collection: [
            { series: "Pucky", name: "Picky Mouse", owned: 1, duplicate: 0, img: "https://source.unsplash.com/150x150/?mouse" },
            { series: "Animal Crossing", name: "Isabelle", owned: 2, duplicate: 1, img: "https://source.unsplash.com/150x150/?dog" },
        ],
        wishlist: [
            { series: "Sweet Bean Galaxy", name: "Astronaut" },
        ]
    }
];

export const series = {
    "Sweet Bean Galaxy": [
        { name: "Astronaut", rarity: "Common", img: "https://source.unsplash.com/150x150/?astronaut" },
        { name: "Alien", rarity: "Common", img: "https://source.unsplash.com/150x150/?alien" },
        { name: "Rocket", rarity: "Rare", img: "https://source.unsplash.com/150x150/?rocket" },
        { name: "UFO", rarity: "Rare", img: "https://source.unsplash.com/150x150/?ufo" },
        { name: "Starlight", rarity: "Secret", img: "https://source.unsplash.com/150x150/?star" },
        { name: "Moon Rover", rarity: "Common", img: "https://source.unsplash.com/150x150/?rover" },
        { name: "Black Hole", rarity: "Rare", img: "https://source.unsplash.com/150x150/?blackhole" },
        { name: "Comet", rarity: "Common", img: "https://source.unsplash.com/150x150/?comet" },
    ],
    "Animal Crossing": [
        { name: "Tom Nook", rarity: "Common", img: "https://source.unsplash.com/150x150/?raccoon" },
        { name: "Isabelle", rarity: "Common", img: "https://source.unsplash.com/150x150/?dog" },
        { name: "K.K. Slider", rarity: "Rare", img: "https://source.unsplash.com/150x150/?dog,guitar" },
        { name: "Redd", rarity: "Rare", img: "https://source.unsplash.com/150x150/?fox" },
        { name: "Gulliver", rarity: "Secret", img: "https://source.unsplash.com/150x150/?seagull,sailor" },
        { name: "Celeste", rarity: "Common", img: "https://source.unsplash.com/150x150/?owl,stars" },
        { name: "Blathers", rarity: "Rare", img: "https://source.unsplash.com/150x150/?owl,museum" },
        { name: "Flick", rarity: "Common", img: "https://source.unsplash.com/150x150/?chameleon" },
    ],
    "Pucky": [
        { name: "Picky Mouse", rarity: "Common", img: "https://source.unsplash.com/150x150/?mouse" },
        { name: "Picky Baby", rarity: "Common", img: "https://source.unsplash.com/150x150/?baby" },
        { name: "Picky Clown", rarity: "Rare", img: "https://source.unsplash.com/150x150/?clown" },
        { name: "Picky Ghost", rarity: "Rare", img: "https://source.unsplash.com/150x150/?ghost" },
        { name: "Picky Devil", rarity: "Secret", img: "https://source.unsplash.com/150x150/?devil" },
        { name: "Picky Angel", rarity: "Common", img: "https://source.unsplash.com/150x150/?angel" },
        { name: "Picky Mummy", rarity: "Rare", img: "https://source.unsplash.com/150x150/?mummy" },
        { name: "Picky Vampire", rarity: "Common", img: "https://source.unsplash.com/150x150/?vampire" },
    ]
};

export const pricingPlans = [
    {
      name: "Starter Boost",
      price: "$49/year",
      desc: "For small advertisers testing visibility",
      features: [
        "1 featured listing slot",
        "Basic audience targeting",
        "Weekly performance report",
        "Email support",
      ],
      cta: "Start Starter",
    },
    {
      name: "Growth Package",
      price: "$149/year",
      desc: "For brands scaling reach and conversions",
      features: [
        "5 featured slots",
        "Advanced targeting (interest + behavior)",
        "Daily analytics dashboard",
        "A/B testing for ads",
        "Priority support",
      ],
      cta: "Start Growth",
      highlight: true,
    },
    {
      name: "Elite Reach",
      price: "$399/year",
      desc: "For high-volume advertisers and campaigns",
      features: [
        "Unlimited featured placements",
        "Premium homepage exposure",
        "Real-time analytics",
        "Dedicated account manager",
        "Custom audience segmentation",
      ],
      cta: "Go Elite",
    }
];

export function getMockCustomers() {
    return new Promise((resolve) => resolve(users));
}

export function getMockCollections() {
    return new Promise((resolve) => resolve(series));
}
