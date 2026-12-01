import {
  AppNotification,
  CampusEvent,
  ClubCollabHistoryItem,
  CollegeProfile,
  ComplianceRecord,
  Conversation,
  Mentor,
  MentorshipPairing,
  ModerationReport,
  PendingVerificationUser,
  PlatformMentorVerification,
  PlatformPendingCollege,
  ProjectPost,
  ResourceAccessRequest,
  SharedResource,
  StudentClub,
  UserProfile,
} from '../types';

export const IMAGES = {
  campusHero:
    'https://lh3.googleusercontent.com/aida/ALJJyrBS7C8-ndXGnUT8BWrapJyboWF8At-b1l_E-u7VxSWGRFxBcrokPXXgR0vxQTcDzaq-HGgUg8xnNrYpS8SXoajGMxQCvZY1lRZ1mynO-Bv_bEJUBCoOv3mfm00myJnjfrqhe8gvUG10EWQhnWWxe13uibxFc9blbMQBBEfjPduKDyniaYwm6yztZqeTQW9WdFCzDar79pI1b3qj5LfOPdFU6wMs7CbzyKbjKgxODDY1H4u45GE',
  avatarSudhir:
    'https://lh3.googleusercontent.com/aida/ALJJyrBnZPrNGj094DfIxFHZZo0PyuoRkKX7ByI3Ml9v9qOcbCN0m_YxUQoSkxsk-f0-ryWMw7zHhEAl4WBL5bv2-EMtfQ4k4m7p_EFuzJLLwJzSpmvAQzDhB1I82G38DkNf0nN0qI_D5NVVeidfg8BJyhAVxl9s1I8BBo_Nnxyen4AQoA3vEHxfHiklKXhSC0mgdrR9ViJNo0cm3ULOOlNkTd9tusZEWzQh9CZ-IxpOt7xQYo54Ag',
  avatarMentor1:
    'https://lh3.googleusercontent.com/aida/ALJJyrCDqnbBe7RWm3t_y-An0RHDUUu9Em5YVm3DxEqdosC0QWQxv7T-K13rMz_jte3viDuN7KlCR7S0zMv-fiJfI3_XYqJVwdzBwDa0ngVCzxVmIwnvU22YtMexgH5ZpeZTCyNDxkDVVc7i39_14pXQgQkO9xan_OOvqzqNhKthJL0t648u9HY7dQVogfA-mU7FTBD1OmV2tlGX-Ow-4EUipiae1O-0y4Dtr84XQBdCNeRUis0cp95UtdwOKg',
  avatarMentor2:
    'https://lh3.googleusercontent.com/aida/ALJJyrBiCwLhkrTG1vKF7-Nu7NwVnr4RDVuy9IVryvqtDBKv0NYhl7rDmm7TQA24H3VskCT9Wm_bjaMvoH_994zCbN1J5AgkHIrIvm2WXl24XmF7pKpoIOLD4fn9B2RBMPiG--bJ_FZQ-H8pJZtWY6fqtPtMT98SZpnlyrxOQKKt8VVtAyTpyvaPcn8328YwnAm9bHFDKjHvzHW816mfF5BCvnB88nFsTqPNmJEYl-dqvdA6Jw04UIKcsAaU3w',
  avatarMentor3:
    'https://lh3.googleusercontent.com/aida/ALJJyrCGMWPgGiF5khN5P1xLdIQYFs2Z6MlEFM8fZenJNml886A5amLhUCpX1dBZcQkwIQwm71qm4a0nNunt0RRGsA_PJG8NlIk_at_PHSm611y0OibvyxsOTha8pZLt3Dqlaq-QWOJ4XydrmbrO3MroBOceRUi4PbvSFWzrulsP-ochRpckZNGlD_8b2PhPaIcyn8E56x8hyqg1NUGvrQYUk9mf1sYD4N4VG7QW7xaY6yO2_VFhII68OlQuOA',
  avatarMentor4:
    'https://lh3.googleusercontent.com/aida/ALJJyrCQ5UHbXEt2hiG2sv6QdRO7KvZ_GO_tCKXydXfHLVClAU9OQcH5yygh9hnpSkyZSKe-i2avL1sae5pf9fAfWSAFYmtho84v6I2ScK1EqA-dEr-DkNgUTQjKzvfHx-0YGDGBRDUar6aJr5ASUMpV8HEgUxFc97fDmY81qhwqiqrzMUfWx8Te7aXQaXQY8CvYHTE2HGZPTjggYpILQcq57CmS_KVUjKPCNmZhnckaQ52Wj0fAQJolR0wy',
  labRobotics:
    'https://lh3.googleusercontent.com/aida/ALJJyrAIw3GHDgjUwVh5xeM27WogD7kz5EM-3WiOgAuTdKRaqEgkPF5ZokaX0wVxIObWqs4iHcQmEIt0nh_8L02vnyPtI8bmLInWn06SkqxRHuJCdnIZaXGP8FkE22R3y4-yijpLh4j3bchghZlqwEHP73x2TF5Zgnx9A0i-zNdTRI3CEthvNSKILiVX_vQY-syolZERfuP9pN5ao216vM8cPKC6Z8AtCRyCR27dFmTzEyftWklhWx52',
};

