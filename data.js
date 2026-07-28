const portfolioData = {
  personal: {
    name: "Praprara Owodeha-Ashaka",
    title: "Electronics Engineer",
    heroImage: "assets/profile.jpg",
    heroDescription: "I am an Electrical & Electronics Engineer from Ashesi University with interests in embedded systems, IoT, automation, and intelligent hardware design. I enjoy building practical engineering solutions that combine electronics, programming, and system integration to solve real-world problems.",
    about: [
      "I am a recent Electrical & Electronics Engineering graduate from Ashesi University with a strong passion for embedded systems, IoT and industrial automation. My experience spans instrumentation, STM32-based systems, sensor integration, battery diagnostics, and hardware-software communication, with a focus on building practical engineering solutions that create measurable impact.",
      "I have worked on projects ranging from custom battery impedance measurement systems to PLC-driven process automation integrated with 3D factory simulations, strengthening my ability to bridge electronics, programming, and system-level design. My interests also extend into PCB design, semiconductor systems, and emerging engineering technologies.",
      "Beyond technical development, I have actively contributed to leadership and community initiatives through organizations such as the Ashesi ARM-Y Club and the Berekuso Ashesi Leo Club, where I have held executive and project leadership roles. I also bring an entrepreneurial mindset, having launched and managed business platforms that apply engineering problem-solving to real-world challenges."
    ],
    education: {
      institution: "Ashesi University",
      degree: "Bachelor of Science (BSc) in Electrical & Electronics Engineering",
      graduation: "May 2026"
    }
  },
  contact: {
    email: "ozomepra@gmail.com",
    linkedin: "https://www.linkedin.com/in/praprara-owodeha-ashaka/",
    github: "https://github.com/oapraprara",
    twitter: "https://x.com/SZomep",
    phone: "+23490249762028, +233556065538"
  },
  skills: {
    technical: [
      "Embedded Systems Development", "STM32 Microcontroller Programming", "IoT Systems Design", "MATLAB", "SIMULINK", "Instrumentation & Control", "PCB Design", "Hardware-Software Integration", "Industrial Automation Concepts", "PLC Fundamentals", "Electrical System Design"
    ],
    soft: [
      "Leadership", "Project Management", "Team Collaboration", "Technical Communication", "Problem Solving", "Event Coordination", "Strategic Planning"
    ]
  },
  experience: [
    {
      company: "MACHINE AUTOMATION & MAINTENANCE LIMITED",
      location: "Winneba, Ghana",
      role: "Industrial Automation Intern",
      period: "June 2025 – August 2025",
      achievements: [
        "Built a real-time PLC based load cost metering system, complete with schematic documentation with draw.io",
        "Designed Schematic, 2D and 3D panel layouts for a 30KVAR capacitor bank, for commercial manufacture, with EPLAN electric p8 and pro panel"
      ]
    },
    {
      company: "GAO RFID.",
      location: "Ontario, Canada (Remote)",
      role: "Technical Support Intern",
      period: "October 2023 – January 2024",
      achievements: [
        "Sourced 20 B2B electronic devices weekly from OEMs",
        "Wrote and compiled product overview, features description and technical specifications for each product",
        "Assisted fellow interns with the correct identification of required products"
      ]
    },
    {
      company: "Zitronix Engineering Ltd.",
      location: "Warri, Delta State, Nigeria",
      role: "Engineering Trainee",
      period: "August 2022 – August 2023",
      achievements: [
        "I acted as a journeyman for 3 building wiring and solar installation projects.",
        "Assisted in the manufacture of step-up transformers to be used in solar inverters",
        "Assembled electrical or electronic systems and support structures and installed components, units, subassemblies, wiring, and assembly casings."
      ]
    },
    {
      company: "Globalshala",
      location: "Saint Louis, USA (Remote)",
      role: "Data Visualization Intern",
      period: "May 2022 – June 2022",
      achievements: [
        "Suggested poor-performing Facebook ad campaigns for termination, with visualizations to support claims.",
        "Made a virtual presentation of the gathered insights to the finance team for implementation.",
        "Found a way to Increase by 16 times the number of participants in the SuperHero U program, at no increased cost."
      ]
    }
  ],
  leadership: [
    {
      title: "Membership Chairperson",
      organization: "Berekuso Ashesi Leo Club",
      achievements: [
        "Led member engagement and communication initiatives",
        "Coordinated onboarding and induction activities",
        "Supported planning and execution of club events"
      ]
    },
    {
      title: "Vice President + PRO",
      organization: "Ashesi ARM-Y Club",
      achievements: [
        "Organized engineering club meetings and outreach activities",
        "Led engineering project planning initiatives",
        "Coordinated semester engineering programs and collaborations"
      ]
    },
    {
      title: "PRO",
      organization: "Ashesi International Students Association",
      achievements: [
        "Made Instagram media posts about International Student Achievements",
        "Created awareness about country Independence days",
        "Created Awareness about International Student activities",
        "Organised Safe Campus Campaign for Inclusivity among students"
      ]
    }
  ],
  entrepreneurship: {
      role: "Founder/CEO",
      business: "Prizzys Midweek Pizza",
      description: "Struck a partnership with Cheezy pizza to deliver to Ashesi students every Wednesday. Oversee daily operations, marketing copy, and technical automation (email and whatsapp) for a pizza delivery service.",
      link: "https://www.instagram.com/prizzys_pizza/"
  },
  projects: [
    {
      title: "Vehicle Cruise Control System",
      category: "Control Systems",
      description: "Replicated the mathematical and state space models in an academic paper using MATLAB and SIMULINK to perform sensitivity analysis and observe the effect of parameters such as aerodynamic drag coefficient, vehicle mass, and wind gust speed. Built and implemented a PID control of a simplified model of the system using a DC motor with varying load on the shaft representing varying load grade.",
      link: "#",
      image: "assets/cruise-control.jpg"
    },
    {
      title: "Conveyor Belt Sorting System Design",
      category: "Electrical Machines",
      description: "Created a visual simulation using MATLAB to analyze the behaviour of a conveyor belt system when the parameters are varied such as individual belt speed, maximum motor torque and frictional coefficient of the belt material. Modelled 4 types of DC motors with Simulink blocks and Simscape.",
      link: "#",
      image: "assets/conveyor-belt.jpg"
    },
    {
      title: "Portable Battery Impedance Measurement Device",
      category: "Capstone Project",
      description: "Designed and validated a custom diagnostic device for state-of-health estimation in lithium-ion and lead-acid batteries. Utilized MOSFET electronic load modulation for Electrochemical Impedance Spectroscopy (EIS) and validated accuracy by analyzing Nyquist plots alongside a spectrum analyzer.",
      link: "#",
      image: "assets/battery-device.jpg"
    },
    {
      title: "JAPACs LMS (Lending Management System)",
      category: "Web Application",
      description: "Built a private web application to manage trust-based lending. Engineered the backend workflows for loan lifecycles, interest calculations, user invitations, and custom scoring logic.",
      link: "https://remix-japacs-private-loan-management-439379051321.europe-west2.run.app/",
      image: "assets/japacs.jpg"
    }
  ],
  blog: [
    {
      id: "hello-world",
      title: "Hello World: My First Technical Article",
      date: "May 20, 2026",
      summary: "An introduction to my new technical blog where I will share my insights on embedded systems, IoT, and more.",
      file: "blog/hello-world.md"
    },
    {
      id: "nigerian-electronics-manufacturing-companies",
      title: "100 Companies in Nigeria involved in local Electronics Manufacture",
      date: "July 28, 2026",
      summary: "A comprehensive list of 100 companies leading local electronics manufacturing in Nigeria—ranging from custom power electronics and IoT devices to drones, EVs, and semiconductor packaging.",
      file: "blog/companies_in_nigeria_electronics_manufacture.md"
    }
  ]
};
