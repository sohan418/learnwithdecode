import { ENGLISH_HINGLISH_LESSONS } from './englishTranslations';
import { GENAI_HINGLISH_LESSONS } from './genaiAgenticTranslations';

export const LANGUAGE_OPTIONS = [
  { id: 'en', label: 'EN' },
  { id: 'hinglish', label: 'Hinglish' },
];

export const UI_COPY = {
  en: {
    heroBadge: 'Interactive AI & Systems Tutorials',
    heroTitle: 'Decode How AI & Modern Tech Actually Work',
    heroSubtitle:
      'Learn AI Fundamentals, GenAI & Agents, LLMs, Systems, and Math with short definitions, real examples, live visuals, and audio narration.',
    startCourse: 'Start Course 1: AI Basics',
    createTutorial: 'Generate Custom Tutorial',
    explore: 'Explore',
    studio: 'AI Studio',
    saved: 'Saved',
    courseSyllabus: 'Course Syllabus',
    outcomesTitle: 'What You Will Learn',
  },
  hinglish: {
    heroBadge: 'Interactive AI & Systems Tutorials',
    heroTitle: 'Samjho AI aur Modern Tech Asal Mein Kaise Kaam Karte Hain',
    heroSubtitle:
      'Short definitions, real-life examples, aur live visualizers ke saath AI Fundamentals, Neural Networks, LLMs aur Systems seekho — ab English aur Hinglish mein.',
    startCourse: 'Course 1 Shuru Karein',
    createTutorial: 'Custom Tutorial Banayein',
    explore: 'Explore',
    studio: 'AI Studio',
    saved: 'Saved',
    courseSyllabus: 'Course Syllabus',
    outcomesTitle: 'Is Course Mein Aap Kya Seekhenge',
  },
};