export const INITIAL_USER: UserProfile = {
  name: 'Sudhir Chaurasia',
  email: 'sudhir.chaurasia@nitkkr.ac.in',
  college: 'NIT Kurukshetra',
  department: 'Computer Engineering',
  graduationYear: '3rd Year (Class of 2027)',
  degreeLine: 'B.Tech Computer Engineering (Class of 2027) â€¢ NIT Kurukshetra',
  roles: ['Student', 'Peer Mentor (EMR Club)'],
  skills: ['Go / Systems', 'Embedded Linux', 'ROS2', 'C++'],
  interests: ['Distributed Consensus', 'Autonomous Robotics'],
  achievements: [
    '2nd Place, North Zone Hardware Hackathon 2026',
    'Verified Peer Mentor, EMR Robotics Society',
  ],
  avatarUrl: IMAGES.avatarSudhir,
  projects: [
    {
      id: 'proj-1',
      title: 'Fault-Tolerant Key-Value Store (Raft)',
      partner: 'Advised by IIT Delhi',
      description:
        'Implemented leader election and log replication in Go with deterministic network partition testing.',
    },
    {
      id: 'proj-2',
      title: 'ROS2 Autonomous Rover Navigation',
      partner: 'NIT Kurukshetra & DTU',
      description:
        'Stereo-depth SLAM pipeline running on Jetson Orin Nano for outdoor campus terrain.',
    },
  ],
};

export const INITIAL_MENTORS: Mentor[] = [
  {
    id: 'mentor-1',
    name: 'Dr. Arvind Mehta',
    title: 'Associate Professor, CSE',
    college: 'IIT Delhi',
    track: 'Reputation Track',
    expertise: 'Distributed Systems',
    summary: 'Distributed Systems, Fault-Tolerant Storage, and Undergraduate Thesis Advising.',
    skills: ['Distributed Systems', 'Go / Rust', 'Research Methods'],
    rating: '4.9',
    reviewsCount: 24,
    availability: 'Thu & Fri',
    availabilityHighlight: true,
    avatarUrl: IMAGES.avatarMentor1,
    bio: 'I advise undergraduate and graduate teams across partner institutions on distributed storage, consensus protocols, and reproducible systems benchmarking.',
    education: ['Ph.D. Computer Science, IISc Bangalore', 'B.Tech CSE, IIT Kanpur'],
    experience: '11 years in Systems Research',
    availabilityWindow: 'Available: Thu & Fri (4:00 PM â€“ 6:00 PM)',
    testimonial: {
      quote:
        'â€œDr. Mehta helped our cross-college team structure our Raft replication benchmark, which we later presented at an IEEE workshop.â€',
      author: 'Meera Iyer, NIT Trichy',
    },
  },
  {
    id: 'mentor-2',
    name: 'Ananya Deshmukh',
    title: 'Staff AI Researcher & Alumna',
    college: 'IIIT Hyderabad',
    track: 'Paid Expert Track',
    expertise: 'Computer Vision',
    summary: 'Applied Computer Vision, Edge Model Quantization, and Capstone Architecture Reviews.',
    skills: ['Computer Vision', 'PyTorch', 'Edge AI'],
    rating: '4.8',
    reviewsCount: 19,
    availability: 'Weekends',
    availabilityHighlight: true,
    avatarUrl: IMAGES.avatarMentor2,
    bio: 'Staff computer vision researcher advising student robotics and autonomous perception teams on TensorRT quantization, dataset curation, and real-time inference.',
    education: ['M.S. by Research, IIIT Hyderabad', 'B.Tech ECE, NIT Nagpur'],
    experience: '8 years in Applied AI & Edge Vision',
    availabilityWindow: 'Available: Sat & Sun (11:00 AM â€“ 2:00 PM)',
    testimonial: {
      quote:
        'â€œAnanyaâ€™s quantization checklist cut our Jetson inference latency from 92ms to 24ms ahead of the Rover finals.â€',
      author: 'Rohan Kulkarni, BITS Pilani',
    },
  },
  {
    id: 'mentor-3',
    name: 'Prof. Vikramaditya Rao',
    title: 'Professor, Mechanical & Automation',
    college: 'NIT Kurukshetra',
    track: 'Sponsored Track',
    expertise: 'Robotics',
    summary: 'Robotic Kinematics, ROS2 Navigation Stacks, and Inter-College Mechatronics Grants.',
    skills: ['Robotics & Control', 'ROS2', 'MATLAB'],
    rating: '5.0',
    reviewsCount: 31,
    availability: 'Mon & Wed',
    availabilityHighlight: true,
    avatarUrl: IMAGES.avatarMentor3,
    bio: 'Principal investigator for the 6-Axis Robotics & Kinematics Testbed, sponsoring inter-college student mechatronics cohorts across North India.',
    education: ['Ph.D. Robotics & Control, IIT Bombay', 'M.Tech Mechatronics, NIT Warangal'],
    experience: '15 years in Industrial & Mobile Robotics',
    availabilityWindow: 'Available: Mon & Wed (3:30 PM â€“ 5:30 PM)',
    testimonial: {
      quote:
        'â€œProf. Rao opened remote ROS2 testbed hours for our DTU rover team and guided our inverse kinematics validation.â€',
      author: 'Kabir Sehgal, DTU',
    },
  },
  {
    id: 'mentor-4',
    name: 'Siddharth Nair',
    title: 'Principal Firmware Engineer & Alumnus',
    college: 'BITS Pilani',
    track: 'Reputation Track',
    expertise: 'Embedded Systems',
    summary: 'Embedded Linux, Zephyr RTOS, PCB Bring-up, and Hardware-Software Co-Design.',
    skills: ['Embedded Systems', 'C / RTOS', 'FPGA'],
    rating: '4.9',
    reviewsCount: 14,
    availability: 'Next week',
    availabilityHighlight: false,
    avatarUrl: IMAGES.avatarMentor4,
    bio: 'BITS Pilani alumnus working on low-power industrial telemetry and FPGA accelerators, mentoring undergraduate hardware teams across partner campuses.',
    education: ['B.E. Electronics & Instrumentation, BITS Pilani'],
    experience: '9 years in Embedded Firmware & SoC Bring-up',
    availabilityWindow: 'Available: Tue & Thu (7:00 PM â€“ 8:30 PM)',
    testimonial: {
      quote:
        'â€œSiddharth debugged our SPI DMA ring buffer over a 30-minute review and saved our sensor mesh prototype.â€',
      author: 'Sudhir Chaurasia, NIT Kurukshetra',
    },
  },
];

