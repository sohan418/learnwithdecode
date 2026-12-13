export const ENGLISH_INTERVIEW_QUESTIONS = {
  'stop-translating-english': [
    {
      id: 'iq-en-forgot-word',
      level: 'Must-Know',
      question: 'Speaking Tip: What should you do if you forget an exact English word mid-sentence?',
      shortAnswer:
        'Describe the meaning in simple words ("that tool we use to track tasks") or pause calmly for 1 second instead of panicking or switching back abruptly.',
      explanation:
        'Even native speakers forget exact terms. Paraphrasing ("the button that exports the report") keeps your flow unbroken and signals strong conversational agility.',
      tip: 'Practice saying: "What\'s the word — it\'s the process where..." to bridge smoothly.',
    },
  ],
  'everyday-conversations': [
    {
      id: 'iq-en-polite-swaps',
      level: 'Must-Know',
      question: 'Common Swap: Replace blunt or outdated workplace English phrases with natural global alternatives.',
      shortAnswer:
        'Swap "Myself Rahul" -> "I\'m Rahul"; "Do the needful" -> "Could you please handle this?"; "Revert back" -> "Please get back to me"; "Having a doubt" -> "Have a question".',
      explanation:
        'Outdated textbook/literal phrases often confuse international teammates. Crisp active phrases ("Could you review this by 5 PM?") are immediately clear and polite.',
      tip: 'Audit your Slack messages and emails for "revert back" or "prepone" and switch to "reschedule earlier".',
    },
  ],
  'pronunciation-stress-pacing': [
    {
      id: 'iq-en-pacing-clarity',
      level: 'Must-Know',
      question: 'Clarity Habit: Why does slowing down slightly make non-native speakers sound MORE fluent?',
      shortAnswer:
        'Slowing down by ~10% lets you pronounce word endings clearly, stress key nouns/verbs, and eliminate rushed "um/uh" stumbling.',
      explanation:
        'Listeners process steady, well-spaced phrases effortlessly. Rushing makes minor pronunciation slips blur together and reduces perceived confidence.',
      tip: 'Pause briefly at commas and periods—silence sounds composed.',
    },
  ],
  'tense-timeline-mastery': [
    {
      id: 'iq-en-job-tense',
      level: 'Common',
      question: 'Grammar Check: Should you say "I am working at ABC" or "I work at ABC" for your current full-time role?',
      shortAnswer:
        'Say "I work at ABC" (Present Simple) for permanent jobs and routines; use "I\'m working on..." (Present Continuous) for temporary current tasks or active sprints.',
      explanation:
        'Present Simple communicates stable ongoing facts ("I work in backend engineering"). Continuous communicates what you are temporarily doing right now ("I\'m currently migrating our database").',
      tip: 'Pair both cleanly in intros: "I work at Decode, and right now I\'m building RAG pipelines."',
    },
  ],
  'connectors-fillers': [
    {
      id: 'iq-en-sound-confident',
      level: 'Common',
      question: 'Fluency Habit: How do you sound confident even if your English accent isn\'t "native"?',
      shortAnswer:
        'Slow your speaking speed slightly by 10–15%, pronounce word endings clearly, pause silently between ideas instead of saying "um", and end statements with firm downward pitch.',
      explanation:
        'Global tech teams care about clarity, pacing, and structured thinking—not imitating a US/UK accent. Speaking steadily with short sentences beats speaking fast with fillers.',
      tip: 'Use our Audio Narrator at 1x speed to shadow 3 sentences aloud every day.',
    },
  ],
  'prepositions-questions-framing': [
    {
      id: 'iq-en-indirect-questions',
      level: 'Common',
      question: 'Grammar Swap: Why is "Could you tell me where the server is?" right instead of "...where is the server?"',
      shortAnswer:
        'Inside polite indirect questions ("Could you tell me...", "Do you know..."), English keeps normal statement order (subject before verb: "where the server is").',
      explanation:
        'Only direct standalone questions invert subject and verb ("Where is the server?"). Combining "Could you tell me" + "where is..." double-inverts the sentence.',
      tip: 'Memorize 2 anchors: "Do you know where it IS?" and "Could you share when the call STARTS?"',
    },
  ],
  'daily-standup-updates': [
    {
      id: 'iq-en-disagree-politely',
      level: 'Must-Know',
      question: 'Workplace Scenario: How do you disagree politely with a senior teammate or manager in English?',
      shortAnswer:
        'Acknowledge their point first, share data/risk objectively, and propose an alternative ("I see your point about speed — could we also check the security risk if we skip validation?").',
      explanation:
        'Framing disagreement around shared goals (latency, reliability, user UX) rather than personal pride keeps discussions professional and collaborative.',
      tip: 'Avoid "You are wrong" or "No, that won\'t work" — lead with "I see your point, though one edge case is..."',
    },
  ],
  'asking-clarifying-questions': [
    {
      id: 'iq-en-clarify-call',
      level: 'Common',
      question: 'Call Scenario: What is the best spoken phrasing when an international client speaks too fast?',
      shortAnswer:
        '"That makes sense—just so I capture every requirement accurately, could you slow down slightly on that last point and let me recap?"',
      explanation:
        'Framing clarification around accuracy ("capture every requirement accurately") sounds conscientious and professional rather than apologetic.',
      tip: 'Always follow with a quick 1-sentence recap ("So priority one is... right?").',
    },
  ],
  'slack-email-to-spoken': [
    {
      id: 'iq-en-say-no-politely',
      level: 'Must-Know',
      question: 'Workplace Scenario: How do you say "No" to extra urgent work without sounding unhelpful?',
      shortAnswer:
        'Use priority framing: "I\'d love to help with X; right now Y is due today—which should we prioritize first, or can X wait until tomorrow morning?"',
      explanation:
        'Framing capacity constraints as transparent priority choices turns a flat "no" into collaborative planning.',
      tip: 'Always offer a concrete alternative time or partial milestone.',
    },
  ],
  'live-product-demos': [
    {
      id: 'iq-en-demo-signposting',
      level: 'Common',
      question: 'Presentation Tip: What phrases keep an audience engaged during a screen-share demo?',
      shortAnswer:
        'Use signposting ("First I\'ll show...", "Notice right here...", "Watch what happens when...") and pause 1 second after switching screens.',
      explanation:
        'Signposting directs listeners\' eyes before you click so they understand both what changed and why it matters to users.',
      tip: 'Never apologize if a staging glitch happens—state it briefly and pivot smoothly.',
    },
  ],
  'explaining-complex-ideas': [
    {
      id: 'iq-en-explain-nontech',
      level: 'Must-Know',
      question: 'Communication Skill: How do you explain a complex technical bottleneck cleanly to non-technical leadership?',
      shortAnswer:
        'Lead with a 1-sentence analogy, state the concrete business/user impact (latency, cost, reliability), and end with two clear options.',
      explanation:
        'Executives make decisions on impact, timeline, and cost—not low-level stack traces. Analogy -> Impact -> Options keeps everyone aligned in 30 seconds.',
      tip: 'Offer depth optionally: "Happy to dive into the schema details if helpful."',
    },
  ],
  'handling-qa-pushback': [
    {
      id: 'iq-en-say-dont-know',
      level: 'Must-Know',
      question: 'Q&A Confidence: How should you respond if asked a metric or question you cannot verify on the spot?',
      shortAnswer:
        'Say calmly: "Great question—I don\'t want to guess that exact number; I\'ll check the logs right after this call and update you by 4 PM."',
      explanation:
        'Owning what you need to verify with a clear follow-up timestamp earns dramatically more trust than guessing inaccurately.',
      tip: 'Follow through before the exact deadline you promised!',
    },
  ],
  'phone-video-call-etiquette': [
    {
      id: 'iq-en-jump-in-call',
      level: 'Common',
      question: 'Remote Call Tip: How do you jump into a fast-moving Zoom/Meet discussion without sounding rude?',
      shortAnswer:
        'Bridge onto the previous speaker: "Building on what [Name] just mentioned, could I add one quick point on mobile latency?"',
      explanation:
        'Referencing the prior speaker validates their input and cleanly pivots attention to your point without abrupt interruption.',
      tip: 'End calls with a quick recap of owners + dates.',
    },
  ],
  'networking-coffee-chats': [
    {
      id: 'iq-en-networking-opener',
      level: 'Common',
      question: 'Networking Tip: What works better than "Please refer me" in a 1-on-1 coffee chat?',
      shortAnswer:
        'Ask genuine curiosity questions about their work ("What surprised you most moving your AI feature to production?") and build rapport first.',
      explanation:
        'Thoughtful questions turn brief chats into authentic relationships—referrals happen naturally once someone respects your curiosity and clarity.',
      tip: 'Send a short 2-line thank-you message referencing one specific insight from the chat.',
    },
  ],
  'negotiation-salary-timelines': [
    {
      id: 'iq-en-negotiate-offer',
      level: 'Must-Know',
      question: 'Offer Call: How do you phrase a salary negotiation politely without sounding greedy?',
      shortAnswer:
        '"Thank you so much for the offer—I\'m really excited to join the team. Based on my project experience and market range, is there flexibility to move closer to [Target]?"',
      explanation:
        'Pairing genuine enthusiasm with objective value/market anchors keeps negotiations collaborative rather than adversarial.',
      tip: 'Practice saying your target number aloud calmly twice before picking up the phone.',
    },
  ],
  'tell-me-about-yourself': [
    {
      id: 'iq-en-intro',
      level: 'Must-Know',
      question: 'Interview Opener: Give a spoken 4-sentence template for "Tell me about yourself".',
      shortAnswer:
        '1) Current role/focus, 2) Key recent project + impact, 3) Core strengths/tools, 4) Why this specific role excites you.',
      explanation:
        'A crisp 60-second Present -> Past -> Future pitch immediately shows communication polish and sets up follow-up questions about your strongest projects.',
      tip: 'Practice saying it out loud 3 times without reading notes so it sounds conversational, not memorized.',
    },
    {
      id: 'iq-en-closing-questions',
      level: 'Common',
      question: 'Interview Closer: What strong questions should you ask when the interviewer says "Do you have any questions for us?"',
      shortAnswer:
        'Ask about engineering priorities ("What does success look like in the first 90 days?"), team workflow, or biggest upcoming technical challenges—never just "No, I\'m good".',
      explanation:
        'Thoughtful questions demonstrate genuine curiosity, product ownership, and confident two-way communication.',
      tip: 'Keep 2–3 crisp questions ready in your Notes before every interview.',
    },
  ],
  'star-storytelling-fluency': [
    {
      id: 'iq-en-strength-weakness',
      level: 'Must-Know',
      question: 'HR Interview: How should you answer "What is your biggest weakness?" honestly without hurting your chances?',
      shortAnswer:
        'Name a real non-fatal growth area, explain concrete habits you already built to improve it, and show positive recent progress.',
      explanation:
        'Clichés like "I\'m a perfectionist" sound fake. Mentioning something genuine—like initially over-engineering small tasks or rushing spoken demos—paired with clear improvement steps shows self-awareness.',
      tip: 'Keep the ratio 20% weakness, 80% what actions you take today to handle it.',
    },
  ],
  'system-design-think-aloud': [
    {
      id: 'iq-en-think-aloud',
      level: 'Must-Know',
      question: 'Tech Interview Habit: Why should you speak while coding or designing instead of working silently?',
      shortAnswer:
        'Thinking aloud ("First I\'ll check edge cases... next I\'ll optimize from O(N²) to O(N)...") turns a test into a collaborative discussion and lets interviewers guide you early.',
      explanation:
        'Silent coding hides your engineering judgment and prevents interviewers from catching wrong assumptions until time runs out.',
      tip: 'Use check-in phrases: "Does this data structure look good before I implement?"',
    },
  ],
};
