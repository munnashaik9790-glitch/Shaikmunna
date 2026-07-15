# Test Plan — Shaik Munna Portfolio App (PR #1)

Dev server: http://localhost:5173/ (Vite). Single page renders all components (src/App.tsx).

## T1 — Header renders (App.tsx:15-18)
- Observe header. PASS if "Shaik Munna" (h1) and text containing "2.9+ years of experience" are visible.

## T2 — SkillList (App.tsx:6, SkillList.tsx)
- PASS if heading reads exactly "6 Skills" and all six items visible: React.js, WordPress, JavaScript, HTML, CSS, Tailwind CSS.

## T3 — Counter inc/dec + clamp + reset (Counter.tsx, config initial=0 min=0 max=10 step=1)
- Precondition: count = 0.
- Click "−" once → count stays 0 (clamped at min, NOT -1). PASS if displays "0".
- Click "+" three times → count = 3. PASS if displays "3".
- Click "+" until 10, then once more → stays 10 (clamped at max, NOT 11). PASS if displays "10".
- Click "Reset" → count returns to 0. PASS if displays "0".

## T4 — ContactForm empty validation (ContactForm.tsx:24-33)
- With all fields empty, click "Send".
- PASS if 3 error messages appear: "Name is required", "Email is required", "Message is required". No confirmation shown.

## T5 — ContactForm valid submit (ContactForm.tsx:26-36)
- Fill Name="Munna", Email="munna@example.com", Message="Hello, I would love to connect."
- Click "Send".
- PASS if errors cleared, "Thanks for reaching out!" confirmation appears, and Name field is cleared (empty).