export const INITIAL_PAIRINGS: MentorshipPairing[] = [
  {
    id: 'pair-1',
    mentorName: 'Prof. Vikramaditya Rao',
    mentorAvatar: IMAGES.avatarMentor3,
    college: 'NIT Kurukshetra',
    track: 'Sponsored Track',
    status: 'In Progress',
    topic: 'Kinematics Thesis Review',
    milestoneText: 'Milestone 3 of 5: ROS2 Kinematics Simulation',
    progressPercent: 60,
    nextCheckIn: 'Thursday, 4:30 PM IST',
  },
  {
    id: 'pair-2',
    mentorName: 'Siddharth Nair',
    mentorAvatar: IMAGES.avatarMentor4,
    college: 'BITS Pilani',
    track: 'Reputation Track',
    status: 'Pending Review',
    topic: 'Embedded Linux Architecture',
    goalText: 'Goal: Embedded Linux kernel driver architecture for inter-college sensor mesh.',
    requestedDate: 'Requested Nov 26 â€¢ Awaiting mentor confirmation',
  },
];

export const INITIAL_RESOURCES: SharedResource[] = [
  {
    id: 'res-1',
    title: '6-Axis Robotics & Kinematics Testbed',
    college: 'NIT Kurukshetra',
    category: 'Laboratories',
    tier: 'Credit-Based',
    availability: 'Available Now',
    description:
      'Remote ROS2 simulation bridge and scheduled physical bay access for inter-college robotics teams.',
    accessMode: 'Remote & On-Site',
    coordinator: 'Dept. of Automation',
    bannerUrl: IMAGES.labRobotics,
    slotsLabel: 'Remote & On-Campus',
  },
  {
    id: 'res-2',
    title: 'ANSYS Fluent & Mechanical Suite',
    college: 'IIT Delhi',
    category: 'Software Licenses',
    tier: 'Credit-Based',
    availability: 'Available Now',
    description:
      'Floating academic research seats for thermal and structural CFD simulations via institutional VPN.',
    accessMode: 'Institutional VPN',
    coordinator: 'Central Computing',
    bannerUrl: IMAGES.labRobotics,
    slotsLabel: '4 seats available',
  },
  {
    id: 'res-3',
    title: 'Xilinx Zynq UltraScale+ FPGA Kit',
    college: 'BITS Pilani',
    category: 'Equipment',
    tier: 'Paid',
    availability: 'By Appointment',
    description:
      'Remote JTAG hardware-in-the-loop board farm for hardware acceleration and VLSI verification.',
    accessMode: 'Remote JTAG Lab',
    coordinator: 'EEE Hardware Lab',
    bannerUrl: IMAGES.labRobotics,
    slotsLabel: 'By Appointment',
  },
  {
    id: 'res-4',
    title: 'Edge Vision & TensorRT Bootcamp',
    college: 'IIIT Hyderabad',
    category: 'Workshops',
    tier: 'Credit-Based',
    availability: 'Available Now',
    description:
      '3-day hands-on deployment workshop for student robotics and autonomous perception teams.',
    accessMode: 'Live Hybrid Cohort',
    coordinator: 'CVIT Research Group',
    bannerUrl: IMAGES.labRobotics,
    slotsLabel: 'Available Now',
  },
  {
    id: 'res-5',
    title: 'Distributed Consensus Seminar Series',
    college: 'IIT Delhi',
    category: 'Guest Lectures',
    tier: 'Credit-Based',
    availability: 'By Appointment',
    description:
      'Live remote faculty colloquium open to partner engineering departments and CS clubs.',
    accessMode: 'Live Remote Seminar',
    coordinator: 'CSE Systems Group',
    bannerUrl: IMAGES.labRobotics,
    slotsLabel: 'By Appointment',
  },
  {
    id: 'res-6',
    title: 'Embedded Linux Lab Manual & Datasets',
    college: 'NIT Kurukshetra',
    category: 'Learning Materials',
    tier: 'Credit-Based',
    availability: 'Available Now',
    description:
      'Structured lab exercises, Yocto build recipes, and sensor calibration datasets.',
    accessMode: 'Repository & Docs',
    coordinator: 'EMR & ECE Dept.',
    bannerUrl: IMAGES.labRobotics,
    slotsLabel: 'Available Now',
  },
];

