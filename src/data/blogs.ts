import type { BlogPost } from "@/types";

/**
 * STATIC BLOG ARTICLES
 * ---------------------------------------------------------------------------
 * Articles remain in `draft` status until reviewed and approved by the
 * hostel owner.
 */
export const blogsData: BlogPost[] = [
  {
    slug: "how-to-choose-the-right-hostel-in-chennai",
    title: "How to Choose the Right Hostel in Chennai",
    excerpt:
      "A practical framework for comparing commute routes, room-sharing configurations, and flat-type vs room-type living across Chennai neighbourhoods.",
    category: "Chennai Living Guide",
    readingTime: "4 min read",
    publishedDate: "Draft — Pending Review",
    status: "draft",
    image: {
      src: "/images/hostel/hero-lounge.webp",
      alt: "Placeholder hostel lounge illustrating comfortable Chennai hostel living",
      width: 1344,
      height: 756,
      isPlaceholder: true,
    },
    relatedBranchSlug: "vadapalani-1",
    keywords: [
      "hostel in Chennai",
      "shared accommodation in Chennai",
      "choosing a hostel",
    ],
    seoTitle: "How to Choose the Right Hostel in Chennai | Brindhavanam Hostel",
    seoDescription:
      "Practical points to evaluate when choosing a hostel in Chennai, from commute convenience in Vadapalani and Ramapuram to room-sharing vs flat-type formats.",
    sections: [
      {
        heading: "Start with Your Daily Commute",
        paragraphs: [
          "Chennai is spread across distinct educational, commercial, and IT corridors. Choosing a hostel near your daily route—such as Vadapalani or Ramapuram—reduces daily travel fatigue and keeps your schedule predictable.",
        ],
      },
      {
        heading: "Compare Room-Type and Flat-Type Formats",
        paragraphs: [
          "Decide whether you prefer a traditional room-type hostel with varied sharing capacities or a flat-type hostel setup. Both formats offer different balances of privacy, group living, and daily routine.",
        ],
        bullets: [
          "Verify exact room-sharing options available at the specific branch.",
          "Confirm what amenities are included versus optional.",
          "Inspect the room and building in person before committing.",
        ],
      },
      {
        heading: "Clarify Pricing and House Terms Upfront",
        paragraphs: [
          "Always ask management directly about monthly rent, security deposit rules, notice period, and visiting hours so there are no surprises after moving in.",
        ],
      },
    ],
  },
  {
    slug: "things-to-consider-before-moving-into-a-shared-room",
    title: "Things to Consider Before Moving into a Shared Room",
    excerpt:
      "Key questions around personal storage, study routines, and roommate compatibility before selecting a 2-sharing, 4-sharing, 6-sharing, or 8-sharing room.",
    category: "Resident Tips",
    readingTime: "4 min read",
    publishedDate: "Draft — Pending Review",
    status: "draft",
    image: {
      src: "/images/vadapalani-2/twin-room.webp",
      alt: "Placeholder 2-sharing hostel room",
      width: 1152,
      height: 864,
      isPlaceholder: true,
    },
    relatedBranchSlug: "vadapalani-2",
    keywords: [
      "sharing rooms in Vadapalani",
      "shared hostel room tips",
      "Chennai hostel guide",
    ],
    seoTitle:
      "Things to Consider Before Moving into a Shared Room | Brindhavanam Hostel",
    seoDescription:
      "Learn what to check before moving into a shared hostel room in Chennai, including privacy needs, schedules, storage, and amenity confirmation.",
    sections: [
      {
        heading: "Match Occupancy to Your Daily Routine",
        paragraphs: [
          "Whether you attend early classes or work late shifts, room occupancy affects noise levels and lighting schedules. Consider how many roommates fit your comfort level.",
        ],
      },
      {
        heading: "Check Storage and Essential Furnishings",
        paragraphs: [
          "During a hostel visit, check cupboard space, power sockets near beds, ventilation, and study desk access rather than relying only on photos.",
        ],
        bullets: [
          "Confirm individual locker or wardrobe dimensions.",
          "Ask about housekeeping schedules for shared rooms.",
          "Confirm drinking water, Wi-Fi, and power backup availability with management.",
        ],
      },
    ],
  },
  {
    slug: "single-sharing-vs-multiple-sharing-which-is-right-for-you",
    title: "Single Sharing vs Multiple Sharing: Which Is Right for You?",
    excerpt:
      "Comparing single occupancy with 2-sharing, 4-sharing, 6-sharing, and 8-sharing rooms to find the right balance of privacy and shared living.",
    category: "Room Configurations",
    readingTime: "5 min read",
    publishedDate: "Draft — Pending Review",
    status: "draft",
    image: {
      src: "/images/vadapalani-1/single-room.webp",
      alt: "Placeholder single-occupancy hostel room",
      width: 1152,
      height: 864,
      isPlaceholder: true,
    },
    relatedBranchSlug: "vadapalani-1",
    keywords: [
      "single-sharing hostel in Vadapalani",
      "2-sharing hostel in Vadapalani",
      "4-sharing hostel in Vadapalani",
    ],
    seoTitle:
      "Single Sharing vs Multiple Sharing Rooms | Brindhavanam Hostel Chennai",
    seoDescription:
      "Compare single occupancy and multi-sharing hostel rooms (2, 4, 6, and 8 sharing) to decide which setup best fits your stay in Vadapalani, Chennai.",
    sections: [
      {
        heading: "When Single Sharing Makes Sense",
        paragraphs: [
          "Single-occupancy rooms suit residents who take regular work calls, study late, or strongly prefer an independent space.",
        ],
      },
      {
        heading: "Why Residents Choose 2-Sharing or Multi-Sharing",
        paragraphs: [
          "2-sharing rooms offer a middle ground with just one roommate, while 4-sharing, 6-sharing, and 8-sharing rooms provide more economical shared living options.",
        ],
        bullets: [
          "Single occupancy: maximum personal privacy and quiet.",
          "2-sharing: balanced companionship and personal space.",
          "4, 6, and 8-sharing: community-oriented shared rooms.",
        ],
      },
    ],
  },
  {
    slug: "room-type-hostel-vs-flat-type-accommodation",
    title: "Room-Type Hostel vs Flat-Type Accommodation",
    excerpt:
      "Understanding the practical difference between Brindhavanam Hostel's room-type branches in Vadapalani and flat-type living in Ramapuram.",
    category: "Accommodation Formats",
    readingTime: "4 min read",
    publishedDate: "Draft — Pending Review",
    status: "draft",
    image: {
      src: "/images/ramapuram/flat-interior.webp",
      alt: "Placeholder flat-type hostel interior in Ramapuram",
      width: 1200,
      height: 800,
      isPlaceholder: true,
    },
    relatedBranchSlug: "ramapuram",
    keywords: [
      "flat-type hostel in Ramapuram",
      "room-type hostel Vadapalani",
      "Brindhavanam Hostel",
    ],
    seoTitle:
      "Room-Type Hostel vs Flat-Type Accommodation | Brindhavanam Hostel",
    seoDescription:
      "Compare room-type hostels in Vadapalani with flat-type hostel accommodation in Ramapuram to choose the right Chennai stay.",
    sections: [
      {
        heading: "Room-Type Hostel Living (Vadapalani Branches 1 & 2)",
        paragraphs: [
          "Room-type hostels organize residents by individual or shared rooms within a dedicated hostel building. It is straightforward to move into and offers clearly defined occupancy tiers.",
        ],
      },
      {
        heading: "Flat-Type Hostel Living (Ramapuram Branch)",
        paragraphs: [
          "Flat-type accommodation follows a residential apartment layout. Residents who prefer a home-style flat environment often gravitate toward Ramapuram while still benefiting from direct hostel management.",
        ],
      },
    ],
  },
  {
    slug: "questions-to-ask-before-choosing-a-hostel-in-vadapalani",
    title: "Questions to Ask Before Choosing a Hostel in Vadapalani",
    excerpt:
      "A checklist of essential questions to ask management before confirming a room in Vadapalani, Chennai.",
    category: "Vadapalani Guide",
    readingTime: "3 min read",
    publishedDate: "Draft — Pending Review",
    status: "draft",
    image: {
      src: "/images/vadapalani-1/exterior.webp",
      alt: "Placeholder hostel building exterior in Vadapalani",
      width: 1152,
      height: 864,
      isPlaceholder: true,
    },
    relatedBranchSlug: "vadapalani-1",
    keywords: [
      "hostel in Vadapalani",
      "Vadapalani hostel checklist",
      "sharing rooms in Vadapalani",
    ],
    seoTitle:
      "Questions to Ask Before Choosing a Hostel in Vadapalani | Brindhavanam",
    seoDescription:
      "Essential questions to ask before booking a hostel in Vadapalani, Chennai—covering room configurations, branch selection, rent terms, and facilities.",
    sections: [
      {
        heading: "Confirm the Exact Branch and Room Configuration",
        paragraphs: [
          "If a hostel operates multiple buildings—such as Vadapalani Branch 1 and Branch 2—always confirm which building has your preferred sharing option (single, 2, 4, 6, or 8-sharing) open for your move-in date.",
        ],
      },
      {
        heading: "Verify Facilities and Pricing Terms Directly",
        paragraphs: [
          "Ask management for a written or WhatsApp summary of confirmed facilities, monthly rent, advance deposit, and notice period.",
        ],
        bullets: [
          "Which specific branch has current bed availability?",
          "What exact street address and landmark apply to that branch?",
          "Which facilities are confirmed and included in the monthly tariff?",
        ],
      },
    ],
  },
  {
    slug: "a-checklist-for-moving-into-a-hostel-in-ramapuram",
    title: "A Checklist for Moving into a Hostel in Ramapuram",
    excerpt:
      "Prepare smoothly for moving into flat-type hostel accommodation in Ramapuram, Chennai with this practical pre-move checklist.",
    category: "Ramapuram Guide",
    readingTime: "4 min read",
    publishedDate: "Draft — Pending Review",
    status: "draft",
    image: {
      src: "/images/ramapuram/exterior.webp",
      alt: "Placeholder residential exterior in Ramapuram, Chennai",
      width: 1200,
      height: 800,
      isPlaceholder: true,
    },
    relatedBranchSlug: "ramapuram",
    keywords: [
      "hostel in Ramapuram",
      "flat-type hostel in Ramapuram",
      "moving to Chennai checklist",
    ],
    seoTitle:
      "Checklist for Moving into a Hostel in Ramapuram | Brindhavanam Hostel",
    seoDescription:
      "A practical move-in checklist for students and working professionals relocating to a flat-type hostel in Ramapuram, Chennai.",
    sections: [
      {
        heading: "Before You Arrive in Ramapuram",
        paragraphs: [
          "Confirm your expected moving date, exact flat configuration, and required ID documentation with hostel management ahead of your travel.",
        ],
        bullets: [
          "Carry original and photocopy government ID proofs.",
          "Verify exact arrival timings with the branch coordinator.",
          "Confirm bedding, lock, and personal essentials to bring.",
        ],
      },
      {
        heading: "On Move-In Day",
        paragraphs: [
          "Walk through the flat space, confirm utility switchboards, drinking water points, and parking or entry guidelines so your first week settles effortlessly.",
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogsData.find((post) => post.slug === slug);
}

export function getRelatedBlogs(currentSlug: string, limit = 2): BlogPost[] {
  return blogsData.filter((post) => post.slug !== currentSlug).slice(0, limit);
}
