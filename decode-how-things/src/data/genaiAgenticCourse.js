export const GENAI_AGENTIC_COURSE = {
  id: 'genai-agentic-course',
  title: 'Course 2: Generative AI & Agentic AI',
  subtitle: '8-Module End-to-End Engineering Track — Foundations to Production LLMOps',
  category: 'llms',
  difficulty: 'Beginner to Applied',
  icon: 'sparkles',
  coverImage: '/images/rag-agent.jpg',
  estimatedMinutes: 145,
  outcomes: [
    'Distinguish clearly between Generative AI, AI Agents, and Agentic AI workflows',
    'Build LLM apps with prompts, streaming, structured JSON outputs, and memory',
    'Design production RAG pipelines using chunking, hybrid search, and rerankers',
    'Engineer reliable loops, model harnesses, QLoRA fine-tunes, and LLMOps gateways',
  ],
  description:
    'Master modern AI software engineering across 8 structured modules: Foundations, Building with LLMs, RAG, AI Agents, Loop Engineering, Harness Engineering, Quantization/LoRA, and Production Operations.',
  modules: [
    {
      title: 'Module 1: Generative AI Foundations',
      lessonIds: ['genai-vs-agentic', 'how-llms-built'],
    },
    {
      title: 'Module 2: Building with LLMs',
      lessonIds: ['llm-prompts-streaming', 'structured-output-memory'],
    },
    {
      title: 'Module 3: Retrieval-Augmented Generation (RAG)',
      lessonIds: ['rag-chunking-vectors', 'hybrid-conversational-rag'],
    },
    {
      title: 'Module 4: AI Agents',
      lessonIds: ['agent-tool-calling', 'multi-agent-hitl'],
    },
    {
      title: 'Module 5: Loop Engineering',
      lessonIds: ['self-correcting-loops', 'loop-stop-conditions'],
    },
    {
      title: 'Module 6: Harness Engineering',
      lessonIds: ['routing-guardrails', 'tracing-observability'],
    },
    {
      title: 'Module 7: Quantization & Fine-Tuning',
      lessonIds: ['model-quantization', 'lora-qlora-finetuning'],
    },
    {
      title: 'Module 8: Production & Operations',
      lessonIds: ['llm-evals-metrics', 'gateways-cost-latency'],
    },
  ],
  lessons: [
    {
      id: 'genai-vs-agentic',
      title: 'Generative AI vs AI Agents vs Agentic AI',
      duration: '10 min',
      xp: 50,
      summary:
        'Understand how single-prompt text generation evolves into tool-calling AI Agents and multi-step Agentic workflows.',
      steps: [
        {
          id: 'step-1',
          title: 'From Prompting to Autonomous Workflows',
          body: '==Generative AI== produces content (text, code, images) from a prompt in one turn. ==AI Agents== equip an LLM with tools and memory to take actions. ==Agentic AI== coordinates planning, reflection, and specialized sub-agents across multi-step goals.',
          highlights: [
            '==Generative AI:== Prompt -> Model -> Single static reply.',
            '==AI Agent:== Thought -> Tool Call -> Observation loop interacting with APIs/DBs.',
            '==Agentic AI:== Plans sub-tasks, critiques its own work, and adapts dynamically.',
          ],
          image: '/images/diagrams/genai-hierarchy.svg',
          imageCaption: 'Nested relationship between Generative AI, Tool-Equipped AI Agents, and multi-step Agentic AI.',
          example:
            '==Travel Assistant Contrast:== Plain GenAI writes a suggested itinerary. An AI Agent queries live flight prices. Agentic AI compares your calendar, checks budget rules, drafts bookings, and awaits confirmation.',
          diagramId: 'genai-vs-agentic-flow',
          callout:
            'Use simple GenAI when a single prompt suffices; introduce Agents only when external data, tools, or multi-step decisions are required.',
          quiz: {
            question: 'Which project should stay a simple single-call GenAI prompt rather than a multi-step Agent?',
            options: [
              'Summarizing a single pasted email paragraph into 3 bullet points',
              'Searching private Jira tickets, checking calendar availability, and updating SQL order tables',
              'Multi-stage web research with human approval gates',
              'Automated PR code writer with unit-test verification retries',
            ],
            correctIndex: 0,
            explanation:
              'Simple one-turn text transformations do not need tools, loops, or agent orchestration overhead.',
          },
        },
        {
          id: 'step-2',
          title: 'Knowledge Check: GenAI vs Agentic',
          body: 'Verify the distinction between static generation and agentic execution.',
          quiz: {
            question: 'What core capability separates an AI Agent from a standard Generative AI chatbot?',
            options: [
              'Ability to invoke external tools, inspect observations, and iterate in a loop',
              'Using larger font sizes in the web interface',
              'Requiring zero training weights at inference time',
              'Disabling all system instructions',
            ],
            correctIndex: 0,
            explanation:
              'An AI Agent pairs an LLM with tools and a feedback loop (Thought -> Tool -> Observation), enabling actions in the real world rather than static text only.',
          },
        },
      ],
    },
    {
      id: 'how-llms-built',
      title: 'How LLMs Are Built & Python Setup',
      duration: '11 min',
      xp: 55,
      summary:
        'Follow the 3-stage training pipeline (Pretraining -> SFT -> RLHF/DPO) and set up a clean Python GenAI workspace.',
      steps: [
        {
          id: 'step-1',
          title: 'Pretraining, SFT, and Alignment',
          body: 'Building a frontier assistant happens in three phases: ==Pretraining== learns grammar and world knowledge via next-token prediction; ==Supervised Fine-Tuning (SFT)== teaches conversational instruction following; ==RLHF or DPO== aligns responses for helpfulness and safety.',
          highlights: [
            '==Pretraining:== Massive unlabeled text -> raw base completion model.',
            '==SFT:== High-quality human prompt/response pairs -> assistant behavior.',
            '==RLHF / DPO:== Preference ranking -> fewer hallucinations and safer tone.',
          ],
          image: '/images/diagrams/llm-training-stages.svg',
          imageCaption: 'Modern LLM training progresses from Pretraining to Supervised Fine-Tuning and RLHF/DPO alignment.',
          diagramId: 'llm-training-pipeline',
          codeTitle: 'setup_and_hello_llm.py',
          codeLanguage: 'python',
          code: `# 1) Create an isolated virtual environment:
# python -m venv .venv && source .venv/bin/activate
# pip install openai pydantic python-dotenv

import os
from openai import OpenAI

client = OpenAI(api_key=os.environ["OPENAI_API_KEY"])
resp = client.chat.completions.create(
    model="gpt-4o-mini",
    temperature=0.2,
    messages=[
        {"role": "system", "content": "Explain AI concepts concisely."},
        {"role": "user", "content": "What is SFT in one sentence?"},
    ],
)
print(resp.choices[0].message.content)`,
          callout:
            'Always keep API keys in .env files (excluded via .gitignore) instead of hardcoding secrets inside source files.',
        },
        {
          id: 'step-2',
          title: 'Interactive Softmax & Decoding Check',
          body: 'Experiment with Temperature below to see how an aligned LLM chooses between focused (T=0.1) vs creative (T=1.5) tokens.',
          simulatorId: 'softmax-sim',
          quiz: {
            question: 'Which training stage teaches a pretrained base model to follow Q&A instructions cleanly?',
            options: [
              'Supervised Fine-Tuning (SFT) on instruction-response pairs',
              'DNS domain resolution',
              'Removing all non-linear activations',
              'Deleting attention heads after epoch 1',
            ],
            correctIndex: 0,
            explanation:
              'Base pretrained models only continue text statistically; Supervised Fine-Tuning (SFT) adapts them into instruction-following chat assistants.',
          },
        },
      ],
    },
    {
      id: 'llm-prompts-streaming',
      title: 'Prompts, Streaming & Batch Processing',
      duration: '9 min',
      xp: 45,
      summary:
        'Master system/user/developer prompt roles, real-time token streaming (TTFT), and offline batching.',
      steps: [
        {
          id: 'step-1',
          title: 'Designing Roles & Cutting Perceived Latency',
          body: 'Structured prompts separate ==System/Developer rules== (behavior constraints) from ==User input==. In interactive apps, ==Streaming== sends tokens incrementally via Server-Sent Events to cut Time To First Token (TTFT), while ==Batching== lowers cost for offline jobs.',
          highlights: [
            '==System Prompt:== Sets persona, output rules, and safety boundaries.',
            '==Streaming:== Delivers instant UI feedback instead of waiting 8–15s.',
            '==Batch API:== Aggregates non-urgent jobs (e.g., classifying 50k reviews) cheaply.',
          ],
          example:
            '==E-Commerce Catalog Tagging:== Customer chat uses Streaming for instant answers, while nightly SEO categorization for 20,000 products runs through Batch Processing.',
          simulatorId: 'tokenizer-sim',
        },
        {
          id: 'step-2',
          title: 'Quick Knowledge Check: Streaming',
          body: 'Check when streaming vs batching belongs in production.',
          quiz: {
            question: 'What primary UX metric does token streaming improve in chat applications?',
            options: [
              'Time To First Token (TTFT) — users read immediately instead of waiting for full generation',
              'Weight quantization bit-width',
              'Training dataset size',
              'TLS handshake encryption cipher',
            ],
            correctIndex: 0,
            explanation:
              'Streaming flushes tokens as soon as each decoding step completes, cutting perceived wait time dramatically.',
          },
        },
      ],
    },
    {
      id: 'structured-output-memory',
      title: 'Structured JSON Outputs & Chat Memory',
      duration: '10 min',
      xp: 50,
      summary:
        'Force reliable schema-validated JSON responses from LLMs and manage conversation memory across turns.',
      steps: [
        {
          id: 'step-1',
          title: 'Schema-First Apps & Memory Windows',
          body: 'Apps cannot reliably regex prose. ==Structured Outputs== constrain LLM generation against a JSON Schema / Pydantic model. Meanwhile, ==Memory== works either via a sliding window of recent turns or running summaries that fit inside context limits.',
          diagramId: 'structured-output-flow',
          codeTitle: 'structured_ticket.py',
          codeLanguage: 'python',
          code: `from pydantic import BaseModel, Field

class SupportTicket(BaseModel):
    category: str = Field(description="billing | technical | account")
    urgency: int = Field(ge=1, le=5)
    summary: str

# Passing response_format=SupportTicket guarantees valid JSON fields
# matching your Pydantic types with zero regex hacks.`,
          callout:
            'Trim or summarize old chat history proactively—passing unbounded conversation logs spikes token cost and triggers context rot.',
        },
        {
          id: 'step-2',
          title: 'Knowledge Check: Structured Output',
          body: 'Confirm the cleanest way to integrate LLMs with typed backend code.',
          quiz: {
            question: 'What is the most reliable way to ensure an LLM returns fields matching a typed database record?',
            options: [
              'Constrained Structured Output / JSON Schema validation (e.g., Pydantic)',
              'Asking the model politely in ALL CAPS twice',
              'Increasing Temperature to 2.0',
              'Disabling system prompts',
            ],
            correctIndex: 0,
            explanation:
              'Schema-constrained decoding + Pydantic validation prevents stray prose or broken brackets from crashing downstream code.',
          },
        },
      ],
    },
    {
      id: 'rag-chunking-vectors',
      title: 'Document Chunking, Embeddings & Vector Stores',
      duration: '10 min',
      xp: 50,
      summary:
        'Prepare private PDFs and docs for semantic search using overlapping chunks and dense embedding vectors.',
      steps: [
        {
          id: 'step-1',
          title: 'Splitting & Indexing Private Knowledge',
          body: 'Before searching company files, ==Chunking== breaks long documents into ~300–800 token passages with ~15% overlap so sentences never lose context at boundaries. An ==Embedding Model== maps each chunk into a dense vector stored inside a ==Vector Database==.',
          highlights: [
            '==Chunk Size Trade-Off:== Too small loses context; too large dilutes retrieval relevance.',
            '==Overlap:== Preserves continuity across paragraph boundaries.',
            '==Metadata Filters:== Attach source, date, and tenant IDs for fast scoped lookup.',
          ],
          simulatorId: 'vector-dot-sim',
          callout:
            'Always store metadata (filename, page number, URL) alongside each vector so your LLM can cite verified sources.',
          quiz: {
            question: 'Why should every vector record in a RAG store include metadata like filename, page, and tenant_id?',
            options: [
              'To enforce per-tenant security filters before similarity ranking and show exact source citations to users',
              'Because CSS Grid requires tenant IDs',
              'To convert JSON payloads into binary MP3 audio',
              'To disable chunk overlap automatically',
            ],
            correctIndex: 0,
            explanation:
              'Metadata pre-filtering isolates multi-tenant customer docs safely while powering verifiable source links.',
          },
        },
        {
          id: 'step-2',
          title: 'Knowledge Check: Chunk Overlap',
          body: 'Test your intuition on RAG ingestion design.',
          quiz: {
            question: 'Why do RAG ingestion pipelines add a 10–20% overlap between adjacent text chunks?',
            options: [
              'To keep context intact when a key fact or answer spans across a split boundary',
              'To encrypt documents using RSA-2048',
              'To force every chunk to have identical meanings',
              'To eliminate vector dimensions completely',
            ],
            correctIndex: 0,
            explanation:
              'Overlapping windows stop important context (like a heading or pronoun) from getting severed from its explanation.',
          },
        },
      ],
    },
    {
      id: 'hybrid-conversational-rag',
      title: 'Hybrid Search, Reranking & Conversational RAG',
      duration: '11 min',
      xp: 55,
      summary:
        'Upgrade basic RAG with BM25 + Vector hybrid retrieval, Cross-Encoder reranking, and query rewriting.',
      steps: [
        {
          id: 'step-1',
          title: 'Why Pure Vector Search Isn’t Enough',
          body: 'Dense vectors excel at meaning ("car crash"), but struggle on exact SKUs or error codes ("ERR_4092"). ==Hybrid Search== combines sparse keyword search (BM25) with dense vectors, then a ==Reranker== scores top candidates carefully before injecting context.',
          image: '/images/diagrams/rag-hybrid-pipeline.svg',
          imageCaption: 'Hybrid RAG merges lexical BM25 keyword precision with semantic vector search and Cross-Encoder reranking.',
          diagramId: 'hybrid-rag-flow',
          example:
            '==Conversational Query Rewrite:== User asks "Does it support dark mode?" after asking about Decode. A lightweight rewrite turns it into "Does Decode support dark mode?" before retrieval runs.',
          callout:
            'For structured manuals or legal filings where chunking loses hierarchy, Vectorless/Tree-Index RAG traverses section tables of contents directly.',
        },
        {
          id: 'step-2',
          title: 'Knowledge Check: Hybrid RAG',
          body: 'Check when BM25 + Reranking boosts retrieval accuracy.',
          quiz: {
            question: 'Which retrieval combination best handles both exact product IDs and conceptual phrasing?',
            options: [
              'Hybrid Search (BM25 keywords + dense embeddings) followed by a Cross-Encoder Reranker',
              'Increasing output max_tokens only',
              'Sorting chunks alphabetically by filename',
              'Removing overlap from all chunks',
            ],
            correctIndex: 0,
            explanation:
              'BM25 catches exact lexical identifiers while dense embeddings capture semantics; Cross-Encoder reranking refines the merged candidate list.',
          },
        },
      ],
    },
    {
      id: 'agent-tool-calling',
      title: 'Agent Anatomy: Tools, Memory & ReAct Loop',
      duration: '10 min',
      xp: 55,
      summary:
        'Step through how an AI Agent decides which tool to invoke, parses runtime observations, and grounds its answer.',
      steps: [
        {
          id: 'step-1',
          title: 'The Model-Runtime Split',
          body: 'During ==Tool Calling==, the LLM never executes code directly. Instead, it emits a structured function name + JSON arguments; your backend executes the API/DB call and feeds the ==Observation== back into the loop until completion.',
          image: '/images/diagrams/react-agent-loop.svg',
          imageCaption: 'The LLM proposes tool_call JSON while your backend harness validates, authorizes, and executes tools safely.',
          diagramId: 'rag-agent-flow',
          simulatorId: 'agent-sim',
          callout:
            'Clear tool names, strict parameter descriptions, and helpful error messages dramatically reduce invalid tool calls.',
        },
        {
          id: 'step-2',
          title: 'Knowledge Check: Tool Execution',
          body: 'Verify the exact boundary between model output and tool execution.',
          quiz: {
            question: 'During LLM tool calling, who actually runs the database query or REST API call?',
            options: [
              'Your application runtime executes it safely after reading the JSON tool call emitted by the LLM',
              'The Transformer weights connect straight to PostgreSQL over raw gradients',
              'The BPE tokenizer runs HTTP sockets inside the embedding table',
              'No code runs — the LLM guesses the database rows from memory',
            ],
            correctIndex: 0,
            explanation:
              'Keeping tool execution in your backend lets you enforce auth, parameter validation, retries, and sandboxing.',
          },
        },
      ],
    },
    {
      id: 'multi-agent-hitl',
      title: 'Multi-Agent Systems & Human-in-the-Loop',
      duration: '10 min',
      xp: 55,
      summary:
        'Coordinate Supervisor + Specialist agents cleanly and add Human-in-the-Loop checkpoints for risky actions.',
      steps: [
        {
          id: 'step-1',
          title: 'Specialization & Safe Checkpoints',
          body: 'Packing 25 tools into one prompt degrades selection accuracy. ==Multi-Agent Systems== split domains across focused workers (Researcher, Coder, Reviewer). Adding ==Human-in-the-Loop (HITL)== interrupts pauses execution before irreversible writes so humans approve first.',
          highlights: [
            '==Supervisor Pattern:== Routes sub-tasks to specialist agents with narrow toolsets.',
            '==HITL Interrupts:== Required before refunds, emails, DB deletes, or deploys.',
            '==Checkpointing:== Saves graph state so workflows resume seamlessly after approval.',
          ],
          example:
            '==Research & Publish Agent:== Agent 1 searches docs, Agent 2 drafts the report, then LangGraph pauses for human review before posting to Slack.',
          callout:
            'Start with a single well-tooled agent first; introduce multi-agent orchestration only when tool count or context complexity demands separation.',
        },
        {
          id: 'step-2',
          title: 'Knowledge Check: HITL Design',
          body: 'Confirm when human approval belongs inside an agent workflow.',
          quiz: {
            question: 'Where is a Human-in-the-Loop (HITL) approval gate most important in an agent workflow?',
            options: [
              'Before irreversible external actions like financial transfers, DB writes, or sending emails',
              'Between tokenizing two words of a user greeting',
              'Inside every cosine similarity calculation',
              'Only after deleting system backups',
            ],
            correctIndex: 0,
            explanation:
              'HITL interrupts protect production data and customers whenever an agent proposes a high-impact or irreversible action.',
          },
        },
      ],
    },
    {
      id: 'self-correcting-loops',
      title: 'Loop Engineering: Writer, Reviewer & Verifier',
      duration: '9 min',
      xp: 50,
      summary:
        'Build iterative self-correcting loops that verify outputs against tests and reviewers before returning.',
      steps: [
        {
          id: 'step-1',
          title: 'Why Iterative Critique Beats Single-Shot Output',
          body: '==Loop Engineering== separates generation from verification. A ==Writer== creates a draft, a ==Verifier== runs objective checks (unit tests, linter, schema validator), and a ==Reviewer== critiques quality—feeding errors back for targeted revision.',
          diagramId: 'loop-engineering-flow',
          codeTitle: 'writer_verifier_loop.py',
          codeLanguage: 'python',
          code: `def generate_verified_sql(question, schema, max_iters=4):
    feedback = ""
    for attempt in range(max_iters):
        sql = writer_llm(question, schema, feedback)
        ok, error = dry_run_sql_explain(sql)  # deterministic verifier
        if ok:
            return sql
        feedback = f"Attempt {attempt + 1} failed: {error}"
    raise RuntimeError("Exceeded max loop attempts")`,
          callout:
            'Deterministic verifiers (compilers, SQL EXPLAIN, test suites) catch real errors far more reliably than asking an LLM "are you sure?"',
        },
        {
          id: 'step-2',
          title: 'Knowledge Check: Loop Architecture',
          body: 'Verify the strongest feedback signal in a generation loop.',
          quiz: {
            question: 'Why pair a Writer LLM with a deterministic Verifier (like a linter or SQL EXPLAIN)?',
            options: [
              'Deterministic tools give exact, hallucination-free error signals the Writer can fix on the next iteration',
              'Linters double the embedding size cleanly',
              'Deterministic tools eliminate all prompts',
              'It makes the model skip JSON parsing',
            ],
            correctIndex: 0,
            explanation:
              'Objective error traces (compiler diagnostics, schema checks) anchor the next iteration in ground truth.',
          },
        },
      ],
    },
    {
      id: 'loop-stop-conditions',
      title: 'Stop Conditions, Circuit Breakers & Budgets',
      duration: '8 min',
      xp: 45,
      summary:
        'Prevent runaway API bills and infinite tool loops using hard iteration caps, budgets, and duplicate detection.',
      steps: [
        {
          id: 'step-1',
          title: 'Making Autonomous Loops Fail-Safe',
          body: 'Unbounded agents can loop forever when an external API returns 500 or ambiguous data. Safe loops combine four explicit ==Stop Conditions==: max step counter, token/dollar budget, wall-clock timeout, and repeated-action circuit breakers.',
          highlights: [
            '==Max Iterations:== Hard ceiling (e.g., 6–10 steps) before graceful fallback.',
            '==Repeated Tool Guard:== Halt if the model calls the exact same tool+args twice.',
            '==Token/Cost Cap:== Enforce per-run ceiling so spikes cannot drain spend.',
          ],
          callout:
            'When a stop condition triggers, return partial verified progress and clear next steps instead of silently crashing.',
        },
        {
          id: 'step-2',
          title: 'Knowledge Check: Runaway Protection',
          body: 'Test how production teams prevent infinite agent loops.',
          quiz: {
            question: 'Which safeguard directly stops an agent from burning credits on an unsolvable repeated error?',
            options: [
              'Combining max iteration caps, token budgets, and repeated-tool-call detection',
              'Setting Temperature to 1.9',
              'Hiding error messages from logs',
              'Removing system prompts',
            ],
            correctIndex: 0,
            explanation:
              'Hard ceilings on steps, cost, and duplicate calls guarantee bounded execution even when external tools fail.',
          },
        },
      ],
    },
    {
      id: 'routing-guardrails',
      title: 'Harness Engineering: Routing & Guardrails',
      duration: '9 min',
      xp: 50,
      summary:
        'Wrap your models in a resilient harness featuring smart model routing, prompt-injection defense, and PII filters.',
      steps: [
        {
          id: 'step-1',
          title: 'The Software Harness Around the Model',
          body: '==Harness Engineering== treats the LLM like a probabilistic CPU inside a reliable operating system. A ==Router== sends easy queries to fast cheap models and hard reasoning to frontier models, while ==Guardrails== scan inputs/outputs for PII or prompt injection.',
          diagramId: 'harness-engineering-flow',
          example:
            '==Customer Support Triage:== Simple FAQ ("reset password") routes to a mini model in 300ms; complex billing disputes escalate to a reasoning model with strict refund-policy output checks.',
          callout:
            'Routing + guardrails belong in deterministic code around the LLM rather than hoping a single huge prompt catches every edge case.',
        },
        {
          id: 'step-2',
          title: 'Knowledge Check: Model Routing',
          body: 'Check why production harnesses route across multiple models.',
          quiz: {
            question: 'What is the main benefit of adding a semantic Router inside your AI harness?',
            options: [
              'Handles simple requests on fast, low-cost models while reserving frontier models for complex reasoning',
              'Replaces HTTPS with unencrypted HTTP',
              'Forces every prompt through 100 iterations',
              'Converts PNG images into B-Tree indexes',
            ],
            correctIndex: 0,
            explanation:
              'Smart routing cuts median cost and latency dramatically without sacrificing quality on complex queries.',
          },
        },
      ],
    },
    {
      id: 'tracing-observability',
      title: 'Tracing & Replayable Agent Telemetry',
      duration: '8 min',
      xp: 45,
      summary:
        'Instrument hierarchical trace spans across prompts, chunks, and tool calls so multi-step bugs are easy to debug.',
      steps: [
        {
          id: 'step-1',
          title: 'Seeing Inside Multi-Step Failures',
          body: 'When a 6-step agent gives a bad answer, plain HTTP 200 status codes tell you nothing. ==Structured Tracing== records nested spans for retrieval docs, prompts, token counts, tool payloads, latency, and guardrail verdicts under one trace ID.',
          highlights: [
            '==Trace Root:== User query + session ID + total cost/latency.',
            '==Child Spans:== Embedding search, Rerank scores, LLM call, Tool response.',
            '==Replayability:== Export failing traces straight into your golden eval dataset.',
          ],
          callout:
            'Never log raw user passwords or unmasked PII inside traces—scrub sensitive tokens at the harness boundary first.',
        },
        {
          id: 'step-2',
          title: 'Knowledge Check: Tracing Value',
          body: 'Confirm what hierarchical spans reveal during debugging.',
          quiz: {
            question: 'Why is per-step span tracing essential for debugging RAG and Agent pipelines?',
            options: [
              'It reveals whether failure happened in chunk retrieval, tool arguments, or final LLM synthesis',
              'It automatically compresses weights to 4-bit',
              'It disables validation data splits',
              'It converts supervised labels into unsupervised clusters',
            ],
            correctIndex: 0,
            explanation:
              'Span-level traces pinpoint the exact failing stage instead of forcing guesswork on the final chat string.',
          },
        },
      ],
    },
    {
      id: 'model-quantization',
      title: 'Quantization: Shrinking Models from FP16 to 4-Bit',
      duration: '9 min',
      xp: 50,
      summary:
        'Learn the exact VRAM math behind 16-bit, 8-bit, and 4-bit quantization for running local models efficiently.',
      steps: [
        {
          id: 'step-1',
          title: 'Weight Precision & Memory Math',
          body: 'A 7-billion parameter model in 16-bit precision (FP16/BF16, 2 bytes per weight) needs ==~14 GB VRAM== just to load weights. ==Quantization== rounds weights into INT8 (1 byte -> ~7 GB) or 4-bit (0.5 byte -> ~3.5 GB) so consumer GPUs run it fast.',
          highlights: [
            '==FP16 (16-bit):== 7B x 2 bytes ≈ 14 GB weights.',
            '==INT8 (8-bit):== 7B x 1 byte ≈ 7 GB weights.',
            '==4-bit (NF4 / GGUF):== 7B x 0.5 byte ≈ 3.5 GB weights (+ KV cache overhead).',
          ],
          image: '/images/diagrams/qlora-quantization.svg',
          imageCaption: 'Quantization compresses 7B model weights from ~14 GB down to ~3.5 GB while QLoRA trains tiny adapters.',
          example:
            '==Local Coding Assistant:== Quantizing an open-weight 7B model to 4-bit lets a standard 8 GB laptop GPU run private offline inference smoothly.',
          callout:
            'Static weight memory shrinks cleanly with quantization, but long context windows still consume KV-cache memory.',
          quiz: {
            question: 'If you quantize a 7B parameter model to 4-bit, why can a 32k-token prompt still run out of GPU memory?',
            options: [
              'Because the runtime KV-cache scales with sequence length and batch size on top of static weight VRAM',
              'Because 4-bit weights expand back to 64-bit during tokenization',
              'Because BPE creates extra disk files on every prompt',
              'Because ReLU deletes LayerNorm weights',
            ],
            correctIndex: 0,
            explanation:
              'Quantization shrinks static weights (~14 GB -> ~3.5 GB), whereas long contexts store huge Key/Value tensors in KV-cache VRAM.',
          },
        },
        {
          id: 'step-2',
          title: 'Knowledge Check: Quantization Math',
          body: 'Test your VRAM estimation skills.',
          quiz: {
            question: 'Approximately how much GPU memory do the weights alone of a 7B model require after 4-bit quantization?',
            options: [
              '~3.5 GB (roughly 0.5 bytes per parameter)',
              '~56 GB',
              '~140 GB',
              '0.01 MB',
            ],
            correctIndex: 0,
            explanation:
              '7 billion parameters at 4 bits (0.5 bytes) each takes ~3.5 GB before KV-cache and activation buffers.',
          },
        },
      ],
    },
    {
      id: 'lora-qlora-finetuning',
      title: 'LoRA & QLoRA: Efficient Fine-Tuning',
      duration: '10 min',
      xp: 55,
      summary:
        'Train custom styles and domain behavior by freezing base weights and updating tiny low-rank adapter matrices.',
      steps: [
        {
          id: 'step-1',
          title: 'How Low-Rank Adaptation Works',
          body: 'Instead of updating all billions of weights, ==LoRA== freezes the pretrained weight matrix $W$ and learns two tiny low-rank matrices $A$ and $B$ ($\\Delta W = B \\cdot A$). ==QLoRA== goes further by storing frozen $W$ in 4-bit NF4 precision.',
          diagramId: 'qlora-flow',
          codeTitle: 'lora_config_example.py',
          codeLanguage: 'python',
          code: `# Conceptual PEFT LoRA setup (trains < 1% of total parameters)
lora_config = {
    "r": 16,                 # Low-rank dimension
    "lora_alpha": 32,        # Scaling factor
    "target_modules": ["q_proj", "v_proj", "k_proj", "o_proj"],
    "lora_dropout": 0.05,
}`,
          callout:
            'Use Fine-Tuning/QLoRA to teach specialized style, domain format, or tool syntax; use RAG for live changing facts.',
        },
        {
          id: 'step-2',
          title: 'Knowledge Check: QLoRA Advantage',
          body: 'Verify why QLoRA dominates single-GPU fine-tuning.',
          quiz: {
            question: 'How does QLoRA dramatically cut memory usage compared to full model fine-tuning?',
            options: [
              'It freezes 4-bit quantized base weights and updates only small low-rank adapter matrices',
              'It deletes the attention mechanism during backpropagation',
              'It converts Python loops into CSS grid rules',
              'It trains exclusively on single-word vocabularies',
            ],
            correctIndex: 0,
            explanation:
              'Keeping base weights frozen in 4-bit NF4 while computing gradients only for compact LoRA adapters slashes VRAM needs.',
          },
        },
      ],
    },
    {
      id: 'llm-evals-metrics',
      title: 'Evaluating LLM Apps & RAG Pipelines',
      duration: '9 min',
      xp: 50,
      summary:
        'Stop relying on manual "vibe checks" — build automated golden datasets measuring retrieval recall and faithfulness.',
      steps: [
        {
          id: 'step-1',
          title: 'Measuring Quality Systematically',
          body: 'Changing one prompt line or chunk size can silently break 20% of answers. Production teams maintain a ==Golden Eval Dataset== combining deterministic assertions (valid JSON, citations present) with ==LLM-as-a-Judge== scoring for faithfulness.',
          highlights: [
            '==Retrieval Recall:== Did vector/hybrid search fetch the ground-truth document?',
            '==Faithfulness:== Does every claim in the answer stay grounded in retrieved context?',
            '==CI Regression Gate:== Block deploys if average eval score drops below threshold.',
          ],
          callout:
            'Always evaluate Retrieval and Generation separately so you know whether to fix chunking/search or the system prompt.',
        },
        {
          id: 'step-2',
          title: 'Knowledge Check: Eval Metrics',
          body: 'Verify what Faithfulness checks in a RAG eval.',
          quiz: {
            question: 'What does a "Faithfulness" (groundedness) metric measure in a RAG evaluation?',
            options: [
              'Whether the generated answer sticks strictly to facts present in the retrieved context without hallucinating',
              'How many CSS animations appear on the landing page',
              'Total number of weights stored in FP16',
              'Browser cache expiration headers',
            ],
            correctIndex: 0,
            explanation:
              'Faithfulness catches hallucinations by checking whether every statement in the reply is supported by retrieved passages.',
          },
        },
      ],
    },
    {
      id: 'gateways-cost-latency',
      title: 'AI Gateways, Caching & Latency Ops',
      duration: '9 min',
      xp: 50,
      summary:
        'Scale reliably in production with centralized AI gateways, failover routing, semantic caching, and spend caps.',
      steps: [
        {
          id: 'step-1',
          title: 'Operating Reliable, Cost-Bounded AI',
          body: 'An ==AI Gateway== sits between your app and model APIs to manage retries, automatic provider failover, rate limits, and unified billing. Adding a ==Semantic Cache== serves repeated/similar queries instantly at zero inference cost.',
          diagramId: 'llmops-gateway-flow',
          example:
            '==Zero-Downtime Failover:== If your primary LLM endpoint hits a rate limit (HTTP 429) during peak traffic, the gateway automatically routes requests to your secondary model deployment.',
          callout:
            'Track p95 Time To First Token (TTFT) and cost-per-task alongside accuracy—production AI is an engineering + economics balance.',
        },
        {
          id: 'step-2',
          title: 'Knowledge Check: AI Gateways',
          body: 'Review why teams deploy an AI Gateway layer.',
          quiz: {
            question: 'Which pair of production benefits does an AI Gateway provide without changing frontend code?',
            options: [
              'Automatic provider failover and centralized caching/spend rate limiting',
              'Converting B-Trees into linear scans',
              'Replacing unit tests with random guessing',
              'Disabling SSL certificates on login routes',
            ],
            correctIndex: 0,
            explanation:
              'Gateways decouple app logic from individual providers, enabling seamless fallback, caching, and spend controls.',
          },
        },
      ],
    },
  ],
};
