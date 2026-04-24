export const COURSES_DATA = [
  {
    id: "1",
    slug: "graphic-designing",
    category: "Design",
    title: "Graphic Designing",
    description: "Master Adobe Photoshop, Illustrator & InDesign. Build logos, posters, brand identities and print-ready designs from scratch.",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&h=500&fit=crop",
    level: "Beginner",
    duration: "3 Months",
    students: "2.4k",
    featured: true,
  },
  {
    id: "2",
    slug: "web-development",
    category: "Development",
    title: "Web Development",
    description: "HTML, CSS, JavaScript, React and Node.js. Build fully functional full-stack websites and deploy them live.",
    image: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=800&h=500&fit=crop",
    level: "Intermediate",
    duration: "6 Months",
    students: "3.1k",
    featured: false,
  },
  {
    id: "3",
    slug: "3d-modeling",
    category: "3D Modeling",
    title: "3D Modeling & Animation",
    description: "Learn Blender from zero to professional. Create 3D models, rigged characters, product renders and cinematic animations.",
    image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=800&h=500&fit=crop",
    level: "Intermediate",
    duration: "4 Months",
    students: "980",
    featured: false,
  },
  {
    id: "4",
    slug: "ui-ux-design",
    category: "Design",
    title: "UI/UX Design",
    description: "Design beautiful, user-centred interfaces using Figma. Learn wireframing, prototyping, design systems and user research.",
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&h=500&fit=crop",
    level: "Beginner",
    duration: "3 Months",
    students: "1.8k",
    featured: false,
  },
  {
    id: "5",
    slug: "digital-marketing",
    category: "Marketing",
    title: "Digital Marketing",
    description: "SEO, social media strategy, Google Ads, email campaigns and analytics. Grow any business online from Bannu to global.",
    image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&h=500&fit=crop",
    level: "Beginner",
    duration: "2 Months",
    students: "1.4k",
    featured: false,
  },
  {
    id: "6",
    slug: "video-editing",
    category: "Video Editing",
    title: "Video Editing",
    description: "Adobe Premiere Pro & After Effects. Edit reels, YouTube content, cinematic films and motion graphics professionally.",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=500&fit=crop",
    level: "Beginner",
    duration: "2 Months",
    students: "1.1k",
    featured: false,
  },
  {
    id: "7",
    slug: "computer-it",
    category: "CIT",
    title: "Computer IT Fundamentals",
    description: "Hardware, networking, MS Office, operating systems and basic programming. Your foundation for every tech career.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=500&fit=crop",
    level: "Beginner",
    duration: "2 Months",
    students: "2.0k",
    featured: false,
  },
  {
    id: "8",
    slug: "cpp-programming",
    category: "Development",
    title: "C++ Programming",
    description: "Core programming concepts, OOP, data structures and algorithms using C++. The most solid foundation for any developer.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop",
    level: "Intermediate",
    duration: "3 Months",
    students: "860",
    featured: false,
  },
  {
    id: "9",
    slug: "cybersecurity",
    category: "CIT",
    title: "Cybersecurity Basics",
    description: "Network security, ethical hacking fundamentals, threat detection and system hardening. Protect digital infrastructure.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=500&fit=crop",
    level: "Advanced",
    duration: "4 Months",
    students: "720",
    featured: false,
  },
];


// Data fucntions 

// "What You'll Learn" — 4 outcome items shown in the right column.
export function getCourseOutcomes() {
  return [
    {
      title: "Industry-Ready Skills",
      body: "Every lesson is built around real tools and real workflows used by professionals in the field today.",
    },
    {
      title: "Project-Based Learning",
      body: "You won't just watch — you'll build. Every module ends with a hands-on project added to your portfolio.",
    },
    {
      title: "Mentor Support",
      body: "Get direct guidance from experienced instructors who review your work and answer questions.",
    },
    {
      title: "Certificate of Completion",
      body: "Receive a verified certificate recognized by local and international employers upon finishing the course.",
    },
  ];
}

// Course curriculum — 5 modules. Shared across all courses.
// Replace with per-slug curriculum data when backend is ready.
export function getCourseCurriculum() {
  return [
    {
      id: 1,
      number: "(01)",
      title: "Getting Started & Foundations",
      topics: [
        "Course overview and setup",
        "Understanding the core tools",
        "Industry standards and best practices",
        "Your first hands-on exercise",
      ],
    },
    {
      id: 2,
      number: "(02)",
      title: "Core Concepts & Techniques",
      topics: [
        "Deep dive into fundamental concepts",
        "Step-by-step technique walkthroughs",
        "Common mistakes and how to avoid them",
        "Mini project: applying what you've learned",
      ],
    },
    {
      id: 3,
      number: "(03)",
      title: "Intermediate Skills & Workflows",
      topics: [
        "Professional workflow setup",
        "Advanced techniques in practice",
        "Speed and efficiency tips",
        "Real-world case study breakdown",
      ],
    },
    {
      id: 4,
      number: "(04)",
      title: "Advanced Applications",
      topics: [
        "Complex real-world scenarios",
        "Problem-solving strategies",
        "Polish and quality refinement",
        "Portfolio project: full brief",
      ],
    },
    {
      id: 5,
      number: "(05)",
      title: "Career, Freelancing & Next Steps",
      topics: [
        "Building your portfolio",
        "Freelancing and client acquisition",
        "Job market guidance",
        "Course graduation & certification",
      ],
    },
  ];
}

// Body content — about + enroll paragraphs.
export function getCourseBodyContent() {
  return {
    aboutHeading: "About This Course",

    aboutParagraph1:
      "This course is built around one goal: getting you job-ready as fast as possible without cutting corners on quality. Every lesson is hands-on, every project is real, and every concept is taught the way professionals actually use it in the field.",

    aboutParagraph2:
      "Whether you're a complete beginner or looking to level up existing skills, this course gives you the practical foundation, portfolio pieces, and confidence to start working professionally.",

    enrollHeading: "Why Enroll in This Course?",

    enrollParagraph1:
      "Most courses teach theory. This one teaches practice. You'll spend the majority of your time building real projects, solving real problems, and developing the kind of intuition that only comes from doing the work.",

    enrollParagraph2:
      "Our instructors are active professionals — not just teachers. They bring current industry knowledge into every lesson, ensuring what you learn is relevant and in-demand right now.",

    enrollParagraph3:
      "Enroll today. Your career starts here.",
  };
}