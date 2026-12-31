import type { ArchiveEntry } from "@/app/components/ArchivePage";

type Project = ArchiveEntry & {
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Abhiroop's Codex Marketplace",
    href: "https://github.com/Abhiroop25902/abhiroop-codex-marketplace",
    target: "_blank",
    dateTime: "2026-12",
    displayDate: "Dec 2026",
    description:
      "A marketplace for Codex plugins. Its first plugin, Jev Router, helps choose lower-cost models for eligible subagent tasks.",
  },
  {
    title: "The Briar Stair",
    href: "https://abhiroop25902.github.io/zen-5-copy/",
    target: "_blank",
    dateTime: "2026-12",
    displayDate: "Dec 2026",
    description:
      "A top-down browser action game where you climb a tower as a Paladin or Wizard, with touch, keyboard, and controller support.",
    supportingLinks: [
      {
        label: "Source",
        href: "https://github.com/Abhiroop25902/zen-5-copy",
        target: "_blank",
      },
    ],
  },
  {
    title: "Recall",
    featured: true,
    href: "https://github.com/Abhiroop25902/recall",
    target: "_blank",
    dateTime: "2026-09",
    displayDate: "Sep 2026",
    description:
      "Keeps project decisions and context available to AI agents across sessions, with semantic search to retrieve relevant memories.",
  },
  {
    title: "Mindful Bites",
    featured: true,
    href: "https://food-tracker-25902.web.app/",
    target: "_blank",
    dateTime: "2026-04",
    displayDate: "Apr 2026",
    description:
      "AI-assisted meal tracking from photos, with nutrition estimates and model-based well-being insights.",
    supportingLinks: [
      {
        label: "Source",
        href: "https://github.com/Abhiroop25902/food-tracker-25902",
        target: "_blank",
      },
    ],
  },
  {
    title: "Sentinel",
    featured: true,
    href: "https://sentinel.abhiroop.dev/",
    target: "_blank",
    dateTime: "2026-03",
    displayDate: "Mar 2026",
    description:
      "Monitors login events in real time, using Web Workers to process incoming data off the browser’s UI thread.",
    supportingLinks: [
      {
        label: "Frontend",
        href: "https://github.com/Abhiroop25902/sentinel-frontend",
        target: "_blank",
      },
      {
        label: "Backend",
        href: "https://github.com/Abhiroop25902/sentinel-backend",
        target: "_blank",
      },
      {
        label: "Ingestor",
        href: "https://github.com/Abhiroop25902/sentinel-ingestor",
        target: "_blank",
      },
    ],
  },
  {
    title: "PCOD Nourish",
    href: "https://bnb-marathon-478216.web.app/login",
    target: "_blank",
    dateTime: "2025-11",
    displayDate: "Nov 2025",
    description:
      "A PCOD-focused nutrition app combining meal logging, AI meal recommendations, and a background ingredient-sensitivity workflow.",
    supportingLinks: [
      {
        label: "Frontend",
        href: "https://github.com/Abhiroop25902/bnb-marathon-frontend",
        target: "_blank",
      },
      {
        label: "Backend",
        href: "https://github.com/Abhiroop25902/bnb-marathon-backend",
        target: "_blank",
      },
      {
        label: "Scheduler",
        href: "https://github.com/Abhiroop25902/bnb-marathon-scheduled",
        target: "_blank",
      },
    ],
  },
  {
    title: "Linked List in C++",
    href: "https://github.com/Abhiroop25902/LinkedList",
    target: "_blank",
    dateTime: "2024-08",
    displayDate: "Aug 2024",
    description:
      "A templated linked-list implementation for practising C++ tooling.",
  },
  {
    title: "Random Color Changer",
    href: "https://abhiroop25902.github.io/random-color-change/",
    target: "_blank",
    dateTime: "2023-09",
    displayDate: "Sep 2023",
    description:
      "An experiment with random hex backgrounds and smooth color transitions, built with TypeScript and jQuery.",
    supportingLinks: [
      {
        label: "Source",
        href: "https://github.com/Abhiroop25902/random-color-change",
        target: "_blank",
      },
    ],
  },
  {
    title: "Computer Science Lab Work · IIEST Shibpur",
    displayDate: "2020-2023",
    description:
      "Undergraduate lab implementations and experiments across core computer science subjects, collected in 11 course repositories.",
    supportingLinksLayout: "columns",
    supportingLinks: [
      {
        label: "Data Structures",
        href: "https://1drv.ms/f/c/5fbc6062963ca2c0/IgDAojyWYmC8IIBf7kkAAAAAAWQf178B9xvGbTda_RUJQQ8?e=xgeRc5",
        target: "_blank",
      },
      {
        label: "Digital Logic",
        href: "https://1drv.ms/f/c/5fbc6062963ca2c0/IgDAojyWYmC8IIBf70kAAAAAAWpHkBUfPcel4VWr8MEQYAc?e=SuS8v5",
        target: "_blank",
      },
      {
        label: "Programming Paradigms",
        href: "https://github.com/Abhiroop25902/CS-2273-PP-Lab",
        target: "_blank",
      },
      {
        label: "Algorithms",
        href: "https://github.com/Abhiroop25902/CS-2271-Algo-Lab",
        target: "_blank",
      },
      {
        label: "Microprocessors",
        href: "https://github.com/Abhiroop25902/CS3171-Microprocessor-Lab",
        target: "_blank",
      },
      {
        label: "Computer Graphics",
        href: "https://github.com/Abhiroop25902/CS-3181-Graphics",
        target: "_blank",
      },
      {
        label: "Operating Systems",
        href: "https://github.com/Abhiroop25902/CS3271-Operating-Systems-Lab",
        target: "_blank",
      },
      {
        label: "Databases",
        href: "https://github.com/Abhiroop25902/CS-3172-DBMS-Lab",
        target: "_blank",
      },
      {
        label: "Compiler Design",
        href: "https://github.com/Abhiroop25902/CS-4171-Compiler-Design-Lab",
        target: "_blank",
      },
      {
        label: "Machine Learning",
        href: "https://github.com/Abhiroop25902/CS-4172-ML-Lab",
        target: "_blank",
      },
      {
        label: "Artificial Intelligence",
        href: "https://github.com/Abhiroop25902/CS4271-AI-Lab",
        target: "_blank",
      },
    ],
  },
  {
    title: "Pokémon Image Generator",
    href: "https://abhiroop25902.github.io/pokemon-image-generator/",
    target: "_blank",
    dateTime: "2023-01",
    displayDate: "Jan 2023",
    description:
      "A JavaScript page pairing randomly selected Pokémon with their names and official artwork from PokéAPI.",
    supportingLinks: [
      {
        label: "Source",
        href: "https://github.com/Abhiroop25902/pokemon-image-generator",
        target: "_blank",
      },
    ],
  },
  {
    title: "Classical Cipher Classification (Research Project)",
    href: "https://github.com/Abhiroop25902/Major-Project",
    target: "_blank",
    dateTime: "2022-12",
    displayDate: "Dec 2022",
    description:
      "A B.Tech team research project exploring CNNs and transformers for identifying classical cipher types from encrypted text.",
    supportingLinks: [
      {
        label: "Published paper (2023)",
        href: "https://link.springer.com/chapter/10.1007/978-981-99-3734-9_25",
        target: "_blank",
      },
    ],
  },
  {
    title: "Flutter Whiteboard",
    href: "https://abhiroop25902.github.io/whiteboard-flutter-web/",
    target: "_blank",
    dateTime: "2022-05",
    displayDate: "May 2022",
    description:
      "A Flutter whiteboard with freehand drawing, color selection, adjustable stroke width, and canvas clearing.",
    supportingLinks: [
      {
        label: "Source",
        href: "https://github.com/Abhiroop25902/whiteboard-flutter",
        target: "_blank",
      },
    ],
  },
  {
    title: "RSA Implementation",
    href: "https://github.com/Abhiroop25902/RSA-Impl",
    target: "_blank",
    dateTime: "2022-02",
    displayDate: "Feb 2022",
    description:
      "RSA key generation, encryption, and decryption in a Dart command-line tool.",
  },
  {
    title: "C++ Trie",
    href: "https://github.com/Abhiroop25902/cpp-tries-mytry",
    target: "_blank",
    dateTime: "2021-12",
    displayDate: "Dec 2021",
    description:
      "A templated C++ trie for storing and retrieving values by string keys.",
  },
  {
    title: "CoWin Checker",
    href: "https://github.com/Abhiroop25902/CoWin-Checker",
    target: "_blank",
    dateTime: "2021-06",
    displayDate: "Jun 2021",
    description:
      "A Python script that periodically checked vaccination slots at selected CoWIN centers and sent desktop notifications when slots became available.",
  },
  {
    title: "Video-based Social Distancing Monitor",
    href: "https://github.com/Abhiroop25902/Mini-Project",
    target: "_blank",
    dateTime: "2020-11",
    displayDate: "Nov 2020",
    description:
      "A team computer-vision prototype that analyzed recorded video with YOLOv3 and OpenCV to visualize proximity warnings.",
  },
  {
    title: "Video AI Upscaling",
    href: "https://github.com/Abhiroop25902/Video-AI-Upscaling",
    target: "_blank",
    dateTime: "2020-11",
    displayDate: "Nov 2020",
    description:
      "An adaptation of an EDSR-based example for 3x video upscaling in Google Colab."
  },
];
