export const portfolio2026 = {
  profile: {
    name: "Nishal Kumar Pandit",
    role: "Python · Django · Product Engineering",
    bio: "Full-stack Python developer building APIs, operational software and collaborative tools with Django.",
    location: "Ranchi, India",
    githubBio: "A high skilled full stack python developer",
    avatar: "https://avatars.githubusercontent.com/u/136226157?v=4",
    socials: [
      { label: "GitHub", href: "https://github.com/nishalpandit", mark: "GH" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/nishal-kumar-pandit-09892a2a0/",
        mark: "in",
      },
      { label: "Email", href: "mailto:nihalpandit000@gmail.com", mark: "@" },
    ],
  },
  repositories: [
    {
      name: "Draftly",
      created_at: "2026-11-25T10:14:03Z",
      pushed_at: "2026-11-25T11:17:49Z",
      language: "Python",
      archived: false,
      html_url: "https://github.com/nishalpandit/Draftly",
      homepage: null,
    },
    {
      name: "Alc-dashboard",
      created_at: "2026-11-25T05:15:29Z",
      pushed_at: "2026-12-01T16:06:17Z",
      language: "JavaScript",
      archived: false,
      html_url: "https://github.com/nishalpandit/Alc-dashboard",
      homepage: null,
    },
    {
      name: "Sindhiga_Enterprises",
      created_at: "2026-11-19T05:12:35Z",
      pushed_at: "2026-12-11T13:05:47Z",
      language: "Python",
      archived: false,
      html_url: "https://github.com/nishalpandit/Sindhiga_Enterprises",
      homepage: null,
    },
    {
      name: "Covenant_matrimony",
      created_at: "2026-11-13T06:22:07Z",
      pushed_at: "2026-11-13T06:26:28Z",
      language: "HTML",
      archived: false,
      html_url: "https://github.com/nishalpandit/Covenant_matrimony",
      homepage: null,
    },
    {
      name: "Vishwa_sports",
      created_at: "2026-11-13T04:31:39Z",
      pushed_at: "2026-11-13T06:23:44Z",
      language: "JavaScript",
      archived: false,
      html_url: "https://github.com/nishalpandit/Vishwa_sports",
      homepage: null,
    },
    {
      name: "source-2-destination",
      created_at: "2026-11-12T04:19:28Z",
      pushed_at: "2026-12-11T13:06:21Z",
      language: "Python",
      archived: false,
      html_url: "https://github.com/nishalpandit/source-2-destination",
      homepage: null,
    },
    {
      name: "bazaarpe",
      created_at: "2026-10-26T11:03:07Z",
      pushed_at: "2026-12-09T11:21:03Z",
      language: "HTML",
      archived: false,
      html_url: "https://github.com/nishalpandit/bazaarpe",
      homepage: null,
    },
    {
      name: "sanghi_industries",
      created_at: "2026-10-24T12:57:10Z",
      pushed_at: "2026-11-07T08:39:45Z",
      language: "HTML",
      archived: false,
      html_url: "https://github.com/nishalpandit/sanghi_industries",
      homepage: null,
    },
    {
      name: "Nainjyoti",
      created_at: "2026-10-10T11:26:51Z",
      pushed_at: "2026-12-04T06:26:58Z",
      language: "Python",
      archived: false,
      html_url: "https://github.com/nishalpandit/Nainjyoti",
      homepage: null,
    },
    {
      name: "nishalpandit",
      created_at: "2026-10-01T06:17:45Z",
      pushed_at: "2026-11-18T11:21:40Z",
      language: null,
      archived: false,
      html_url: "https://github.com/nishalpandit/nishalpandit",
      homepage: null,
    },
    {
      name: "sai_decore",
      created_at: "2026-09-11T13:02:57Z",
      pushed_at: "2026-09-11T13:04:00Z",
      language: "JavaScript",
      archived: false,
      html_url: "https://github.com/nishalpandit/sai_decore",
      homepage: null,
    },
    {
      name: "power_solution",
      created_at: "2026-09-11T11:09:21Z",
      pushed_at: "2026-09-26T12:01:16Z",
      language: "Python",
      archived: false,
      html_url: "https://github.com/nishalpandit/power_solution",
      homepage: null,
    },
    {
      name: "Infinity-Ventures",
      created_at: "2026-09-03T05:29:32Z",
      pushed_at: "2026-12-05T12:57:37Z",
      language: "HTML",
      archived: false,
      html_url: "https://github.com/nishalpandit/Infinity-Ventures",
      homepage: null,
    },
    {
      name: "Portfolio",
      created_at: "2026-02-11T07:30:08Z",
      pushed_at: "2026-12-12T06:07:51Z",
      language: "HTML",
      archived: false,
      html_url: "https://github.com/nishalpandit/Portfolio",
      homepage: null,
    },
  ],
  projects: [
    {
      repo: "source-2-destination",
      name: "Source 2 Destination",
      outcome:
        "Enterprise Android Kiosk calling platform with multi-tenant portals, real-time telemetry, and token-secured device auth.",
      problem:
        "Boarding schools need controlled kiosk phones where students can call approved guardians within daily/weekly limits and balance policies.",
      architecture:
        "Multi-role Django portals (Super Admin, Franchise, School Admin) paired with token-authenticated Android Kiosk REST APIs for enrollment, heartbeats, and call authorization.",
      decision:
        "Enforce X-Device-Token authentication, gender-based kiosk assignment, and automatic post-call session expiry on the server.",
      stack: ["Django", "Python", "REST APIs", "Android Kiosk"],
      layers: ["Kiosk API", "Role Portals", "Call Policy Engine"],
    },
    {
      repo: "Draftly",
      name: "Draftly",
      outcome:
        "Write, autosave and share rich-text documents in one workspace.",
      problem:
        "Teams need one place to draft documents and control who can change them.",
      architecture:
        "A Quill editor sends debounced JSON updates to Django. The dashboard brings owned and shared documents together.",
      decision:
        "Sanitize document HTML on the server and check viewer or editor permissions on save.",
      stack: ["Django", "Quill", "JavaScript", "PostgreSQL"],
      live: "https://draftly-ys6e.onrender.com",
      layers: ["Quill editor", "JSON autosave", "Django"],
    },
    {
      repo: "sanghi_industries",
      name: "Smart Flex",
      outcome: "Turn reusable brand kits into campaign-ready posters.",
      problem:
        "Businesses need consistent promotional artwork across campaigns.",
      architecture:
        "Django connects brand profiles, poster templates and generated artwork. Separate dashboards handle creative work and platform administration.",
      decision:
        "Store logos, colors and contact details in a reusable brand kit so each design draws from the same source.",
      stack: ["Django", "DRF", "Pillow"],
      image: "brand_mockups.jpg",
      layers: ["Brand kit", "Template", "Poster"],
    },
    {
      repo: "Nainjyoti",
      name: "Nainjyoti",
      outcome:
        "Bring optical catalogs, prescriptions and vendor orders together.",
      problem:
        "Optical orders need both product choices and prescription details.",
      architecture:
        "Django REST endpoints connect frame catalogs, prescription configuration, checkout and vendor order tracking.",
      decision:
        "Keep vendor order transitions and mobile authentication in dedicated API workflows.",
      stack: ["Django", "Python", "REST APIs"],
      layers: ["Catalog", "Prescription", "Order"],
    },
  ],
  github: {
    username: "nishalpandit",
    snapshotDate: "2026-12-12",
    contributionYear: 2026,
    totalContributions: 530,
    activeDays:
      "2026-01-10:1,2026-02-11:6,2026-05-25:1,2026-06-16:3,2026-07-15:1,2026-09-03:5,2026-09-04:3,2026-09-07:1,2026-09-08:1,2026-09-11:4,2026-09-12:1,2026-09-15:1,2026-09-16:2,2026-09-17:2,2026-09-18:5,2026-09-22:2,2026-09-23:10,2026-09-24:14,2026-09-25:15,2026-09-26:11,2026-09-28:5,2026-09-30:1,2026-10-01:43,2026-10-03:20,2026-10-05:13,2026-10-06:1,2026-10-07:5,2026-10-08:11,2026-10-09:2,2026-10-10:2,2026-10-14:1,2026-10-15:1,2026-10-17:23,2026-10-22:13,2026-10-23:14,2026-10-24:14,2026-10-26:8,2026-10-27:4,2026-10-28:4,2026-10-30:8,2026-10-31:4,2026-11-02:4,2026-11-03:7,2026-11-05:5,2026-11-06:11,2026-11-07:3,2026-11-09:16,2026-11-10:1,2026-11-11:3,2026-11-12:8,2026-11-13:21,2026-11-14:3,2026-11-17:9,2026-11-18:11,2026-11-19:20,2026-11-23:1,2026-11-24:3,2026-11-25:5,2026-11-26:2,2026-11-27:3,2026-11-28:3,2026-11-29:2,2026-12-01:10,2026-12-02:3,2026-12-03:2,2026-12-04:15,2026-12-05:9,2026-12-07:5,2026-12-08:32,2026-12-09:3,2026-12-10:10,2026-12-11:13,2026-12-12:1",
    cachedCommits: [
      {
        repo: "nishalpandit/source-2-destination",
        sha: "e204575cbd3e17a79c8731aba7259dac294f3d75",
        message:
          "Expand tests for device enrollment, telemetry, deletion, credentials, and HQ roles",
        date: "2026-12-11T13:05:13Z",
        url: "https://github.com/nishalpandit/source-2-destination/commit/e204575cbd3e17a79c8731aba7259dac294f3d75",
      },
      {
        repo: "nishalpandit/Sindhiga_Enterprises",
        sha: "2f31254c3c38bc413523e505e3b8eb8b993124b3",
        message:
          "fix(customers): move useState hook before early returns in CustomerDetail",
        date: "2026-12-08T09:56:02Z",
        url: "https://github.com/nishalpandit/Sindhiga_Enterprises/commit/2f31254c3c38bc413523e505e3b8eb8b993124b3",
      },
      {
        repo: "nishalpandit/Infinity-Ventures",
        sha: "5c26fe3e067fffd507534c80782bddd09bc7bae5",
        message:
          "fix(categories): enforce service_type filtering across jobs, quick services, dashboards, and APIs",
        date: "2026-12-04T13:00:57Z",
        url: "https://github.com/nishalpandit/Infinity-Ventures/commit/5c26fe3e067fffd507534c80782bddd09bc7bae5",
      },
      {
        repo: "nishalpandit/Nainjyoti",
        sha: "2211e85e585f33014b12b94b1ae08565b386a4a6",
        message:
          "fix(api): Restore @csrf_exempt on api_vendor_order_status_update",
        date: "2026-12-04T06:26:52Z",
        url: "https://github.com/nishalpandit/Nainjyoti/commit/2211e85e585f33014b12b94b1ae08565b386a4a6",
      },
      {
        repo: "nishalpandit/Alc-dashboard",
        sha: "0585081be40f793444363c28a5e9ffdef065fd62",
        message:
          "Add Online Learning & Career Placement pages, enhance Courses quick enrolment, and complete PDF navbar items",
        date: "2026-12-01T16:06:14Z",
        url: "https://github.com/nishalpandit/Alc-dashboard/commit/0585081be40f793444363c28a5e9ffdef065fd62",
      },
      {
        repo: "nishalpandit/bazaarpe",
        sha: "b71adac91d80ed89792136acf4f29d4e9beeedc6",
        message:
          "feat: add customer OTP login, My Orders page with pagination, GPS coordinates, and homepage rate pagination",
        date: "2026-12-01T11:57:38Z",
        url: "https://github.com/nishalpandit/bazaarpe/commit/b71adac91d80ed89792136acf4f29d4e9beeedc6",
      },
      {
        repo: "nishalpandit/Draftly",
        sha: "0f379675e309364f3aa358cf7d2a3cd34795d5bb",
        message:
          "Update README with live link, repo link, and known limitations",
        date: "2026-11-25T11:17:45Z",
        url: "https://github.com/nishalpandit/Draftly/commit/0f379675e309364f3aa358cf7d2a3cd34795d5bb",
      },
      {
        repo: "nishalpandit/nishalpandit",
        sha: "16a99f632c7b6f379683471369f4ca655f189ab6",
        message: "Rewrite profile README in plain, natural developer copy",
        date: "2026-11-18T11:21:36Z",
        url: "https://github.com/nishalpandit/nishalpandit/commit/16a99f632c7b6f379683471369f4ca655f189ab6",
      },
    ],
  },
};
