/* =====================================================================
   MY-INFO.JS  —  ✏️  THIS IS THE FILE YOU EDIT MOST
   ---------------------------------------------------------------------
   Everything written on your website comes from here.
   Change the text between the "quotes", save the file (Ctrl + S),
   then refresh the browser (F5) to see the change.

   Rules to remember:
   - Text always goes inside "quotes".
   - Every line in a list ends with a comma  ,
   - Lists use square brackets  [ ]
   - Groups of info use curly brackets  { }
   ===================================================================== */

const MY_INFO = {
  // ---------- TOP OF THE PAGE ----------
  name: "Vincent Marcellino Pratama",
  role: "Finance and AI in Business, City University of Hong Kong",
  tagline:
    "Finance undergraduate working across debt capital markets research, equity analysis and B2B sales operations. Top 2 globally in the Bloomberg Global Trading Challenge 2025.",
  location: "Hong Kong",

  // Put a photo named "photo.jpg" in the same folder, then write "photo.jpg" here.
  // If left as "", your initials appear instead.
  photo: "photo.jpg",

  // Put your CV as "cv.pdf" in this folder, then write "cv.pdf" here to show a download button.
  cv: "",

  // ---------- ABOUT ME ----------
  // Each "..." is one paragraph.
  about: [
    "I'm a Bachelor of Business Administration student in Finance and Artificial Intelligence in Business at City University of Hong Kong, on a full-tuition scholarship and the Dean's List (CGPA 3.83/4.30).",
    "My experience covers APAC debt-capital-markets research, equity analysis of 50+ IDX-listed companies, and B2B sales operations at Cathay Pacific. I enjoy turning messy data into clear recommendations, whether that's a DCF model, a credit memo or a client newsletter.",
    "I speak Bahasa Indonesia (native), English (IELTS 7.5) and Mandarin (HSK 4). Outside work you'll find me playing badminton, at football and e-sports watch parties, or volunteering with my church community.",
  ],

  // "Key figures" shown next to your photo at the top.
  stats: [
    { number: "3.83", label: "CGPA out of 4.30, Dean's List" },
    { number: "2 / 2,695", label: "Global rank, Bloomberg Global Trading Challenge" },
    { number: "3", label: "Languages: Indonesian, English, Mandarin" },
  ],

  // ---------- SKILLS ----------
  skills: [
    {
      group: "Finance",
      items: [
        "Financial modeling",
        "DCF & comps valuation",
        "Credit / leverage analysis",
        "Financial statement analysis",
        "Equity research",
        "Technical & fundamental analysis",
      ],
    },
    {
      group: "Communications",
      items: [
        "Corporate communications",
        "Copywriting",
        "Integrated marketing",
        "Social media",
        "Event coordination",
      ],
    },
    {
      group: "Tools & Languages",
      items: [
        "Excel",
        "PowerPoint",
        "Python",
        "Bloomberg Terminal",
        "Google Workspace",
        "Canva",
        "Bahasa Indonesia",
        "English",
        "Mandarin",
      ],
    },
  ],

  // ---------- PROJECTS ----------
  // Copy one { ... }, block (including the comma) to add another project.
  // Put a web address in "link" to show a "View project" link, or leave "".
  // A project with a "rating" block also shows the analyst-style rating box.
  // logo / initials work the same way as in the experience list below.
  projects: [
    {
      title: "Micron initiation of coverage",
      description:
        "Equity research report initiating coverage of Micron, blending bear, base and bull DCF scenarios with a comparable-company analysis of 5 peers.",
      tags: ["Equity research", "DCF", "Comps"],
      logo: "https://www.google.com/s2/favicons?sz=128&domain=micron.com",
      link: "",
      rating: {
        ticker: "NASDAQ: MU",
        call: "Sell",
        target: "US$725.57",
        change: "−35.92%",
        method: "Bear, base and bull DCF with 5-peer comps",
      },
    },
    {
      title: "Indonesia renewable energy deep-dive",
      description:
        "A 45+ page industry report covering market performance, growth opportunities, key risks and outlook, produced in 2 weeks.",
      tags: ["Industry research", "Indonesia"],
      logo: "logos/oic.png",
      logoFill: true, // the logo fills its whole square
      initials: "OIC",
      link: "",
    },
    {
      title: "Python market-data screening tool",
      description:
        "A Python tool that automates screening tables and pulls market data, cutting monthly report preparation time by 60%.",
      tags: ["Python", "Automation"],
      logo: "https://www.google.com/s2/favicons?sz=128&domain=python.org",
      link: "",
    },
  ],

  // ---------- AWARDS ----------
  // The website sorts awards, experience and education newest first by itself,
  // so you can add new ones anywhere in the list. Dates must look like 06/2026.
  awards: [
    {
      when: "10/2025",
      title: "Bloomberg Global Trading Challenge 2025 — Top 2 Global",
      logo: "https://www.google.com/s2/favicons?sz=128&domain=bloomberg.com",
      text: "Top 2 of 2,695 teams worldwide (+368% return, $3.69M simulated profit).",
    },
    {
      when: "06/2026",
      title: "AlphaSights Asia Case Competition 2026 — Finalist",
      logo: "https://www.google.com/s2/favicons?sz=128&domain=alphasights.com",
      text: "1 of 5 finalist teams among 175+ competitors with a data-center market thesis.",
    },
    {
      when: "10/2026",
      title: "SYSBS-HBI x PBS International Digital Business Simulation — Third Prize",
      logo: "https://www.google.com/s2/favicons?sz=128&domain=harvard.edu",
      text: "Top 20 teams among 100+ competitors in a real-world business simulation and case competition.",
    },
    {
      when: "09/2023",
      title: "National Science Olympiad — Silver Medal, Economics",
      logo: "https://www.google.com/s2/favicons?sz=128&domain=kemendikdasmen.go.id",
      initials: "OSN",
      text: "Silver medal among ~34,000 students across Indonesia.",
    },
    {
      when: "10/2023",
      title: "Kompetisi Sains Ruangguru — Bronze Medal, Economics",
      logo: "https://www.google.com/s2/favicons?sz=128&domain=ruangguru.com",
      text: "Bronze medal in Economics at a national science competition.",
    },
    {
      when: "10/2023",
      title: "National Accounting Olympiad — Honorable Mention",
      logo: "https://www.google.com/s2/favicons?sz=128&domain=ub.ac.id",
      initials: "NAO",
      text: "Reached the national grand finals among 100+ entrants.",
    },
  ],

  // ---------- EXPERIENCE ----------
  // logo: a picture of the organisation's logo. Either a file in this folder
  //       (for example "logos/sahampedia.png") or a web address.
  //       Leave it "" and the letters in "initials" are shown instead.
  experience: [
    {
      when: "06/2026 — 08/2026",
      title: "Sales Operations Executive Intern",
      place: "Cathay Pacific Airways · Jakarta",
      logo: "https://www.google.com/s2/favicons?sz=128&domain=cathaypacific.com",
      text: "Sole Sales Operations intern chosen from 150+ applicants. Ran weekly syncs across 10 divisions, wrote monthly newsletters for 75+ corporate clients and agents, and helped beat a membership acquisition target by 25%.",
    },
    {
      when: "01/2026 — Present",
      title: "DCM Head of Research",
      place: "Oriental Investment Club",
      logo: "logos/oic.png",
      logoFill: true, // the logo fills its whole square
      initials: "OIC",
      text: "Lead a 4-analyst team covering APAC debt markets across 5 sectors. Author monthly primary debt-issuance reviews read by 2,000+ readers in New York, Hong Kong and Taipei; 2 bond recommendations adopted by directors.",
    },
    {
      when: "10/2025 — Present",
      title: "Secretary",
      place: "CityU Business Proposal and Competition Club",
      logo: "https://www.google.com/s2/favicons?sz=128&domain=cityu.edu.hk",
      text: "Run case-competition training for 60 members (+25% satisfaction). Represented CityU at the Australian Undergraduate Business Case Competition 2026.",
    },
    {
      when: "10/2025 — 12/2025",
      title: "Investment Analyst Assistant Intern",
      place: "Sahampedia · Jakarta",
      logo: "",
      initials: "S",
      text: "Analyzed 50+ IDX-listed companies and generated 20+ monthly trade ideas with a 65%+ success rate. Cut research turnaround time by 20% by centralizing market data.",
    },
  ],

  // ---------- EDUCATION ----------
  // Same format as experience above.
  education: [
    {
      when: "09/2025 — 05/2029",
      title: "BBA, Finance and AI in Business",
      place: "City University of Hong Kong",
      logo: "https://www.google.com/s2/favicons?sz=128&domain=cityu.edu.hk",
      text: "CGPA 3.83/4.30, Dean's List, full-tuition International Student Scholarship. A+ in Financial Management.",
    },
    {
      when: "09/2024 — 07/2025",
      title: "Mandarin Language Certificate",
      place: "Beijing Chinese Language and Culture College",
      logo: "logos/hwxy.png",
      text: "Score 191.4/200 with a Scholarship for Excellent Students. HSK Level 4 (283/300).",
    },
  ],

  // ---------- CONTACT ----------
  // Leave any of these as "" to hide it.
  email: "vincentmarcellinopratama@gmail.com",
  github: "",
  linkedin: "https://www.linkedin.com/in/vmarcelp",
  instagram: "",
};
