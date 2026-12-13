export const ENGLISH_SPEAKING_COURSE = {
  id: 'english-speaking-course',
  title: 'Course 3: Practical English Speaking & Fluency',
  subtitle: '6-Module Conversational Fluency, Tech Meetings, Presentations & Interviews',
  category: 'english',
  difficulty: 'Beginner to Fluent',
  icon: 'volume',
  coverImage: '/images/english-speaking.svg',
  estimatedMinutes: 175,
  outcomes: [
    'Think and speak in natural English phrase chunks with crisp pacing and pronunciation',
    'Frame everyday tenses, prepositions, modals, and pause bridges without hesitation',
    'Lead daily standups, client calls, live product demos, and tough Q&A sessions',
    'Deliver confident "Tell me about yourself", STAR stories, and coding think-alouds',
  ],
  description:
    'Master spoken English across 6 structured modules and 18 practical lessons: Natural Thinking, Grammar Framing, Team Updates, Presentations & Demos, Networking & Negotiation, and Interviews.',
  modules: [
    {
      title: 'Module 1: Thinking & Speaking Naturally',
      lessonIds: [
        'stop-translating-english',
        'everyday-conversations',
        'pronunciation-stress-pacing',
      ],
    },
    {
      title: 'Module 2: Sentence Framing & Fluency Bridges',
      lessonIds: [
        'tense-timeline-mastery',
        'connectors-fillers',
        'prepositions-questions-framing',
      ],
    },
    {
      title: 'Module 3: Workplace & Team Communication',
      lessonIds: [
        'daily-standup-updates',
        'asking-clarifying-questions',
        'slack-email-to-spoken',
      ],
    },
    {
      title: 'Module 4: Presentations, Demos & Explanations',
      lessonIds: [
        'live-product-demos',
        'explaining-complex-ideas',
        'handling-qa-pushback',
      ],
    },
    {
      title: 'Module 5: Calls, Networking & Negotiation',
      lessonIds: [
        'phone-video-call-etiquette',
        'networking-coffee-chats',
        'negotiation-salary-timelines',
      ],
    },
    {
      title: 'Module 6: Job Interviews & Confidence',
      lessonIds: [
        'tell-me-about-yourself',
        'star-storytelling-fluency',
        'system-design-think-aloud',
      ],
    },
  ],
  lessons: [
    {
      id: 'stop-translating-english',
      title: 'Stop Translating — Speak in Phrase Chunks',
      duration: '10 min',
      xp: 45,
      summary:
        'Break the habit of translating Hindi sentences word-by-word and start speaking ready-to-use natural phrase chunks.',
      steps: [
        {
          id: 'step-1',
          title: 'Why Word-by-Word Translation Slows You Down',
          body: 'When you construct sentences word-by-word in your head, grammar feels stressful and pauses grow long. Fluent speakers memorize ==high-frequency phrase chunks== ("I\'m looking forward to...", "Could you please share...") and fill in the ending naturally.',
          highlights: [
            '==Avoid:== "Myself Sohan" -> ==Say:== "I\'m Sohan" or "My name is Sohan."',
            '==Avoid:== "Please revert back" -> ==Say:== "Please get back to me."',
            '==Avoid:== "I am having a doubt" -> ==Say:== "I have a quick question."',
          ],
          image: '/images/diagrams/sentence-framing.svg',
          imageCaption: 'Use ready phrase chunks + time anchor + pause bridges instead of translating single words.',
          diagramId: 'english-thinking-flow',
          example:
            '==Shadowing Drill:== Press "Listen to Lesson" above and repeat these 3 chunks aloud right after the voice: "Just to clarify...", "From my perspective...", "Let me double-check and get back to you."',
          callout:
            'Clarity beats complex vocabulary every time—short 10–14 word sentences sound far more confident than long tangled ones.',
          speechText:
            'Repeat these natural phrases aloud. I have a quick question. Could you please get back to me by tomorrow? Let me double-check and share an update.',
          quiz: {
            question: 'How should you naturally ask someone to reply later without saying "Please revert back"?',
            options: [
              'Please get back to me when you have an update.',
              'Kindly do the needful and revert back soon.',
              'Revert back fast to my mail.',
              'Back revert me tomorrow.',
            ],
            correctIndex: 0,
            explanation:
              '"Please get back to me" is crisp, natural global English — "revert back" is redundant ("revert" already means return).',
          },
        },
        {
          id: 'step-2',
          title: 'Quick Check: Natural Everyday Phrasing',
          body: 'Pick the most natural spoken English option for a professional introduction.',
          quiz: {
            question: 'Which opening sounds most natural and professional when introducing yourself on a call?',
            options: [
              'Hi everyone, I\'m Priya, and I work on backend APIs.',
              'Hi all, myself Priya from backend team.',
              'Hello, I am Priya and doing the work in backend.',
              'Good morning, myself is Priya here.',
            ],
            correctIndex: 0,
            explanation:
              'Never use "Myself [Name]". Always use "I\'m [Name]" or "My name is [Name]" followed by a simple present-tense action.',
          },
        },
      ],
    },
    {
      id: 'everyday-conversations',
      title: 'Small Talk, Requests & Everyday Scenarios',
      duration: '10 min',
      xp: 45,
      summary:
        'Practice polite requests, cafe/shopping exchanges, phone calls, and easy small talk without awkward silence.',
      steps: [
        {
          id: 'step-1',
          title: 'Polite Framing Over Direct Commands',
          body: 'In everyday English, adding ==Could you...==, ==Would you mind...==, or ==Could I get...== turns blunt demands into warm, fluent conversations. Pair answers with one short follow-up question to keep conversations flowing naturally.',
          highlights: [
            '==Cafe / Order:== "Could I get a medium iced coffee, please?"',
            '==Asking Help:== "Excuse me, could you point me toward the metro exit?"',
            '==Small Talk:== "How has your week been going so far?"',
          ],
          example:
            '==Coffee Shop Roleplay:== Barista: "How\'s it going today?" -> You: "Doing great, thanks! How about you? Could I grab a cold coffee with less sugar, please?"',
          callout:
            'Adding "please", "thanks so much", and "I appreciate it" immediately boosts warmth and tone.',
          speechText:
            'Practice aloud: Doing great, thanks! How about you? Could I grab a coffee, please? Would you mind repeating that one more time?',
        },
        {
          id: 'step-2',
          title: 'Quick Check: Polite Requests',
          body: 'Choose the warmest, most natural phrasing for asking a colleague for a file.',
          quiz: {
            question: 'Which request sounds polite and professional without sounding overly stiff?',
            options: [
              'Hey Sam, could you share the slides when you get a minute? Thanks!',
              'Sam, send me slides right now.',
              'Kindly do the needful and revert with slides.',
              'You give me those slides fast.',
            ],
            correctIndex: 0,
            explanation:
              '"Could you share... when you get a minute? Thanks!" is friendly, clear, and widely used in modern workplaces.',
          },
        },
      ],
    },
    {
      id: 'pronunciation-stress-pacing',
      title: 'Clarity, Word Stress & Natural Pacing',
      duration: '9 min',
      xp: 45,
      summary:
        'Sound effortlessly clear on international calls by mastering word stress, crisp endings, and calm pacing.',
      steps: [
        {
          id: 'step-1',
          title: 'Clarity Comes From Pacing & Endings, Not Accent Copying',
          body: 'You do not need a fake foreign accent to sound fluent. Global listeners rely on ==word stress== (emphasizing key nouns/verbs), ==clear word endings== (-ed, -s, -t), and slowing down by ~10% on technical terms.',
          highlights: [
            '==Word Endings Matter:== Pronounce the final sound clearly in "worked", "models", "checked", and "project".',
            '==V vs W Quick Check:== Gentle upper-teeth touch on lip for V ("very", "video"); rounded lips for W ("water", "work").',
            '==Stress Key Words:== "We deployed the FIX this MORNing" instead of flat monotone speed.',
          ],
          example:
            '==Daily 3-Minute Mirror Drill:== Read two paragraphs from a tech doc at 0.9x speed, deliberately finishing every "-s" and "-ed" ending cleanly.',
          callout:
            'International teams prefer crisp, slightly slower speech 100% of the time over rushed fast speech.',
          speechText:
            'Speak slowly and clearly. We checked all edge cases, fixed two latency bugs, and deployed the service smoothly this morning.',
        },
        {
          id: 'step-2',
          title: 'Quick Check: Speaking Clearly on Calls',
          body: 'Verify what improves comprehension most on global calls.',
          quiz: {
            question: 'What improves listener comprehension most during an international English video call?',
            options: [
              'Steady pacing, emphasizing key content words, and finishing word endings clearly',
              'Speaking as fast as possible to hide hesitation',
              'Using rare 18th-century literary words',
              'Mumbling technical abbreviations softly',
            ],
            correctIndex: 0,
            explanation:
              'Steady rhythm, clear key-word stress, and crisp word endings make your English immediately easy to follow.',
          },
        },
      ],
    },
    {
      id: 'tense-timeline-mastery',
      title: 'Practical Tenses for Real Conversations',
      duration: '11 min',
      xp: 50,
      summary:
        'Master the 4 everyday tenses you need 90% of the time without getting stuck memorizing complex grammar tables.',
      steps: [
        {
          id: 'step-1',
          title: 'The 4 High-Impact Speaking Tenses',
          body: 'Nearly all daily & office conversations rely on just four clear time anchors: ==Present Simple== (routines/facts), ==Present Continuous== (happening now), ==Past Simple== (finished events with "yesterday/last week"), and ==Going to / Will== (plans).',
          highlights: [
            '==Routine (Present Simple):== "I work on React apps" (NOT "I am working" for permanent jobs).',
            '==Right Now (Present Continuous):== "I\'m fixing the login bug right now."',
            '==Finished Past (Past Simple):== "Yesterday, I deployed the update" (always use Past V2 after "yesterday/ago").',
            '==Recently Connected (Present Perfect):== "I\'ve already finished testing."',
          ],
          example:
            '==Common Mistake Fix:== Instead of "Yesterday I didn\'t went to office", remember did + base verb V1 -> "Yesterday I didn\'t go to the office."',
          callout:
            'Rule to remember forever: After "did" or "didn\'t", ALWAYS use the base verb (did go, didn\'t see, did finish).',
          speechText:
            'Listen and repeat: I work as a software developer. Right now, I am testing a new feature. Yesterday, I fixed a bug, and I did not skip unit tests.',
          quiz: {
            question: 'Which sentence correctly describes a permanent job vs a task happening right now?',
            options: [
              'I work as a data analyst, and right now I am preparing the Q4 dashboard.',
              'I am working as a data analyst daily, and right now I prepare the dashboard.',
              'Yesterday I am working as a data analyst.',
              'I works as a data analyst every day.',
            ],
            correctIndex: 0,
            explanation:
              'Use Present Simple ("I work...") for permanent roles and Present Continuous ("I am preparing...") for actions happening right now.',
          },
        },
        {
          id: 'step-2',
          title: 'Quick Check: Did + Base Verb Rule',
          body: 'Test the most common spoken past-tense correction.',
          quiz: {
            question: 'Which sentence uses correct everyday spoken grammar?',
            options: [
              'I didn\'t receive your email yesterday.',
              'I didn\'t received your email yesterday.',
              'Yesterday I am not receiving your email.',
              'I wasn\'t receive your email yesterday.',
            ],
            correctIndex: 0,
            explanation:
              '"didn\'t" already carries the past tense, so the main verb stays in base form ("receive", not "received").',
          },
        },
      ],
    },
    {
      id: 'connectors-fillers',
      title: 'Speaking Smoothly Without "Um" and "Uh"',
      duration: '9 min',
      xp: 45,
      summary:
        'Replace nervous filler sounds with clean pauses and structured transition bridges so you sound calm and authoritative.',
      steps: [
        {
          id: 'step-1',
          title: 'Pause With Silence + Bridge Phrases',
          body: 'Speaking too fast causes stumbling. A ==1-second silent pause== actually makes you sound thoughtful and confident. When you need thinking time, use clean conversational bridges like ==To be honest...==, ==Here\'s the key point...==, or ==For example...==',
          highlights: [
            '==Add an Example:== "To give you a quick example..."',
            '==Clarify:== "What I mean by that is..."',
            '==Buy 2 Seconds Calmly:== "That\'s a great question—let me break that down."',
          ],
          example:
            '==Compare:== "Um, yeah, like basically the API was slow because um..." -> "The API latency spiked recently. To explain why, our database query lacked an index."',
          callout:
            'Practice finishing sentences downward in pitch instead of trailing off—it signals certainty.',
          speechText:
            'That is a great question. Let me break that down into two quick points. First, speed matters. Second, clarity builds trust.',
        },
        {
          id: 'step-2',
          title: 'Quick Check: Confident Thinking Bridges',
          body: 'Choose the strongest phrase when you need a moment to organize your answer.',
          quiz: {
            question: 'Which phrase buys thinking time professionally during a meeting or interview?',
            options: [
              'That\'s a great question — let me walk you through two points.',
              'Uh uh wait, actually I don\'t know anything about this.',
              'Stop asking hard questions please.',
              'Like basically um what do you mean?',
            ],
            correctIndex: 0,
            explanation:
              'Acknowledging the question calmly and structuring "two points" buys clear thinking time and signals composure.',
          },
        },
      ],
    },
    {
      id: 'prepositions-questions-framing',
      title: 'Prepositions, Modals & Framing Questions',
      duration: '10 min',
      xp: 50,
      summary:
        'Eliminate common IN/ON/AT slip-ups and ask crisp direct vs polite indirect questions effortlessly.',
      steps: [
        {
          id: 'step-1',
          title: 'Quick Shortcuts for IN / ON / AT & Questions',
          body: 'Remember the ==AT (exact point) -> ON (day/surface) -> IN (month/year/area)== triangle. For spoken questions, keep word order natural: "Could you tell me ==where the file is?==" (NOT "...where is the file?" inside an indirect question!).',
          highlights: [
            '==Time Pyramid:== at 5:30 PM -> on Monday / on May 4th -> in 2026 / in July.',
            '==Indirect Question Order:== "Do you know when the call starts?" (NOT "when does the call start").',
            '==Modal Nuance:== "Could you" (polite request) · "Should we" (suggestion) · "Would you prefer" (options).',
          ],
          example:
            '==Swap Fix:== "Discuss about the bug" -> "Discuss the bug" (no "about" after discuss!). Similarly, "Reply me" -> "Reply to me".',
          callout:
            'Five quick fixes that level up spoken English instantly: discuss (no about), explain to me, reply to me, listen to me, tell me (no to).',
          speechText:
            'Let us meet at 4 PM on Thursday. Could you tell me when the deployment finishes? Let us discuss the rollout plan together.',
        },
        {
          id: 'step-2',
          title: 'Quick Check: Prepositions & Question Order',
          body: 'Catch two of the most frequent spoken preposition mistakes.',
          quiz: {
            question: 'Which sentence is completely natural and grammatically clean?',
            options: [
              'Let\'s discuss the new architecture on Friday at 3 PM.',
              'Let\'s discuss about the new architecture in Friday on 3 PM.',
              'Could you tell me where is the staging server?',
              'Please explain me how does it works.',
            ],
            correctIndex: 0,
            explanation:
              'Use "discuss [topic]" without "about", "on" for days of the week, and "at" for exact clock times.',
          },
        },
      ],
    },
    {
      id: 'daily-standup-updates',
      title: 'Daily Standups, Status Updates & Meetings',
      duration: '11 min',
      xp: 55,
      summary:
        'Deliver crisp 30-second standup updates, raise blockers early, and disagree politely in team discussions.',
      steps: [
        {
          id: 'step-1',
          title: 'The 30-Second Yesterday / Today / Blocker Formula',
          body: 'Great workplace speakers keep updates tight and action-oriented: ==1) What I finished yesterday==, ==2) What I\'m focusing on today==, and ==3) Any blocker or help needed==. When disagreeing, validate first: "I see your point, and I\'d also consider..."',
          highlights: [
            '==Standup Opener:== "Yesterday I completed the checkout API; today I\'m writing integration tests."',
            '==Raising a Blocker:== "I\'m currently blocked on staging access — could someone help unblock me?"',
            '==Polite Disagreement:== "That\'s one solid approach; another option we could look at is..."',
          ],
          example:
            '==Handling Delays:== Instead of hiding a slip, say early: "Quick heads-up: the payment test took longer than expected, so I\'ll have the PR ready by 4 PM instead of noon."',
          callout:
            'Proactive communication ("early heads-up") builds far more trust than waiting until a deadline passes.',
          speechText:
            'Good morning everyone. Yesterday I wrapped up the authentication refactor. Today I am testing mobile layouts. No blockers right now, and I will share a demo by 4 PM.',
        },
        {
          id: 'step-2',
          title: 'Quick Check: Polite Meeting Disagreement',
          body: 'Select the most collaborative way to push back on a design decision.',
          quiz: {
            question: 'How should you disagree politely with a teammate\'s technical suggestion?',
            options: [
              'I see why that works for small traffic, though for scale I\'m slightly concerned about latency — could we compare Option B?',
              'No, your approach makes zero sense at all.',
              'Stay completely silent and complain after the meeting.',
              'You are wrong, listen only to me.',
            ],
            correctIndex: 0,
            explanation:
              'Validating their reasoning first ("I see why that works...") and focusing on objective impact ("latency") keeps discussions constructive.',
          },
        },
      ],
    },
    {
      id: 'asking-clarifying-questions',
      title: 'Clarifying Requirements & Fast Speakers',
      duration: '10 min',
      xp: 50,
      summary:
        'Ask clear questions without hesitation when someone speaks fast, and confirm tasks accurately every time.',
      steps: [
        {
          id: 'step-1',
          title: 'Clarifying Without Saying Just "What?"',
          body: 'On global calls, everyone misses words occasionally. Never freeze in silence—use natural clarifying lines like ==Sorry, could you repeat that last part?== or summarize back: ==Just to make sure we\'re aligned, you\'d like me to...==',
          highlights: [
            '==Audio / Speed Check:== "You broke up for a second there — could you repeat that?"',
            '==Confirm Understanding:== "So if I understand correctly, priority one is fixing mobile checkout, right?"',
            '==Closing a Call:== "Thanks for walking me through that — I\'ll summarize the action items in Slack."',
          ],
          example:
            '==Client Requirement Check:== "Before I start building, just to confirm: should the PDF export include quiz answers or only study summaries?"',
          callout:
            'Paraphrasing requirements in your own words proves confidence and saves days of rework.',
          speechText:
            'Just to make sure I understood correctly, we want to launch the mobile update by Friday, right? Thanks for clarifying that.',
        },
        {
          id: 'step-2',
          title: 'Quick Check: Call Clarity',
          body: 'Verify the best response when audio cuts out on a Zoom/Meet call.',
          quiz: {
            question: 'What should you say if a client\'s voice cuts out or they speak too quickly?',
            options: [
              'Sorry, the audio cut out briefly — could you please repeat that last point?',
              'Pretend you understood and build the wrong feature.',
              'Wait silently until the call ends.',
              'Say "What?" loudly.',
            ],
            correctIndex: 0,
            explanation:
              'Polite, direct clarification ("could you repeat that last point?") is completely normal on international calls.',
          },
        },
      ],
    },
    {
      id: 'slack-email-to-spoken',
      title: 'Executive TL;DR & Saying "No" Professionally',
      duration: '9 min',
      xp: 45,
      summary:
        'Lead with the bottom line first in leadership updates and decline extra scope without sounding negative.',
      steps: [
        {
          id: 'step-1',
          title: 'Bottom-Line-Up-Front (BLUF) & Diplomatic Pushback',
          body: 'Busy managers want the ==headline first==, details second ("Bottom line: we\'re on track for Friday, with one dependency on design."). When pushing back on unrealistic work, frame it around ==trade-offs== instead of a flat refusal.',
          highlights: [
            '==BLUF Pattern:== Result/Status first -> 2 bullet reasons -> Clear next ask.',
            '==Diplomatic "No":== "I\'d love to help with X; right now Y is due at 5 PM—which priority should come first?"',
            '==Handing Off:== "Here\'s the current status, what\'s tested, and the one open item remaining."',
          ],
          example:
            '==Compare:== Instead of "No, I can\'t do it today", say: "To ship the payment fix safely by 5 PM, I\'ll need to pick up the dashboard tweak tomorrow morning—does that work for you?"',
          callout:
            'Framing pushback as a priority choice turns confrontation into shared problem-solving.',
          speechText:
            'Quick headline: the API migration is green and ready for QA. To keep Friday\'s launch safe, let us defer the extra theme tweak to Monday. Does that priority order sound good?',
        },
        {
          id: 'step-2',
          title: 'Quick Check: Diplomatic Pushback',
          body: 'Pick the clearest way to protect focus on a tight deadline.',
          quiz: {
            question: 'How should you respond when asked to take an urgent extra task during a critical sprint?',
            options: [
              'Share the trade-off clearly: confirm which task should be prioritized first and propose a realistic time for the second.',
              'Say "Yes" to everything and miss both deadlines silently.',
              'Reply with a one-word "Impossible."',
              'Ignore the message for two days.',
            ],
            correctIndex: 0,
            explanation:
              'Surfacing priorities transparently helps managers make informed trade-offs while protecting delivery quality.',
          },
        },
      ],
    },
    {
      id: 'live-product-demos',
      title: 'Running Smooth Live Product & Code Demos',
      duration: '10 min',
      xp: 50,
      summary:
        'Keep listeners hooked during screen-share demos using crisp signposting and calm recovery if something glitches.',
      steps: [
        {
          id: 'step-1',
          title: 'Signposting While Screen-Sharing',
          body: 'Don\'t just click silently across tabs during a demo. Narrate ==why== before you click: 1) State the user problem, 2) Show the flow ("Watch what happens when I click..."), and 3) Highlight the benefit.',
          highlights: [
            '==Opener:== "Today I\'m going to show how learners save 5 minutes using the new Final Quiz flow."',
            '==Guiding Eyes:== "Notice here on the left sidebar—each module tracks both lessons and question count."',
            '==Demo Bug Recovery:== "Looks like staging cached an old response—let me refresh once or show our backup recording."',
          ],
          example:
            '==Screen-Share Pacing:== Pause 1 second after switching screens so remote viewers\' eyes catch up before you explain.',
          callout:
            'Always close unrelated tabs and zoom your browser to 110%–125% before hitting Share Screen.',
          speechText:
            'Let me share my screen and walk you through three improvements. First, notice how the sidebar stays pinned while modules scroll. Next, watch what happens when we click a diagram.',
        },
        {
          id: 'step-2',
          title: 'Quick Check: Live Demo Recovery',
          body: 'Verify the calmest response if a button fails during a live demo.',
          quiz: {
            question: 'If a live demo throws an unexpected error mid-presentation, what keeps the room confident?',
            options: [
              'Acknowledge it calmly in one sentence ("Looks like staging hiccupped—let me show the fallback view") and keep moving forward',
              'Panic and apologize ten times while debugging CSS live for 8 minutes',
              'End the Zoom call immediately without saying goodbye',
              'Blame the audience for asking questions',
            ],
            correctIndex: 0,
            explanation:
              'A brief, composed pivot keeps momentum and shows seniority under pressure.',
          },
        },
      ],
    },
    {
      id: 'explaining-complex-ideas',
      title: 'Explaining Technical Ideas to Non-Tech Teams',
      duration: '10 min',
      xp: 50,
      summary:
        'Translate technical jargon like APIs, caching, and latency into clear business impact using everyday analogies.',
      steps: [
        {
          id: 'step-1',
          title: 'Analogy -> Business Impact -> Trade-Off',
          body: 'Executives and PMs rarely need implementation minutiae—they need ==why it matters==. Open with a 1-sentence everyday analogy, state the measurable user/cost impact, and summarize the option trade-off clearly.',
          highlights: [
            '==Jargon:== "We added Redis caching to reduce DB O(N) scans."',
            '==Clear Version:== "Think of a cache like keeping top files on your desk instead of walking to the archive room—pages now load 5x faster."',
            '==Trade-Off Line:== "Option A ships in 2 days; Option B takes 2 weeks but cuts cloud cost in half."',
          ],
          example:
            '==Explaining RAG Simply:== "Instead of forcing the AI to memorize our changing policy PDFs, we attach a live search step so it reads the exact handbook page before answering."',
          callout:
            'Ask "Does that level of detail work, or would you like to dive deeper?" to match your audience effortlessly.',
          speechText:
            'Think of semantic caching like keeping frequently asked answers on a sticky note on your desk instead of recalculating from scratch every single time.',
        },
        {
          id: 'step-2',
          title: 'Quick Check: Stakeholder Framing',
          body: 'Pick the clearest explanation for a product manager.',
          quiz: {
            question: 'Which explanation best communicates database indexing to a non-technical stakeholder?',
            options: [
              'It works like a book index so search jumps straight to the right page—cutting customer wait time from 2 seconds to 50ms.',
              'We balanced B+ tree leaf page fan-out factors across clustered heap tuples.',
              'It is just magic SQL optimization, do not worry about it.',
              'We multiplied matrices until RAM overflowed.',
            ],
            correctIndex: 0,
            explanation:
              'Pairing a familiar analogy ("book index") with user-facing speed gains ("2s to 50ms") makes technical work immediately persuasive.',
          },
        },
      ],
    },
    {
      id: 'handling-qa-pushback',
      title: 'Handling Tough Q&A & Saying "I\'ll Check"',
      duration: '9 min',
      xp: 45,
      summary:
        'Answer challenging stakeholder questions gracefully without bluffing or getting defensive.',
      steps: [
        {
          id: 'step-1',
          title: 'Never Bluff — Bridge to What You Know & Follow Up',
          body: 'Guessing a number in front of leadership destroys credibility fast. If you don\'t know an exact stat, stay poised: ==validate the question, share what you DO know, and commit to a specific follow-up time==.',
          highlights: [
            '==Poised Follow-Up:== "I don\'t have the exact Q3 latency figure in front of me—I\'ll pull it from logs and share by 3 PM today."',
            '==Defusing Aggressive Pushback:== "Good challenge—here\'s the constraint we designed around..."',
            '==Confirming Resolution:== "Does that answer your concern, or should we explore edge cases too?"',
          ],
          example:
            '==Staying Calm:== "That\'s a fair point about mobile data cost. Right now images are compressed to ~90 KB, and I\'ll benchmark 3G load times this afternoon."',
          callout:
            'Saying "I\'ll verify the exact number and follow up today" signals maturity and honesty.',
          speechText:
            'That is a fair question. I do not want to guess the exact cost number off the top of my head, so I will pull the billing logs right after this meeting and message you by 4 PM.',
        },
        {
          id: 'step-2',
          title: 'Quick Check: Honest Q&A Handling',
          body: 'Identify the highest-trust way to answer an unexpected question.',
          quiz: {
            question: 'What should you do when asked for a specific metric during a presentation that you don\'t have handy?',
            options: [
              'State clearly that you\'ll verify the exact metric right after the call and share a concrete follow-up time',
              'Make up an approximate percentage confidently and hope nobody checks',
              'Change the subject awkwardly without answering',
              'Say "Why are you asking me that?"',
            ],
            correctIndex: 0,
            explanation:
              'Honesty backed by a prompt, time-boxed follow-up protects long-term trust far better than guessing.',
          },
        },
      ],
    },
    {
      id: 'phone-video-call-etiquette',
      title: 'Video Call Openings, Interrupting & Wrap-Ups',
      duration: '9 min',
      xp: 45,
      summary:
        'Navigate virtual meetings smoothly—join gracefully, jump into active discussions politely, and wrap up clearly.',
      steps: [
        {
          id: 'step-1',
          title: 'Turn-Taking on Remote Calls',
          body: 'Because Zoom/Meet audio lags slightly, jumping into a busy conversation needs gentle verbal signals: =="Sorry to jump in—quick point on that..."== or =="Building on what Alex just said..."== Always end calls by naming owners and dates.',
          highlights: [
            '==Joining 2 Mins Late:== "Hi everyone, sorry I\'m jumping in a couple minutes late—please go ahead."',
            '==Polite Interjection:== "Quick thought before we move on from API security..."',
            '==Clean Close:== "Great chat! To recap: I\'ll send the PR today, and Maya reviews tomorrow. Sound good?"',
          ],
          example:
            '==Never Freeze Over Cross-Talk:== If two people talk at once, smile and say: "Oh sorry, go ahead!" — then jump in cleanly once they finish.',
          callout:
            '"Building on what [Name] mentioned..." makes teammates feel heard while positioning your idea constructively.',
          speechText:
            'Building on what Priya just mentioned, I can test the fallback route this afternoon. Before we wrap up, does everyone agree on Thursday for the release?',
        },
        {
          id: 'step-2',
          title: 'Quick Check: Entering a Group Discussion',
          body: 'Pick the smoothest phrase to contribute during an active group call.',
          quiz: {
            question: 'Which phrase lets you enter a fast-moving group discussion politely?',
            options: [
              'Building on what Sara just said, could I add one quick point on caching?',
              'Everyone stop talking, it is my turn now.',
              'Type "HELLO??" in all caps in chat.',
              'Stay muted for the whole 45-minute call even when you have the answer.',
            ],
            correctIndex: 0,
            explanation:
              'Referencing the previous speaker ("Building on what Sara said...") transitions attention to you smoothly and respectfully.',
          },
        },
      ],
    },
    {
      id: 'networking-coffee-chats',
      title: 'Networking Events & 1-on-1 Coffee Chats',
      duration: '9 min',
      xp: 45,
      summary:
        'Start authentic conversations with seniors, mentors, or peers using genuine curiosity questions instead of stiff scripts.',
      steps: [
        {
          id: 'step-1',
          title: 'Openers, Curious Questions & Graceful Exits',
          body: 'Good networking feels like a friendly conversation, not begging for a job. Ask open-ended questions starting with ==What== or ==How== ("What\'s been the most interesting challenge on your team lately?") and close politely when wrapping up.',
          highlights: [
            '==Event Opener:== "Hi! I\'m Rohan—what brought you to this AI meetup today?"',
            '==Mentor Chat:== "If you were starting in GenAI engineering today, what would you focus on first?"',
            '==Graceful Exit:== "It was awesome chatting—I\'m going to grab some coffee before the next talk, let\'s connect on LinkedIn!"',
          ],
          example:
            '==Thank-You Follow-Up:== "Thanks for taking 15 minutes today! Your point about evaluating RAG pipelines really helped clarify our roadmap."',
          callout:
            'Listening actively and remembering one detail to mention in your follow-up note sets you apart immediately.',
          speechText:
            'Hi, great to meet you! What has been the most exciting project your team shipped recently? Thanks so much for sharing your perspective—I really appreciate your time.',
        },
        {
          id: 'step-2',
          title: 'Quick Check: Informational Coffee Chats',
          body: 'Select the strongest question for a 15-minute mentor chat.',
          quiz: {
            question: 'Which question sparks the most insightful conversation in a 15-minute coffee chat with a senior engineer?',
            options: [
              'What surprised you most when moving your AI prototype into real production traffic?',
              'Can you give me a job referral right now before knowing my name?',
              'Do you like computers? Yes or no?',
              'How much money does your company make per second?',
            ],
            correctIndex: 0,
            explanation:
              'Open-ended "What surprised you..." questions invite memorable stories and practical advice.',
          },
        },
      ],
    },
    {
      id: 'negotiation-salary-timelines',
      title: 'Negotiating Deadlines, Scope & Offers Calmly',
      duration: '10 min',
      xp: 55,
      summary:
        'Discuss project timelines, scope changes, and compensation packages confidently using collaborative market-anchored language.',
      steps: [
        {
          id: 'step-1',
          title: 'Collaborative Anchoring ("We / Us" Framing)',
          body: 'Great negotiators never issue ultimatums—they anchor on shared value and clear ranges. Whether negotiating a deadline or a job offer, stay warm, grateful, and concrete: =="I\'m really excited about joining—based on my skills and market range, could we explore..."==',
          highlights: [
            '==Timeline Scope Swap:== "We can hit Tuesday if we scope Phase 1 to login + dashboard, and ship analytics Friday."',
            '==Never Name First Number Unprepared:== "I\'d love to learn the budgeted range for this role first, and share what aligns with my experience."',
            '==Countering Calmly:== "Thank you for the offer! Given my recent RAG & React production work, is there flexibility toward X?"',
          ],
          example:
            '==Offer Response Script:== "Thank you so much—I genuinely enjoyed meeting the team. Looking at the full package, if we could bring base compensation closer to [Target], I\'d be thrilled to sign right away."',
          callout:
            'Always negotiate after you receive a written/clear offer and keep your tone enthusiastic, calm, and appreciative.',
          speechText:
            'Thank you so much for extending this offer. I am genuinely excited to join the team. Based on my project track record and market benchmarks, is there room to move closer to my target range?',
          quiz: {
            question: 'If a manager asks for an impossible Friday deadline on a 2-week task, what should you say?',
            options: [
              'To hit Friday reliably, we can ship the core workflow first and deliver Phase 2 analytics on Wednesday — does that trade-off work?',
              'Just say yes and stay silent until Friday 6 PM when it breaks.',
              'Say "No way, you do not understand coding."',
              'Stop replying to Slack messages for two days.',
            ],
            correctIndex: 0,
            explanation:
              'Offering scoped alternatives preserves delivery quality while sounding constructive and solution-oriented.',
          },
        },
        {
          id: 'step-2',
          title: 'Quick Check: Offer Negotiation Tone',
          body: 'Verify the most effective phrasing when negotiating compensation.',
          quiz: {
            question: 'Which approach works best when negotiating an initial job offer?',
            options: [
              'Express enthusiasm for the role/team first, cite relevant skills/market range, and politely ask if there is flexibility',
              'Threaten to walk away angrily in the first 10 seconds',
              'Accept instantly without asking even if key terms differ',
              'Compare yourself negatively to other candidates',
            ],
            correctIndex: 0,
            explanation:
              'Combining clear enthusiasm with calm, value-based reasoning makes recruiters eager to advocate for a better package.',
          },
        },
      ],
    },
    {
      id: 'tell-me-about-yourself',
      title: '"Tell Me About Yourself" (Present-Past-Future)',
      duration: '12 min',
      xp: 60,
      summary:
        'Structure a crisp, non-robotic 60-second introduction using the Present -> Past -> Future formula.',
      steps: [
        {
          id: 'step-1',
          title: 'The 60-Second Present-Past-Future Pitch',
          body: 'Never recite your entire resume chronologically from school onward. Use the ==Present -> Past -> Future== structure: start with what you do today, add 1–2 past achievements with metrics, and connect why you are excited about this exact role.',
          highlights: [
            '==Present (15s):== "I\'m a full-stack / AI engineer focused on React and Python apps."',
            '==Past (30s):== "Recently I built an interactive learning platform with RAG pipelines and reduced query latency by 40%."',
            '==Future (15s):== "Now I\'m looking to bring that product + AI engineering experience to your team."',
          ],
          example:
            '==Fresher Variation:== "I\'m a final-year CS student specializing in AI systems. Over the past 6 months I built two end-to-end projects using Python, FastAPI, and React, and I\'m excited to contribute to a fast-moving product team."',
          callout:
            'Speak at a steady conversational pace—60 to 75 seconds is the sweet spot before interviewers tune out.',
          speechText:
            'Hi, thanks for having me. Currently, I build interactive web and AI applications using React and Python. Recently, I designed a RAG search workflow that improved retrieval accuracy and cut response latency. Next, I am excited to join a team where I can ship reliable user-facing AI features.',
        },
        {
          id: 'step-2',
          title: 'Quick Check: Self-Introduction Focus',
          body: 'Verify what makes an introduction engaging.',
          quiz: {
            question: 'What is the ideal structure and length for answering "Tell me about yourself"?',
            options: [
              '60–75 seconds following Present -> Past highlights -> Future fit for the role',
              'Reading every line of your resume from primary school for 6 minutes',
              'Saying only your name and waiting in silence',
              'Reciting definitions from a dictionary',
            ],
            correctIndex: 0,
            explanation:
              'Present -> Past -> Future keeps your story relevant, crisp, and tailored to why the interviewer should hire you.',
          },
        },
      ],
    },
    {
      id: 'star-storytelling-fluency',
      title: 'Confident Behavioral Answers with STAR',
      duration: '12 min',
      xp: 60,
      summary:
        'Turn real project challenges, bugs, and teamwork stories into compelling spoken answers using Situation, Task, Action, Result.',
      steps: [
        {
          id: 'step-1',
          title: 'Structuring Project & Conflict Stories Clearly',
          body: 'When interviewers ask "Tell me about a time you solved a tough bug or conflict", rambling loses clarity. Follow ==STAR==: spend ~15% on ==Situation==, ~15% on ==Task==, ~50% on YOUR ==Action== ("I profiled...", "I proposed..."), and ~20% on measurable ==Result==.',
          image: '/images/diagrams/star-framework.svg',
          imageCaption: 'Balance your spoken story: brief Situation/Task, detailed personal Actions ("I"), and measurable Results.',
          diagramId: 'star-interview-flow',
          example:
            '==Spoken Action Phrasing:== Instead of "We fixed it", highlight ownership clearly: "I added an index on created_at, benchmarked the query plan, and cut checkout load time from 1.8s down to 120ms."',
          callout:
            'Prepare 3 versatile STAR stories before any interview: 1) Hard technical fix, 2) Tight deadline, 3) Team disagreement.',
          speechText:
            'Last quarter, our mobile checkout page started timing out during peak traffic. My task was to diagnose and fix the bottleneck before Friday. I traced the slow SQL query, rewrote it cleanly, and cut response time from nearly two seconds to under 150 milliseconds.',
        },
        {
          id: 'step-2',
          title: 'Quick Check: STAR Ownership',
          body: 'Check which part of a STAR answer carries the highest weight with interviewers.',
          quiz: {
            question: 'Which section of a STAR behavioral answer should receive the most detail (~50% of your time)?',
            options: [
              'Action — the specific decisions, steps, and trade-offs YOU personally executed',
              'Background history of the company before you joined',
              'Only stating the problem without explaining the fix',
              'Repeating "we did everything" with zero personal details',
            ],
            correctIndex: 0,
            explanation:
              'Interviewers evaluate YOUR problem-solving ownership, so focus ~50% on your concrete Actions and finish with quantifiable Results.',
          },
        },
      ],
    },
    {
      id: 'system-design-think-aloud',
      title: 'Thinking Aloud in Coding & System Interviews',
      duration: '11 min',
      xp: 60,
      summary:
        'Never code in awkward silence—narrate constraints, brute-force vs optimal trade-offs, and test cases clearly.',
      steps: [
        {
          id: 'step-1',
          title: 'Turn Technical Interviews Into Collaborative Conversations',
          body: 'Even strong coders fail interviews if they type silently for 20 minutes. Use the ==Clarify -> Baseline -> Optimize -> Test== narration loop so the interviewer sees your engineering thought process every step of the way.',
          highlights: [
            '==Clarify Constraints:== "Can inputs contain negative numbers or empty arrays? Should we optimize for memory or latency?"',
            '==Baseline First:== "A brute-force approach would take O(N²); to hit O(N), I can use a hash map."',
            '==Check-In Phrase:== "Does this data structure look reasonable before I write the helper function?"',
          ],
          example:
            '==Debugging Aloud:== "Wait—if `overlap >= chunk_size`, `step` hits zero and loops forever, so let me add a ValueError guard right at the top."',
          callout:
            'Checking in verbally ("Does this approach sound good before I code?") saves you from spending 15 minutes on the wrong assumption.',
          speechText:
            'Before coding, let me confirm a few edge cases. What happens if the input list is empty? A straightforward approach checks all pairs in quadratic time, so I will use a hash map to bring runtime down to linear time.',
        },
        {
          id: 'step-2',
          title: 'Quick Check: Interview Collaboration',
          body: 'Verify the best habit right after receiving a coding or system design prompt.',
          quiz: {
            question: 'What should you say in the first 2 minutes after an interviewer gives you a coding or system design problem?',
            options: [
              'Restate requirements briefly, ask 2 clarifying edge-case questions, and outline your high-level plan before coding',
              'Start typing code silently at full speed without asking anything',
              'Ask the interviewer to write the solution for you',
              'Spend 15 minutes reciting unrelated textbook definitions',
            ],
            correctIndex: 0,
            explanation:
              'Clarifying scope and aligning on a plan early showcases real engineering communication and prevents wasted implementation.',
          },
        },
      ],
    },
  ],
};