export const INITIAL_RESOURCE_REQUESTS: ResourceAccessRequest[] = [
  {
    id: 'req-1',
    resourceTitle: '6-Axis Robotics Testbed',
    providerCollege: 'NIT Kurukshetra',
    requesterLabel: 'DTU Robotics Team (2 weeks)',
    duration: '2 Weeks (Project Sprint)',
    teamSize: 4,
    purpose: 'Kinematics validation for Inter-NIT Rover Track.',
    status: 'Pending',
    createdAt: 'Nov 27, 2026',
  },
  {
    id: 'req-2',
    resourceTitle: 'Embedded Linux Lab Datasets',
    providerCollege: 'NIT Kurukshetra',
    requesterLabel: 'BITS Pilani ECE Dept.',
    duration: '1 Month (Research Module)',
    teamSize: 3,
    purpose: 'Sensor fusion benchmark calibration.',
    status: 'Pending',
    createdAt: 'Nov 26, 2026',
  },
];

export const INITIAL_COLLEGES: CollegeProfile[] = [
  {
    id: 'nit-kkr',
    code: 'NIT',
    name: 'NIT Kurukshetra',
    cityState: 'Kurukshetra, Haryana',
    state: 'Haryana',
    type: 'Public Technical',
    established: 'Institute of National Importance (Est. 1963)',
    tagline: 'Kurukshetra, Haryana â€¢ Public Technical',
    shortHighlights: 'Robotics & Automation Lab, Embedded Systems Mentors, Aero-Modelling Club.',
    about:
      'National Institute of Technology Kurukshetra is an engineering and research university actively participating in inter-college mentorship, shared robotics infrastructure, and joint technical symposia across North India.',
    departments: [
      'Computer Engineering',
      'Electronics & Communication',
      'Mechanical & Automation',
      'Electrical Engineering',
    ],
    topFaculty: { name: 'Prof. Vikramaditya Rao', focus: 'Robotics & Control Systems' },
    topStudent: { name: 'Sudhir Chaurasia', focus: 'CSE â€¢ 4 Cross-Campus Projects' },
    topAlumnus: { name: 'Nikhil Bansal (â€™18)', focus: 'Staff Distributed Engineer' },
    sharedResources: [
      '6-Axis Robotics & Kinematics Testbed',
      'Embedded Linux Lab Manual & Datasets',
      'High-Voltage Power Electronics Bay',
    ],
    clubs: [
      'Technobyte Coding Club',
      'Embedded & Robotics Society (EMR)',
      'Entrepreneurship Cell (E-Cell)',
    ],
    stats: {
      partnerColleges: 14,
      activeLabShares: 9,
      verifiedAlumniMentors: 38,
    },
    achievements: [
      'Co-hosted Inter-NIT Autonomous Rover Track with DTU (2026).',
      '420+ cross-college mentorship hours logged in 2025â€“26.',
    ],
    alumniDirectory: [
      { name: 'Nikhil Bansal (â€™18)', role: 'Systems Architecture Mentor' },
      { name: 'Rituja Verma (â€™20)', role: 'ML Infrastructure Lead' },
    ],
    suggestedMetric: '9 active robotics & embedded resources',
  },
  {
    id: 'iit-delhi',
    code: 'IITD',
    name: 'IIT Delhi',
    cityState: 'New Delhi, Delhi',
    state: 'Delhi',
    type: 'Public Technical',
    established: 'Institute of National Importance (Est. 1961)',
    tagline: 'New Delhi, Delhi â€¢ Public Technical',
    shortHighlights: 'Distributed Systems Faculty, ANSYS Simulation Licenses, Entrepreneurship Cell.',
    about:
      'Indian Institute of Technology Delhi partners with regional engineering institutions through floating simulation licenses, distributed systems faculty advising, and open technical colloquiums.',
    departments: [
      'Computer Science & Engineering',
      'Applied Mechanics',
      'Electrical Engineering',
      'Design & Innovation',
    ],
    topFaculty: { name: 'Dr. Arvind Mehta', focus: 'Distributed Systems & Storage' },
    topStudent: { name: 'Meera Krishnan', focus: 'CSE â€¢ Consensus Benchmarking' },
    topAlumnus: { name: 'Vikramjit Sen (â€™16)', focus: 'Principal Cloud Architect' },
    sharedResources: [
      'ANSYS Fluent & Mechanical Suite',
      'Distributed Consensus Seminar Series',
      'High-Performance Computing Guest Queue',
    ],
    clubs: ['DevClub IIT Delhi', 'Entrepreneurship Cell (eDC)', 'Robotics Club'],
    stats: {
      partnerColleges: 22,
      activeLabShares: 12,
      verifiedAlumniMentors: 64,
    },
    achievements: [
      'Allocated 40 floating ANSYS academic seats to partner NITs and IIITs.',
      'Hosted 14 open distributed systems faculty seminars in 2026.',
    ],
    alumniDirectory: [
      { name: 'Vikramjit Sen (â€™16)', role: 'Distributed Cloud Advisor' },
      { name: 'Aditi Chatterjee (â€™19)', role: 'Computational Fluid Dynamics Lead' },
    ],
    suggestedMetric: '12 shared compute & simulation resources',
  },
  {
    id: 'iiit-hyderabad',
    code: 'IIITH',
    name: 'IIIT Hyderabad',
    cityState: 'Hyderabad, Telangana',
    state: 'Telangana',
    type: 'Research University',
    established: 'Autonomous Research University (Est. 1998)',
    tagline: 'Hyderabad, Telangana â€¢ Research University',
    shortHighlights: 'Computer Vision Research Group, Open-Source Coding Club, Alumni AI Mentors.',
    about:
      'International Institute of Information Technology Hyderabad leads cross-campus computer vision bootcamps, open-source software sprints, and applied machine learning mentorship.',
    departments: [
      'Center for Visual Information Technology',
      'Computer Science & Systems',
      'Robotics Research Center',
      'Language Technologies',
    ],
    topFaculty: { name: 'Dr. Kavita Subramanian', focus: 'Edge Vision & Perception' },
    topStudent: { name: 'Pranav Joshi', focus: 'Dual Degree â€¢ TensorRT Kernels' },
    topAlumnus: { name: 'Ananya Deshmukh (â€™18)', focus: 'Staff AI Researcher' },
    sharedResources: [
      'Edge Vision & TensorRT Bootcamp',
      'Annotated Campus Navigation Dataset',
      'Open-Source Systems Mentorship Office Hours',
    ],
    clubs: ['IIITH Coding Club', 'Open Source Developers Group', 'Robotics Society'],
    stats: {
      partnerColleges: 19,
      activeLabShares: 8,
      verifiedAlumniMentors: 52,
    },
    achievements: [
      'Trained 180+ inter-college students in Edge AI deployment bootcamps.',
      'Published open-source perception benchmarks with 6 partner universities.',
    ],
    alumniDirectory: [
      { name: 'Ananya Deshmukh (â€™18)', role: 'Applied Computer Vision Mentor' },
      { name: 'Tarun Reddy (â€™21)', role: 'Autonomous Perception Engineer' },
    ],
    suggestedMetric: '18 active AI & Systems mentors',
  },
  {
    id: 'bits-pilani',
    code: 'BITS',
    name: 'BITS Pilani',
    cityState: 'Pilani, Rajasthan',
    state: 'Rajasthan',
    type: 'Private Deemed',
    established: 'Institute of Eminence (Est. 1964)',
    tagline: 'Pilani, Rajasthan â€¢ Private Deemed',
    shortHighlights: 'FPGA Prototyping Equipment, Product Design Alumni, Interdisciplinary Workshops.',
    about:
      'Birla Institute of Technology & Science, Pilani provides remote FPGA board-farm access, firmware alumni mentorship, and interdisciplinary hardware-software workshops.',
    departments: [
      'Electrical & Electronics Engineering',
      'Computer Science & Information Systems',
      'Mechanical Engineering',
      'Center for Entrepreneurial Leadership',
    ],
    topFaculty: { name: 'Prof. Raghavendra Kulkarni', focus: 'VLSI & Reconfigurable Computing' },
    topStudent: { name: 'Rohan Kulkarni', focus: 'ECE â€¢ LoRaWAN Air-Quality Mesh' },
    topAlumnus: { name: 'Siddharth Nair (â€™17)', focus: 'Principal Firmware Engineer' },
    sharedResources: [
      'Xilinx Zynq UltraScale+ FPGA Kit',
      'Remote Logic Analyzer Bench',
      'VLSI & FPGA Verification Workshop Series',
    ],
    clubs: ['Photography Club', 'Center for Entrepreneurial Leadership', 'IEEE BITS Chapter'],
    stats: {
      partnerColleges: 16,
      activeLabShares: 12,
      verifiedAlumniMentors: 44,
    },
    achievements: [
      'Opened remote JTAG FPGA board farm to 11 partner colleges.',
      'Co-mentored 24 hardware capstone projects in AY 2025â€“26.',
    ],
    alumniDirectory: [
      { name: 'Siddharth Nair (â€™17)', role: 'Embedded Linux & Firmware Mentor' },
      { name: 'Raghavendra Rao (â€™15)', role: 'Cloud & Hardware Infrastructure' },
    ],
    suggestedMetric: '12 shared hardware resources',
  },
  {
    id: 'dtu',
    code: 'DTU',
    name: 'Delhi Technological University',
    cityState: 'New Delhi, Delhi',
    state: 'Delhi',
    type: 'Public Technical',
    established: 'State Technological University (Est. 1941)',
    tagline: 'New Delhi, Delhi â€¢ Public Technical',
    shortHighlights: 'Autonomous Vehicle Testing Bay, Clean Energy Society, Guest Lecture Series.',
    about:
      'Delhi Technological University collaborates actively on autonomous ground vehicles, robotics competitions, and student cultural & engineering exchanges.',
    departments: [
      'Mechanical & Automotive Engineering',
      'Software Engineering',
      'Electronics & Communication',
      'Biotechnology',
    ],
    topFaculty: { name: 'Prof. Sanjay Malhotra', focus: 'Autonomous Mobility & EV Control' },
    topStudent: { name: 'Kabir Sehgal', focus: 'Mechanical â€¢ Rover Track Lead' },
    topAlumnus: { name: 'Neha Verma (â€™19)', focus: 'Autonomous Systems Architect' },
    sharedResources: [
      'Autonomous Vehicle Outdoor Testing Bay',
      'EV Powertrain Telemetry Bench',
      'Guest Lecture Exchange Series',
    ],
    clubs: ['DTU Autonomous Systems Club', 'Cultural Society', 'Clean Energy Society'],
    stats: {
      partnerColleges: 12,
      activeLabShares: 6,
      verifiedAlumniMentors: 29,
    },
    achievements: [
      'Co-hosted North Zone Hardware Hackathon with NIT Kurukshetra.',
      '6 collaborative robotics and mobility student chapters active.',
    ],
    alumniDirectory: [
      { name: 'Neha Verma (â€™19)', role: 'Vehicle Control Systems Mentor' },
      { name: 'Harshvardhan Goel (â€™20)', role: 'Robotics Perception Lead' },
    ],
    suggestedMetric: '6 collaborative robotics clubs',
  },
  {
    id: 'vit-vellore',
    code: 'VIT',
    name: 'VIT Vellore',
    cityState: 'Vellore, Tamil Nadu',
    state: 'Tamil Nadu',
    type: 'Private Deemed',
    established: 'Private Deemed University (Est. 1984)',
    tagline: 'Vellore, Tamil Nadu â€¢ Private Deemed',
    shortHighlights: 'Biotech Wet Lab Access, IEEE Student Chapter, Inter-College Hackathons.',
    about:
      'Vellore Institute of Technology participates in inter-college hackathons, IEEE student chapters, and shared biotech & instrumentation workshops.',
    departments: [
      'School of Computer Science',
      'School of Biosciences & Technology',
      'School of Electronics Engineering',
      'School of Mechanical Engineering',
    ],
    topFaculty: { name: 'Dr. Lakshmi Narayanan', focus: 'Biomedical Instrumentation' },
    topStudent: { name: 'Divya Menon', focus: 'CSE â€¢ Distributed Telemetry' },
    topAlumnus: { name: 'Karthik Subramanian (â€™18)', focus: 'Systems Reliability Lead' },
    sharedResources: [
      'Biotech Wet Lab Instrumentation',
      'IEEE Student Chapter Hackathons',
      'Embedded Sensors Calibration Kit',
    ],
    clubs: ['IEEE Student Chapter', 'ACM VIT Chapter', 'Bio-Engineering Society'],
    stats: {
      partnerColleges: 15,
      activeLabShares: 7,
      verifiedAlumniMentors: 36,
    },
    achievements: [
      'Co-organized 3 national inter-college software & hardware hackathons.',
      'Logged 280+ peer mentorship sessions in 2026.',
    ],
    alumniDirectory: [
      { name: 'Karthik Subramanian (â€™18)', role: 'Reliability Engineering Mentor' },
      { name: 'Shreya Sundar (â€™21)', role: 'Bioinformatics Advisor' },
    ],
    suggestedMetric: '7 shared biotech & IEEE labs',
  },
];

