# TaxQuest (Next.js)
Core of TaxQuest: live FY2026-27 salary tax calculator, Quick Play (pre-test, lesson, post-test), leaderboard with labelled sample players, certificate, optional AI explanations.

    npm install
    cp .env.example .env.local   # optional: add ANTHROPIC_API_KEY to enable live AI
    npm run dev                  # http://localhost:3000

Without a key, /api/ai returns nothing and the app shows vetted offline text. The key stays on the server.
Educational only, not tax advice. Certificate is not issued by FBR.
