// Default seed data — every field is editable from the UI at runtime.
// Replace these placeholders with your own details, or just use the
// "+ Add" buttons in each section once the app is running.

export const defaultProfile = {
  name: "Rishabh Patel",
  branch: "Computer Science Engineering (CSE)",
  college: "B.Tech Institute of Technology",
  year: "2nd Year Student",
  rollNo: "CSE22B1042",
  tagline: "Future Software Engineer crafting things at the intersection of AI, security, and the web.",
  bio: "B.Tech Computer Science Engineering student, currently in 2nd year. Passionate about full-stack development, artificial intelligence, and cyber security, with a growing footprint in open source.",
  photo: "/images/profile.jpg",
  location: "India",
  email: "rishabh.patel@example.edu",
  phone: "+91 90000 00000",
};

export const defaultSocials = [
  { id: "github", label: "GitHub", url: "https://github.com/", icon: "github" },
  { id: "linkedin", label: "LinkedIn", url: "https://linkedin.com/", icon: "linkedin" },
  { id: "instagram", label: "Instagram", url: "https://instagram.com/", icon: "instagram" },
  { id: "twitter", label: "X / Twitter", url: "https://x.com/", icon: "twitter" },
  { id: "leetcode", label: "LeetCode", url: "https://leetcode.com/", icon: "code" },
  { id: "mail", label: "Email", url: "mailto:rishabh.patel@example.edu", icon: "mail" },
];

export const defaultAcademics = {
  cgpa: 8.7,
  semesters: [
    { id: "s1", label: "Sem 1", sgpa: 8.2, year: "Y1" },
    { id: "s2", label: "Sem 2", sgpa: 8.4, year: "Y1" },
    { id: "s3", label: "Sem 3", sgpa: 8.6, year: "Y2" },
    { id: "s4", label: "Sem 4", sgpa: 8.9, year: "Y2" },
    { id: "s5", label: "Sem 5", sgpa: 9.0, year: "Y3" },
    { id: "s6", label: "Sem 6", sgpa: 8.9, year: "Y3" },
  ],
  yearly: [
    { id: "y1", label: "Year 1", ygpa: 8.3 },
    { id: "y2", label: "Year 2", ygpa: 8.75 },
    { id: "y3", label: "Year 3", ygpa: 8.95 },
  ],
};

export const defaultAchievements = [
  { id: "a1", title: "Smart India Hackathon — Finalist", org: "Ministry of Education", date: "2025-09", desc: "Built an offline-first IoT crop monitoring system, placed among top 20 national finalist teams." },
  { id: "a2", title: "Dean's List", org: "NIT — CSE Department", date: "2024-12", desc: "Recognized for academic excellence with a semester SGPA above 9.0." },
  { id: "a3", title: "1st Place — Inter-College Robotics Challenge", org: "TechFest", date: "2024-03", desc: "Led a 4-member team to design an autonomous line-following bot with obstacle avoidance." },
];

export const defaultCertificates = [
  { id: "c1", title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "2025-06", image: "" },
  { id: "c2", title: "Machine Learning Specialization", issuer: "DeepLearning.AI / Coursera", date: "2025-02", image: "" },
  { id: "c3", title: "DSA Self Paced", issuer: "GeeksforGeeks", date: "2024-08", image: "" },
];

export const defaultHackathons = [
  { id: "h1", name: "Smart India Hackathon 2025", role: "Team Lead", result: "National Finalist", date: "2025-09", desc: "Offline-first crop health monitoring using ESP32 + TinyML." },
  { id: "h2", name: "HackNITR 5.0", role: "Full-Stack Developer", result: "2nd Runner-up", date: "2025-03", desc: "Realtime disaster-response coordination dashboard." },
  { id: "h3", name: "Google Solution Challenge", role: "Contributor", result: "Regional Semifinalist", date: "2024-11", desc: "Accessibility-first campus navigation app for visually impaired students." },
];

export const defaultGallery = [
  { id: "g1", caption: "Main Academic Block", image: "" },
  { id: "g2", caption: "Central Library", image: "" },
  { id: "g3", caption: "Hostel Campus", image: "" },
  { id: "g4", caption: "Convocation 2025", image: "" },
];

export const defaultDiary = [
  { id: "d1", date: "2026-06-12", title: "Started TinyML side project", body: "Spent the evening flashing a quantized model onto an ESP32-CAM. First inference latency was rough but got it under 200ms after pruning." },
  { id: "d2", date: "2026-04-02", title: "Reflections after SIH finals", body: "We didn't win, but the sprint taught me more about system design under pressure than any course has. Documenting the architecture before I forget the details." },
];