export const LOCALIZED_LESSON_OVERRIDES = {
  'what-is-ai': {
    hinglish: {
      title: 'AI Kya Hai? Rules vs Learning',
      summary:
        'Aasan shabdon mein samjho ki AI, Machine Learning aur Deep Learning kya hai — ek real spam-filter example aur visual diagram ke saath.',
      steps: {
        'step-1': {
          title: 'Artificial Intelligence (AI) Kya Hai?',
          body: '==Artificial Intelligence (AI)== computer science ki woh branch hai jisme aise systems banaye jaate hain jo ==data ko samjhein, experience se seekhein, patterns pehchanein, aur insaanon jaisa smart decision le sakein==.',
          highlights: [
            '==Asaan Definition:== Aisa software jo fixed rules ratne ki jagah data se seekhkar khud decision le sake.',
            '==AI ke 3 Pillars:== 1) Perceive (text/photo/awaaz samajhna) -> 2) Learn & Reason -> 3) Act (predict ya generate karna).',
            '==Normal Software vs AI:== Calculator (2+2=4) normal code hai; Google Maps ka live traffic predict karna AI hai.',
          ],
          example:
            '==Normal App vs AI:== Subah 7 baje alarm bajna fixed rule hai. Spotify ka aapki pasand dekhkar naye gaane suggest karna AI hai.',
          callout:
            'Simple Order: ==AI== (bada goal) -> ==Machine Learning== (data se seekhna) -> ==Deep Learning== (neural networks) -> ==Generative AI / LLMs== (text, code, image banana).',
          speechText:
            'Artificial Intelligence computer science की वह branch है जिसमें ऐसे systems बनाए जाते हैं जो data को समझें, experience से सीखें, और इंसान की तरह smart decisions ले सकें। उदाहरण के लिए, calculator एक normal software है, लेकिन Google Maps का live traffic predict करना या Spotify का आपकी पसंद के नए गाने suggest करना AI है।',
        },
        'step-2': {
          title: 'Traditional Programming vs Machine Learning',
          body: 'Purane software mein hum khud ==if/else rules== likhte the; ==Machine Learning== mein hum data aur examples dete hain aur computer khud rules seekh leta hai.',
          highlights: [
            '==Traditional Code:== Rules + Data -> Output',
            '==Machine Learning:== Data + Answers -> Learned Model',
          ],
          example:
            '==Gmail Spam Filter:== Engineers ko 50,000 rules likhne ki bajay ML millions of "Spam" aur "Inbox" emails se khud seekhta hai aur naye scam messages turant pakad leta hai.',
          speechText:
            'पुराने software में हम खुद if else rules लिखते थे; Machine Learning में हम data और examples देते हैं और computer खुद rules सीख लेता है। जैसे Gmail Spam Filter लाखों emails से खुद सीखकर नए scam पकड़ लेता है।',
        },
        'step-3': {
          title: 'Visual Explorer: AI Hierarchy & Rules vs ML',
          body: 'Neeche har layer par click karke short definition aur example dekhein, ya "Rules vs ML" tab par jakar dekhein ki AI tricky spam emails kaise pakadta hai.',
          speechText:
            'नीचे हर layer पर click करके short definition और example देखें, या Rules vs ML tab पर जाकर देखें कि AI tricky spam emails कैसे पकड़ता है।',
        },
        'step-4': {
          title: 'Teen Tarike Jinse AI Seekhta Hai',
          body: '1) ==Supervised Learning==: labeled examples se seekhna (jaise spam vs normal email). 2) ==Unsupervised Learning==: bina label wale data mein groups dhoondhna. 3) ==Reinforcement Learning==: trial, error aur reward points se seekhna (robotics aur games mein).',
          callout:
            'ChatGPT aur Gemini jaise modern AI in teeno ka mix use karte hain.',
          speechText:
            'मशीनों के सीखने के तीन तरीके हैं। पहला, Supervised Learning, यानी labeled examples से सीखना। दूसरा, Unsupervised Learning, यानी बिना label वाले data में groups ढूंढना। और तीसरा, Reinforcement Learning, यानी trial, error और reward points से सीखना।',
        },
      },
    },
  },
  'vectors-and-features': {
    hinglish: {
      title: 'Data, Features aur Vector Similarity',
      summary:
        'Samjho ki AI words aur images ko numbers (vectors) mein kaise badalta hai aur meaning kaise compare karta hai.',
      steps: {
        'step-1': {
          title: 'AI Har Cheez Ko Numbers Banata Hai',
          body: 'Computer seedhe "khush" ya "billi" nahi samajhta. Woh har cheez ko numbers ki ek list (Vector) mein badalta hai. Jin do cheezon ka matlab milta-julta hota hai, unke vectors ek hi direction mein point karte hain.',
          example:
            'Spotify aur Netflix Recommendations: Agar aap sci-fi thrillers dekhte hain, toh aapka vector Interstellar aur Inception ke paas point karta hai.',
          speechText:
            'Computer सीधे खुश या बिल्ली नहीं समझता। वह हर चीज़ को numbers की एक list यानी Vector में बदलता है। जिन दो चीज़ों का मतलब मिलता-जुलता होता है, उनके vectors एक ही direction में point करते हैं।',
        },
        'step-2': {
          title: 'Interactive Vector Similarity Lab',
          body: 'Sliders ghuma kar Vector A aur B ke angles badlein aur dekhein ki similarity score kaise change hota hai.',
          speechText:
            'Sliders घुमा कर Vector A और B के angles बदलें और देखें कि similarity score कैसे change होता है।',
        },
      },
    },
  },
  'single-neuron': {
    hinglish: {
      title: 'Ek Single Neuron Kaise Seekhta Hai',
      summary:
        'Weights, bias aur activation functions ko sliders se tune karke live dekhein ki neuron decision kaise leta hai.',
      steps: {
        'step-1': {
          title: 'Inputs, Weights aur Bias',
          body: 'Ek artificial neuron inputs (x1, x2) leta hai, unhe importance weights (w1, w2) se multiply karta hai, bias (b) add karta hai, aur activation function se final output deta hai.',
          example:
            'Loan Approval Example: x1 = Monthly Income (positive weight), x2 = Missed EMIs (negative weight), Bias = bank ki strictness. In sabse approval score nikalta hai.',
          callout:
            'Weights ko volume knob samjho: positive weight signal badhata hai, negative weight kam karta hai.',
          speechText:
            'एक artificial neuron inputs लेता है, उन्हें importance weights से multiply करता है, bias जोड़ता है, और activation function से final output देता है। Weights को volume knob की तरह समझें।',
        },
        'step-2': {
          title: 'Interactive Neuron Lab',
          body: 'Neeche sliders move karke weights aur bias badlein aur live dekhein ki neuron kab fire hota hai.',
          speechText:
            'नीचे sliders move करके weights और bias बदलें और live देखें कि neuron कब fire होता है।',
        },
      },
    },
  },
  ...GENAI_HINGLISH_LESSONS,
  ...ENGLISH_HINGLISH_LESSONS,
};

export function localizeLesson(lesson, language) {
  if (!lesson || language !== 'hinglish') return lesson;
  const override = LOCALIZED_LESSON_OVERRIDES[lesson.id]?.hinglish;
  if (!override) return lesson;

  return {
    ...lesson,
    title: override.title || lesson.title,
    summary: override.summary || lesson.summary,
    steps: lesson.steps.map((step) => {
      const stepOverride = override.steps?.[step.id];
      if (!stepOverride) return step;
      return {
        ...step,
        title: stepOverride.title || step.title,
        body: stepOverride.body || step.body,
        example: stepOverride.example || step.example,
        callout: stepOverride.callout || step.callout,
        highlights: stepOverride.highlights || step.highlights,
        speechText: stepOverride.speechText || step.speechText,
      };
    }),
  };
}