export const INITIAL_CLUBS: StudentClub[] = [
  {
    id: 'club-1',
    name: 'Coding Club',
    college: 'IIIT Hyderabad',
    category: 'Technical',
    membersCount: 180,
    description: 'Open-source systems sprints, competitive programming, and inter-college study jams.',
  },
  {
    id: 'club-2',
    name: 'Robotics Club',
    college: 'NIT Kurukshetra',
    category: 'Technical',
    membersCount: 95,
    description: 'Autonomous rovers, ROS2 workshops, and hardware-in-the-loop competitions.',
  },
  {
    id: 'club-3',
    name: 'Photography Club',
    college: 'BITS Pilani',
    category: 'Media & Arts',
    membersCount: 64,
    description: 'Documentary campus journalism, archival exhibitions, and inter-college photo walks.',
  },
  {
    id: 'club-4',
    name: 'Entrepreneurship Cell',
    college: 'IIT Delhi',
    category: 'Entrepreneurship',
    membersCount: 140,
    description: 'Deep-tech founder roundtables, prototype grants, and alumni pitch clinics.',
  },
  {
    id: 'club-5',
    name: 'Cultural Society',
    college: 'Delhi Technological University',
    category: 'Media & Arts',
    membersCount: 110,
    description:
      'Inter-university debate, theatre exchange, and annual cultural festival co-production.',
  },
];

