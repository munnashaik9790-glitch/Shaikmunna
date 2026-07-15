# Test Report — Shaik Munna Portfolio App (PR #1)

**Result: ALL PASSED (5/5).** Ran the Vite dev server (`npm run dev`, http://localhost:5173/) and exercised the app end-to-end in the browser.

| # | Test | Result |
|---|------|--------|
| T1 | Header renders name + "2.9+ years" | PASS |
| T2 | SkillList shows "6 Skills" + all six | PASS |
| T3 | Counter min-clamp / increment / max-clamp / reset | PASS |
| T4 | ContactForm empty-submit validation (3 errors) | PASS |
| T5 | ContactForm valid submit clears + confirms | PASS |

## T1 & T2 — Header + SkillList
Header shows "Shaik Munna" and "Frontend Developer with 2.9+ years of experience."; heading reads "6 Skills" with React.js, WordPress, JavaScript, HTML, CSS, Tailwind CSS.

![Header and skills](/home/ubuntu/screenshots/ss_zoom_fc046b87.png)

## T3 — Counter (initial=0, min=0, max=10, step=1)
- "−" at 0 → stayed **0** (clamped, not -1)
- "+" ×3 → **3**
- reached **10**, extra "+" → stayed **10** (clamped, not 11)
- "Reset" → back to **0**

![Counter at 3](/home/ubuntu/screenshots/ss_zoom_0c5d9ad9.png)
![Counter clamped at 10](/home/ubuntu/screenshots/ss_zoom_9f2d1621.png)

## T4 — Empty-submit validation
Clicking "Send" with all fields empty shows three errors: "Name is required", "Email is required", "Message is required". No confirmation shown.

![Validation errors](/home/ubuntu/screenshots/ss_8d649a06.png)

## T5 — Valid submit
Filled Name="Munna", Email="munna@example.com", Message="Hello, I would love to connect." and clicked "Send". Errors cleared, all fields reset to empty, and "Thanks for reaching out!" confirmation appeared.

![Valid submit confirmation](/home/ubuntu/screenshots/ss_8879e4fd.png)
