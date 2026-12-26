/*
 * Editable Portfolio Data
 * -----------------------
 * Update your personal details, links, CV path, projects, and certificates here.
 * For certificates: add your JPG, JPEG, PNG, or PDF files inside the `certificate/`
 * folder and list them in `PORTFOLIO_DATA.certificates`.
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "Kierby P. Diabordo",
    initials: "KD",
    course: "Bachelor of Science in Information Technology (BSIT)",
    section: "BSIT - 4B",
    major: "Programming",
    profileImage: "assets/images/profile-transparent.png", // Transparent PNG cutout
    cvFile: "cv.html", // Printable CV (replace with your PDF path anytime, e.g. "assets/Kierby-Diabordo-CV.pdf")
    typingPhrases: [
      "Building digital experiences.",
      "Learning software development.",
      "Exploring modern technologies."
    ],
    contact: {
      email: "kierbydiabordo04@gmail.com",
      github: "https://github.com/kierbydiabordo04-stack",
      linkedin: "https://www.linkedin.com/in/kierby-diabordo-322472371/",
      facebook: "https://www.facebook.com/cloudscade"
    }
  },

  skills: [
    {
      category: "Programming",
      icon: "code",
      subtitle: "Core languages & problem solving",
      items: ["JavaScript", "HTML5", "CSS3", "Prolog", "Java", "Python"]
    },
    {
      category: "Web Development",
      icon: "layout",
      subtitle: "Modern, responsive interfaces",
      items: [
        "Frontend Development",
        "Responsive Web Design",
        "Website Development",
        "UI/UX Fundamentals"
      ]
    },
    {
      category: "Database & Tools",
      icon: "database",
      subtitle: "Development workflow & storage",
      items: ["MySQL", "Git", "GitHub", "Visual Studio Code"]
    },
    {
      category: "IT & Networking",
      icon: "network",
      subtitle: "Infrastructure & lab configuration",
      items: [
        "Computer Networking",
        "Cisco Packet Tracer",
        "Network Configuration",
        "IP Addressing & Subnetting"
      ]
    },
    {
      category: "Cybersecurity",
      icon: "shield",
      subtitle: "Security fundamentals & defense",
      items: [
        "Cybersecurity Fundamentals",
        "Ethical Hacking Fundamentals",
        "Network Security Fundamentals",
        "Windows PowerShell"
      ]
    }
  ],

  projects: [
    {
      id: "01",
      title: "Cisco Packet Tracer Activity (Diabordo, Kierby - Project)",
      description:
        "A Cisco Packet Tracer networking activity covering topology setup, device configuration, and connectivity testing.",
      technologies: ["Cisco Packet Tracer", "Networking", "PKA"],
      image: "assets/projects/pka-preview.jpg",
      liveUrl: "assets/projects/Diabordo_Kierby_project.pka",
      repoUrl: ""
    },
    {
      id: "02",
      title: "AI Video Collection",
      description:
        "A curated Google Drive folder showcasing my AI-generated video projects and creative experiments.",
      technologies: ["AI Video", "Google Drive"],
      image: "",
      liveUrl: "https://drive.google.com/drive/folders/1p6EZorm4aIna1TdR4kCbPJjVIgBBr3jZ?usp=sharing",
      repoUrl: ""
    }
  ],

  education: [
    {
      degree: "Bachelor of Science in Information Technology (BSIT)",
      major: "Major in Programming",
      section: "Section: BSIT - 4B",
      institution: "Southern Leyte State University - Bontoc Campus",
      institutionUrl: "https://sis.southernleytestateu.edu.ph/",
      status: "Fourth-Year IT Student",
      description:
        "Focused on programming, web development, database fundamentals, computer networking, and cybersecurity foundations."
    }
  ],

  /*
   * Certificates linked to your actual files in `certificate/`.
   * Replace each placeholder title, organization, and date with the real details
   * printed on the certificate PDF.
   */
  certificates: [
    {
      title: "Introduction to Networking",
      issuer: "NVIDIA · Coursera",
      date: "Dec 23, 2026",
      description: "An online course authorized by NVIDIA and offered through Coursera.",
      verifyUrl: "https://coursera.org/verify/5MKFGDRDKSGX",
      previewImage: "certificate/Coursera 5MKFGDRDKSGX.jpg",
      file: "certificate/Coursera 5MKFGDRDKSGX.pdf",
      type: "pdf"
    },
    {
      title: "CCNA: Networking Basics, Switching, Addressing, and Routing",
      issuer: "Logical Operations · Coursera",
      date: "Dec 26, 2026",
      description: "An online course authorized by Logical Operations and offered through Coursera.",
      verifyUrl: "https://coursera.org/verify/H2SW16ST7IX3",
      previewImage: "certificate/Coursera H2SW16ST7IX3.jpg",
      file: "certificate/Coursera H2SW16ST7IX3.pdf",
      type: "pdf"
    },
    {
      title: "Data Communication Networks",
      issuer: "STARWEAVER · Coursera",
      date: "Dec 26, 2026",
      description: "An online course authorized by STARWEAVER and offered through Coursera.",
      verifyUrl: "https://coursera.org/verify/JLNJG7VG0B36",
      previewImage: "certificate/Coursera JLNJG7VG0B36.jpg",
      file: "certificate/Coursera JLNJG7VG0B36.pdf",
      type: "pdf"
    }
  ]
};
