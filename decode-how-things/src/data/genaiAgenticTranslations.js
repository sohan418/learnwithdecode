export const GENAI_HINGLISH_LESSONS = {
  'genai-vs-agentic': {
    hinglish: {
      title: 'Generative AI vs AI Agents vs Agentic AI',
      summary:
        'Samjhein teeno mein asli farq kya hai: static text generation se lekar tool-using agents aur autonomous multi-step planning workflows tak.',
      steps: {
        'step-1': {
          title: 'Ek Prompt Se Autonomous Goal Execution Tak',
          body: '==Generative AI== ek prompt ke badle text, code ya image banata hai. ==AI Agent== LLM ko tools (API, search, code) aur memory ke saath jodta hai. ==Agentic AI== poore multi-step goal ko khud plan, execute aur verify karta hai.',
          highlights: [
            '==Generative AI:== Prompt -> Ek Response (jaise email draft karna).',
            '==AI Agent:== Thought -> Tool Call -> Observation loop (live API ya DB check karna).',
            '==Agentic AI:== Goal decomposition, reflection aur multiple agents ka coordination.',
          ],
          example:
            '==Travel Planning Example:== GenAI sirf itinerary text likhega; AI Agent live flight prices check karega; Agentic AI calendar, budget aur backup rebooking sab handle karega.',
          callout:
            'Rule of thumb: Jab task sirf content creation ho toh GenAI use karein; jab live data ya actions chahiye toh Agentic workflow banayein.',
          speechText:
            'Generative AI एक prompt के बदले text या code बनाता है। AI Agent LLM को live tools और memory के साथ जोड़ता है। और Agentic AI पूरे multi-step goal को खुद plan, execute और verify करता है।',
        },
      },
    },
  },
  'how-llms-built': {
    hinglish: {
      title: 'LLMs Kaise Bante Hain aur Python Setup',
      summary:
        'Pretraining, Supervised Fine-Tuning (SFT) aur RLHF alignment pipeline samjhein, aur Python environment setup karein.',
      steps: {
        'step-1': {
          title: 'LLM Banne Ke 3 Main Stages',
          body: 'Modern ChatGPT ya Gemini jaise LLMs ek step mein nahi bante. Pehle ==Pretraining== mein model trillions of tokens par next-token prediction seekhta hai, phir ==SFT== se Q&A format seekhta hai, aur ant mein ==RLHF / DPO== se helpful aur safe banta hai.',
          highlights: [
            '==Stage 1 (Pretraining):== Unlabeled internet/books text -> Base Model.',
            '==Stage 2 (SFT):== Curated prompt-answer examples -> Instruction following.',
            '==Stage 3 (RLHF / DPO):== Human preference ranking -> Accurate aur safe replies.',
          ],
          callout:
            'Pretraining mein sabse zyada GPU compute lagta hai; app developers aksar SFT/LoRA aur RAG par focus karte hain.',
          speechText:
            'Modern LLMs तीन main stages में बनते हैं: पहले Pretraining जहाँ model next-token prediction सीखता है, फिर Supervised Fine-Tuning से Q&A format, और आखिर में RLHF से helpful और safe answers देना।',
        },
      },
    },
  },
  'agent-tool-calling': {
    hinglish: {
      title: 'Agent Anatomy: Brain, Tools aur ReAct Loop',
      summary:
        'Dekhein kaise ek AI Agent JSON tool schemas chun-kar backend functions execute karta hai aur final grounded answer deta hai.',
      steps: {
        'step-1': {
          title: 'LLM Tools Khud Run Nahi Karta — Schema Chunta Hai',
          body: 'Jab agent kisi API ko call karta hai, LLM khud database execute nahi karta — woh sirf JSON format mein batata hai ki ==kaun sa tool aur kis arguments ke saath== chalana hai. Aapka Python/JS code tool chalakar result wapas LLM ko bhejta hai.',
          callout:
            'Is separation ki wajah se aap permission checks, schema validation aur rate limits safely laga sakte hain.',
          speechText:
            'LLM tools खुद execute नहीं करता। वह सिर्फ JSON में बताता है कि कौन सा tool और arguments चलाने हैं; आपका backend code function run करके result वापस LLM को देता है।',
        },
      },
    },
  },
  'model-quantization': {
    hinglish: {
      title: 'Quantization: FP16 se INT8 aur 4-bit Compression',
      summary:
        'Samjhein kaise 7B model 14 GB VRAM se ghatkar ~3.5 GB 4-bit mein chal sakta hai.',
      steps: {
        'step-1': {
          title: 'Precision Kam Karke Memory Bachana',
          body: 'Har model weight FP16 mein ==2 bytes== leta hai (7B model = ~14 GB VRAM). ==Quantization== weights ko INT8 (1 byte = ~7 GB) ya 4-bit (0.5 byte = ~3.5 GB) mein compress kar deta hai, jisse consumer laptops par bhi local LLM chal sakte hain.',
          callout:
            'Quantization se static weights chhote hote hain, par context length badhne par KV-cache memory alag se lagti hai.',
          speechText:
            'FP16 में हर weight 2 bytes लेता है, यानी 7B model करीब 14 GB VRAM मांगता है। 4-bit Quantization इसे लगभग 3.5 GB तक कम कर देता है जिससे local GPU या laptop पर model आसानी से चलता है।',
        },
      },
    },
  },
};