export const defaultResume = {
  fileName: "Rishabh_Patel_Resume.pdf",
  fileData: "data:application/pdf;base64,JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQ29udGVudHMgOCAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCA3IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago1IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgNyAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0F1dGhvciAoXChhbm9ueW1vdXNcKSkgL0NyZWF0aW9uRGF0ZSAoRDoyMDI2MDcyMzIxNTEyNyswMCcwMCcpIC9DcmVhdG9yIChcKHVuc3BlY2lmaWVkXCkpIC9LZXl3b3JkcyAoKSAvTW9kRGF0ZSAoRDoyMDI2MDcyMzIxNTEyNyswMCcwMCcpIC9Qcm9kdWNlciAoUmVwb3J0TGFiIFBERiBMaWJyYXJ5IC0gXChvcGVuc291cmNlXCkpIAogIC9TdWJqZWN0IChcKHVuc3BlY2lmaWVkXCkpIC9UaXRsZSAoXChhbm9ueW1vdXNcKSkgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9Db3VudCAxIC9LaWRzIFsgNCAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggMTEwMQo+PgpzdHJlYW0KR2F0JSI/JEUmJSY6TztWUilhPSNgXmtJb28hRURmPWA3KmlIPUtfRT1iKUhyQComZSRoMXUiKU5eK2Y2N2doSSI4IUIpJ2dvSGoqSjpOT2dDJl9jTUo3U2ZSM3MoKCVaMzApSjRzXW0sOGdaYkxgMm0zM1lqZEpfNzwqdGRTOGQ1PldnRm9wb1xnQCteZWJfOVVkSiJaIXRkYj42OCs0ODUwO2RLaVRrWjhaV3RFMS08XTEpIW0pWjQrKDRlXyZUV0I9azlXQGc1USN1QlB0OkxSRCg7c1JGWS9oZyxzOlxuRlBySlolOGZBZiMtck9IMjRHOVNKVnQkIVBrX0V1cSo0dXRCJWoxQ2xvbmVjckgrTF5JKEhFY0M5aSxZMV4jSWpbKzs6aTtkJSErbSJNMi5wLXNYSGJlImBcZ2EydChQTV4hNkM5cHVeJ1Q2LG8wZFtKL0pKU2tpNlNfPiZoJW1GWzBOIWsoMSRePmVtb2Q0ZFpBK1xoPyxaOTI2Oll1TUZWczI4RVMvOkBhbiNpSTRHKSotcmFcP1EuO1tYLiVwTEAvNGosPlsxUz5lX2AjR1JbY28wN2FPQUEiPS5gWktJYVNDNCxhcWM+ImhXQShhXF1NXmk5dUczSmgpSllhREUnMmJtb25fL0JcJyknTiFLTzwycEpWQVQkSWVsbHFfPUdqMiNESk0qInNbOSJRXmRBSk9BQ3IvajI2WDpbXDsxbWohclZAXDpUYyFmaV40UE42WlM4cDUkMzNxdFYyQjVpITooP1JaT05kIUVBUFs6LS5ITENTMEBmVENDRTsla002YiY6Nks2Qyk9WWtjLjtHR3RIbG81LnFGJT9uX0VQK1tLRHBMO3NTPV9SZlRVN0oyMSlSP2VeWXJlOGc7Nkd0Nj1QaCovRHNSJmU6SjQ6UD09KiJoYzk9UFgxc1tOanRbbT4+RHAvM288QEUuMEdFai1VITtTYSIlN2FETT5KUSo/c1lNWl02cHRzcTJdKVZfVT9ydW81Z0gsaltVPG4/TFlRKTdkNS1BRDVhSUhWYjNaXj8hLG5MPCM4SzU7QUZmOGZDL0BhUyJvXi1ONyVFZ2YzJ0RbXHNLUi5fbExAcyldYyRoaDpULEtwaSghUT8lbTNCZVZLZFtcb1oqQCU1KE0+aWptM1FTcl5EMV0vdSVwaWt1MGZMO2NFXmxWImxjVlFeZ2soVzFCMzYjMmFfQE1ESkVyYDd0ZT4iaic1WnVMWkduKzBvVnBHZC1vUWMoJXVmQWphYlM6WWheLlIvRypHPywlKWYnPTZIcW5kRWJWT04hbG9ZVEgoNSwxN29ac0wrYzA3RnJaMDNacSJuTyc4SEM5LilgPGk8QlBZQWArJGVVKi1hZSFCWmlmV280bHBQK3UuPko2QldcRCI3RkthazgyYHFwUD4/WUppJz4sRCgqOE9xOipjLjlBdEpdVS1ybVlOQH4+ZW5kc3RyZWFtCmVuZG9iagp4cmVmCjAgOQowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwNjEgMDAwMDAgbiAKMDAwMDAwMDEwMiAwMDAwMCBuIAowMDAwMDAwMjA5IDAwMDAwIG4gCjAwMDAwMDAzMjEgMDAwMDAgbiAKMDAwMDAwMDUyNCAwMDAwMCBuIAowMDAwMDAwNTkyIDAwMDAwIG4gCjAwMDAwMDA4NzIgMDAwMDAgbiAKMDAwMDAwMDkzMSAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9JRCAKWzw0ZGJiNzRhYzBhZDU2M2JmOGM5NjBmNGQ0NjFhZmUyND48NGRiYjc0YWMwYWQ1NjNiZjhjOTYwZjRkNDYxYWZlMjQ+XQolIFJlcG9ydExhYiBnZW5lcmF0ZWQgUERGIGRvY3VtZW50IC0tIGRpZ2VzdCAob3BlbnNvdXJjZSkKCi9JbmZvIDYgMCBSCi9Sb290IDUgMCBSCi9TaXplIDkKPj4Kc3RhcnR4cmVmCjIxMjMKJSVFT0YK",
  uploadedAt: "2026-08-02",
};