export const INITIAL_EVENTS: CampusEvent[] = [
  {
    id: 'evt-1',
    title: 'Inter-NIT Autonomous Rover Track',
    host: 'Robotics Club (NIT Kurukshetra)',
    dateShort: 'Dec 06, 2026 â€¢ Hybrid',
    month: 'Dec',
    day: '06',
    mode: 'NIT Kurukshetra & DTU â€¢ Hybrid',
    description:
      'Hosted by Robotics Club (NIT Kurukshetra) â€¢ Seeking 2 partner clubs for judging & hardware logistics.',
    actionLabel: 'Co-Host Event',
  },
  {
    id: 'evt-2',
    title: 'Distributed Systems Study Jam',
    host: 'Coding Club (IIIT Hyderabad)',
    dateShort: 'Dec 14, 2026 â€¢ Online',
    month: 'Dec',
    day: '14',
    mode: 'BITS Pilani & IIIT Hyderabad â€¢ Online',
    description: 'Hosted by Coding Club (IIIT Hyderabad) â€¢ Open to all partner CS departments.',
    actionLabel: 'Join Session',
  },
];

export const INITIAL_CLUB_HISTORY: ClubCollabHistoryItem[] = [
  {
    id: 'hist-1',
    initiative: 'North Zone Hardware Hackathon',
    partnerClub: 'DTU Robotics Society',
    date: 'Oct 18, 2026',
    status: 'Completed',
  },
  {
    id: 'hist-2',
    initiative: 'Open-Source Fall Sprint',
    partnerClub: 'IIIT Hyderabad Coding Club',
    date: 'Sep 04, 2026',
    status: 'Completed',
  },
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    participantName: 'Dr. Arvind Mehta',
    participantMeta: 'IIT Delhi â€¢ Reputation Track',
    avatarUrl: IMAGES.avatarMentor1,
    lastTimestamp: '10:42 AM',
    messages: [
      {
        id: 'm-1',
        sender: 'them',
        text: 'Hi Sudhir, I reviewed your distributed key-value store proposal. The consensus layer looks solid.',
        time: '10:38 AM',
      },
      {
        id: 'm-2',
        sender: 'me',
        text: 'Thank you, Dr. Mehta! I am running the 3-node failover tests today and will upload the latency numbers.',
        time: '10:40 AM',
      },
      {
        id: 'm-3',
        sender: 'them',
        text: 'Please share the Raft log replication benchmark before our Thursday check-in.',
        time: '10:42 AM',
      },
    ],
  },
  {
    id: 'conv-2',
    participantName: 'Prof. Vikramaditya Rao',
    participantMeta: 'NIT Kurukshetra â€¢ Robotics',
    avatarUrl: IMAGES.avatarMentor3,
    lastTimestamp: 'Yesterday',
    messages: [
      {
        id: 'm-4',
        sender: 'them',
        text: 'Lab slot confirmed for Thursday 4:30 PM. Bring the updated URDF kinematics parameters.',
        time: 'Yesterday',
      },
      {
        id: 'm-5',
        sender: 'me',
        text: 'Confirmed, Prof. Rao. We will have the ROS2 trajectory controller running.',
        time: 'Yesterday',
      },
    ],
  },
  {
    id: 'conv-3',
    participantName: 'Ananya Deshmukh',
    participantMeta: 'IIIT Hyderabad â€¢ AI Research',
    avatarUrl: IMAGES.avatarMentor2,
    lastTimestamp: 'Nov 25',
    messages: [
      {
        id: 'm-6',
        sender: 'them',
        text: 'Happy to review your TensorRT quantization notes before your Jetson Orin Nano benchmark.',
        time: 'Nov 25',
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Resource Access Approved',
    body: 'ANSYS Fluent seat at IIT Delhi is active for 14 days.',
    unread: true,
    timestamp: '1h ago',
  },
  {
    id: 'notif-2',
    title: 'New Club Invite',
    body: 'DTU Robotics invited EMR Club to co-host Rover Track.',
    unread: true,
    timestamp: '5h ago',
  },
  {
    id: 'notif-3',
    title: 'Mentorship Session',
    body: 'Reminder: Check-in with Prof. Rao on Thu at 4:30 PM.',
    unread: true,
    timestamp: 'Yesterday',
  },
];

export const INITIAL_PROJECT_POSTS: ProjectPost[] = [
  {
    id: 'post-1',
    author: 'Rohan Kulkarni (BITS Pilani)',
    roleOrStatus: 'Seeking Firmware Collaborator',
    timeAgo: '2h ago',
    description:
      'Building an open-source LoRaWAN campus air-quality mesh. Looking for a 3rd-year ECE or CSE student familiar with Zephyr RTOS.',
  },
  {
    id: 'post-2',
    author: 'DTU Autonomous Systems Club',
    roleOrStatus: 'Published Event Requirement',
    timeAgo: 'Yesterday',
    description:
      'Inviting robotics clubs from NITs and IIITs to co-host the North Zone Autonomous Rover Track in April 2026.',
  },
];

export const INITIAL_COLLEGE_VERIFICATIONS: PendingVerificationUser[] = [
  {
    id: 'ver-1',
    name: 'Aarav Malhotra',
    roleLabel: 'Alumni (â€™19)',
    email: 'aarav.m19@nitkkr.ac.in',
    department: 'ECE Dept.',
    status: 'pending',
  },
  {
    id: 'ver-2',
    name: 'Dr. Neha Bansal',
    roleLabel: 'Faculty',
    email: 'neha.bansal@nitkkr.ac.in',
    department: 'Mechanical Dept.',
    status: 'pending',
  },
];

export const INITIAL_COMPLIANCE_RECORDS: ComplianceRecord[] = [
  {
    id: 'comp-1',
    cycle: 'AY 2025â€“26 (Current)',
    date: '2026-10-18',
    category: 'Resource Sharing',
    activityTitle: '6-Axis Robotics Testbed Access',
    partnerInstitution: 'Delhi Technological University',
    participants: 28,
    hours: 310,
  },
  {
    id: 'comp-2',
    cycle: 'AY 2025â€“26 (Current)',
    date: '2026-09-22',
    category: 'Mentorship',
    activityTitle: 'Distributed Systems Faculty Advising',
    partnerInstitution: 'IIT Delhi',
    participants: 45,
    hours: 520,
  },
  {
    id: 'comp-3',
    cycle: 'AY 2025â€“26 (Current)',
    date: '2026-08-14',
    category: 'Cross-College Event',
    activityTitle: 'North Zone Hardware Hackathon',
    partnerInstitution: 'DTU & BITS Pilani',
    participants: 210,
    hours: 680,
  },
  {
    id: 'comp-4',
    cycle: 'AY 2025â€“26 (Current)',
    date: '2026-03-11',
    category: 'Workshop',
    activityTitle: 'Edge Vision & TensorRT Bootcamp',
    partnerInstitution: 'IIIT Hyderabad',
    participants: 64,
    hours: 330,
  },
  {
    id: 'comp-5',
    cycle: 'AY 2024â€“25',
    date: '2025-02-19',
    category: 'Mentorship',
    activityTitle: 'Embedded Firmware Alumni Cohort',
    partnerInstitution: 'BITS Pilani',
    participants: 38,
    hours: 410,
  },
];

export const INITIAL_PLATFORM_COLLEGES: PlatformPendingCollege[] = [
  {
    id: 'pcol-1',
    name: 'MNIT Jaipur',
    details: 'Domain: mnit.ac.in â€¢ Registrar Letter Attached',
    status: 'pending',
  },
  {
    id: 'pcol-2',
    name: 'COEP Technological University',
    details: 'Domain: coeptech.ac.in â€¢ AISHE Code Verified',
    status: 'pending',
  },
];

export const INITIAL_PLATFORM_MENTORS: PlatformMentorVerification[] = [
  {
    id: 'pment-1',
    name: 'Dr. Kavita Krishnan',
    institution: 'IIT Madras',
    trackAndDomain: 'Track: Reputation Track â€¢ VLSI & Photonics',
    status: 'pending',
  },
  {
    id: 'pment-2',
    name: 'Raghavendra Rao',
    institution: 'BITS Pilani Alumnus',
    trackAndDomain: 'Track: Paid Expert Track â€¢ Cloud Infrastructure',
    status: 'pending',
  },
];

export const INITIAL_MODERATION_REPORTS: ModerationReport[] = [
  {
    id: 'MOD-412',
    target: 'External Commercial Link in Project Post',
    reason: 'Unsolicited promotional spam',
    severity: 'High',
    actionLabel: 'Remove Post',
    status: 'open',
  },
  {
    id: 'MOD-413',
    target: 'Resource Listing #88 (Duplicate Entry)',
    reason: 'Duplicate lab listing across departments',
    severity: 'Low',
    actionLabel: 'Archive',
    status: 'open',
  },
];
