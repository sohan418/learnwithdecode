export const GENAI_INTERVIEW_QUESTIONS = {
  'genai-vs-agentic': [
    {
      id: 'iq-genai-vs-agentic',
      level: 'Must-Know',
      question: 'What is the difference between Generative AI, an AI Agent, and Agentic AI?',
      shortAnswer:
        'Generative AI creates content from a prompt; an AI Agent pairs an LLM with tools and memory to act in an environment; Agentic AI systems coordinate planning, reflection, and multi-agent workflows autonomously.',
      explanation:
        'A plain chatbot only generates text in a single turn. An AI Agent loops through Thought -> Tool Call -> Observation to inspect files or call APIs. Agentic AI extends this pattern with goal decomposition, critic/verifier feedback loops, and coordinated sub-agents working toward complex multi-step objectives.',
      tip: 'Use a travel example: drafting an itinerary = GenAI, booking with flight APIs = Agent, coordinating budget + calendar + fallback rebooking = Agentic AI.',
    },
    {
      id: 'iq-workflow-vs-agent',
      level: 'Common',
      question: 'When should you build a deterministic LLM workflow instead of an autonomous AI Agent?',
      shortAnswer:
        'Use deterministic workflows when steps are fixed and predictable (cheaper, faster, higher reliability); use autonomous agents only when the number or order of steps cannot be hard-coded in advance.',
      explanation:
        'Autonomous agents add latency, token overhead, and failure modes if given unnecessary freedom. Structured chains/state machines shine for predictable pipelines like document classification -> extraction -> CRM insert.',
      tip: 'Follow Anthropic’s guiding principle: choose the simplest architecture that solves the problem reliably.',
    },
  ],
  'how-llms-built': [
    {
      id: 'iq-llm-stages',
      level: 'Must-Know',
      question: 'What are the three core training stages used to build a modern chat LLM?',
      shortAnswer:
        '1) Pretraining on massive text corpora for language & world knowledge, 2) Supervised Fine-Tuning (SFT) on instruction-response pairs, and 3) Preference Alignment (RLHF or DPO) for helpfulness and safety.',
      explanation:
        'Pretraining creates a raw next-token autocomplete model. SFT teaches it to follow conversational formatting and instructions. Finally, RLHF or Direct Preference Optimization (DPO) aligns answers with human preferences to reduce hallucinations and unsafe outputs.',
      tip: 'Contrast Pretraining (self-supervised on trillions of tokens) vs SFT/RLHF (smaller curated datasets).',
    },
    {
      id: 'iq-rlhf-vs-dpo',
      level: 'Deep Dive',
      question: 'How does Direct Preference Optimization (DPO) differ from RLHF (PPO)?',
      shortAnswer:
        'Traditional RLHF trains a separate Reward Model and optimizes the LLM with PPO reinforcement learning, whereas DPO optimizes directly on chosen vs rejected preference pairs using a simpler classification-style loss.',
      explanation:
        'Training and stabilizing PPO with four concurrent models (actor, critic, reference, reward) in memory is complex and brittle. DPO mathematically reparameterizes the optimal policy so teams align models with far less VRAM and hyperparameter tuning.',
      tip: 'Say: "RLHF = explicit reward model + PPO; DPO = direct optimization on preference pairs."',
    },
  ],
  'llm-prompts-streaming': [
    {
      id: 'iq-llm-streaming',
      level: 'Common',
      question: 'Why do production LLM applications stream tokens instead of waiting for the full response?',
      shortAnswer:
        'Streaming via Server-Sent Events (SSE) reduces perceived latency (Time to First Token) from several seconds to under a second, even when full generation takes 10+ seconds.',
      explanation:
        'Because LLMs decode auto-regressively one token at a time, waiting for the final end-of-sequence token freezes the UI. Streaming flushes each generated token immediately so users start reading right away.',
      tip: 'Mention both metrics clearly: TTFT (Time To First Token) and TPS (Tokens Per Second).',
    },
    {
      id: 'iq-prompt-caching',
      level: 'Common',
      question: 'How does Prompt Prefix Caching cut LLM latency and API cost?',
      shortAnswer:
        'Prompt Caching stores the prefilled KV tensors for static prompt prefixes (long system instructions, schemas, shared docs) so repeated requests skip recomputing them.',
      explanation:
        'In multi-turn chat or document QA, thousands of system tokens stay identical across requests. Reusing cached KV states cuts Time To First Token sharply and typically earns discounted cached-input pricing.',
      tip: 'Put static instructions and tool definitions at the very top of prompts, and dynamic variables at the bottom so prefixes stay cache-friendly.',
    },
  ],
  'structured-output-memory': [
    {
      id: 'iq-structured-output',
      level: 'Must-Know',
      question: 'How do you guarantee an LLM returns valid JSON matching your application schema?',
      shortAnswer:
        'Use constrained decoding / Structured Outputs with a strict JSON Schema (or Pydantic model) plus validation retries, rather than relying only on prompt instructions.',
      explanation:
        'Asking nicely in the prompt still fails occasionally with markdown fences or extra commentary. Modern APIs constrain token sampling directly against a context-free grammar derived from your JSON Schema so every returned payload parses cleanly.',
      tip: 'Mention combining API-level JSON Schema enforcement with Pydantic validation in Python.',
    },
    {
      id: 'iq-agent-memory-types',
      level: 'Common',
      question: 'Contrast short-term conversation memory vs long-term memory in AI applications.',
      shortAnswer:
        'Short-term memory holds recent turns/state within the active thread context (sliding window or summary), while long-term memory persists user facts or episodes across sessions in a vector store or database.',
      explanation:
        'Passing an infinite chat transcript bloats cost and degrades attention ("context rot"). Production systems combine checkpointed short-term state per session with searchable long-term preference/fact storage.',
      tip: 'Mention summary trimming or token-budgeted windows for managing short-term memory.',
    },
    {
      id: 'iq-code-pydantic-retry',
      level: 'Must-Know',
      question: 'Code Question: Implement a validated Structured LLM Output helper with automatic schema retry.',
      shortAnswer:
        'Validate raw model JSON with Pydantic; on ValidationError, feed the exact error back to the LLM on retry instead of blindly re-running the identical prompt.',
      explanation:
        'Passing ValidationError details in the retry prompt fixes malformed field types or missing enums reliably within 1–2 attempts.',
      tip: 'Always cap max_retries (e.g., 2–3) and raise or fall back cleanly on persistent failure.',
      codeTitle: 'structured_retry.py',
      codeLanguage: 'python',
      code: `from pydantic import BaseModel, ValidationError

def parse_with_retry(llm_fn, prompt: str, schema: type[BaseModel], max_retries: int = 2):
    msg = prompt
    for _ in range(max_retries + 1):
        raw = llm_fn(msg)
        try:
            return schema.model_validate_json(raw)
        except ValidationError as err:
            msg = f"{prompt}\\nFix JSON validation errors:\\n{err}"
    raise ValueError("LLM failed schema validation after retries")`,
    },
  ],
  'rag-chunking-vectors': [
    {
      id: 'iq-chunk-overlap',
      level: 'Must-Know',
      question: 'Why do RAG pipelines split documents into overlapping chunks before creating embeddings?',
      shortAnswer:
        'Chunking fits LLM context limits and keeps retrieval precise, while chunk overlap prevents splitting sentences or context abruptly across chunk boundaries.',
      explanation:
        'Embedding an entire 50-page PDF into one vector blurs unrelated topics together, hurting similarity search. Splitting into ~300–800 token chunks with 10–20% overlap preserves continuity when an answer spans adjacent paragraphs.',
      tip: 'Note that parent-child retrieval (search small chunks, pass larger parent section to the LLM) solves both precision and context depth.',
    },
    {
      id: 'iq-hnsw-vector-index',
      level: 'Deep Dive',
      question: 'How do Vector Databases search millions of embeddings in milliseconds instead of brute-force scanning?',
      shortAnswer:
        'They use Approximate Nearest Neighbor (ANN) indexes like HNSW (Hierarchical Navigable Small World) graphs or IVF clusters to trade tiny recall margins for sub-10ms search.',
      explanation:
        'Exact cosine comparisons against 10 million 1536-dim vectors require O(N) scan time. HNSW builds multi-layer proximity graphs so queries hop quickly from coarse long-range neighbors straight to local dense neighbors.',
      tip: 'Remember metadata pre-filtering vs post-filtering when scoping multi-tenant RAG queries.',
    },
    {
      id: 'iq-code-sliding-chunker',
      level: 'Must-Know',
      question: 'Code Question: Write a sliding-window document chunker in Python with configurable chunk_size and overlap.',
      shortAnswer:
        'Advance the start pointer by (chunk_size - overlap) per iteration, validating step > 0 so overlap >= chunk_size cannot trigger an infinite loop.',
      explanation:
        'A classic RAG coding screen: candidates often forget the overlap < chunk_size guard or emit trailing duplicate tail chunks.',
      tip: 'Guard step = chunk_size - overlap <= 0 cleanly up front.',
      codeTitle: 'chunk_text.py',
      codeLanguage: 'python',
      code: `def chunk_words(text: str, chunk_size: int = 400, overlap: int = 60) -> list[str]:
    if overlap >= chunk_size:
        raise ValueError("overlap must be smaller than chunk_size")
    words = text.split()
    step = chunk_size - overlap
    chunks = []
    for start in range(0, len(words), step):
        piece = " ".join(words[start : start + chunk_size])
        chunks.append(piece)
        if start + chunk_size >= len(words):
            break
    return chunks`,
    },
  ],
  'hybrid-conversational-rag': [
    {
      id: 'iq-hybrid-rerank',
      level: 'Deep Dive',
      question: 'Why does Hybrid Search + Reranking outperform pure vector similarity in production RAG?',
      shortAnswer:
        'Vector search captures semantic meaning while BM25 catches exact keywords, error codes, and product IDs; a Cross-Encoder reranker then scores the merged top candidates jointly for high precision.',
      explanation:
        'Dense embeddings can miss exact part numbers (e.g., "ERR_4092"), whereas BM25 misses synonyms ("car" vs "automobile"). Combining both with Reciprocal Rank Fusion (RRF) and passing top-20 results through a slower, higher-accuracy Cross-Encoder reranker keeps the final prompt top-5 crisp.',
      tip: 'Also mention query rewriting in conversational RAG so pronouns like "how much does it cost?" expand with chat history before retrieval.',
    },
    {
      id: 'iq-lost-in-middle',
      level: 'Common',
      question: 'What is the "Lost in the Middle" phenomenon in RAG prompts, and how do you mitigate it?',
      shortAnswer:
        'LLMs pay strongest attention to information at the very beginning and very end of long contexts while overlooking passages buried in the middle; mitigate by keeping retrieved chunks few, concise, and reranked.',
      explanation:
        'Dumping 30 raw chunks into a huge prompt hides key answers mid-context and lowers factual accuracy. Reranking top candidates and placing highest-relevance passages at top/bottom bounds keeps signal sharp.',
      tip: 'Connect this directly to why Cross-Encoder rerankers (top 20 -> top 5) improve both cost and accuracy.',
    },
  ],
  'agent-tool-calling': [
    {
      id: 'iq-tool-calling-flow',
      level: 'Must-Know',
      question: 'Does an LLM execute tools directly during Tool Calling?',
      shortAnswer:
        'No — the LLM outputs a structured tool name and JSON arguments; your application runtime executes the actual code/API and sends the observation back to the model.',
      explanation:
        'Separating intent selection (the LLM) from actual execution (your backend runtime) lets you enforce permissions, validate parameters, apply rate limits, and sandbox database/API mutations safely.',
      tip: 'Highlight that deterministic tool descriptions and schemas matter as much as the prompt.',
    },
    {
      id: 'iq-mcp-protocol',
      level: 'Common',
      question: 'What problem does Model Context Protocol (MCP) solve for AI Agents?',
      shortAnswer:
        'MCP standardizes how AI applications discover and invoke external tools, resources, and prompts across integrations—avoiding N x M custom connector glue code.',
      explanation:
        'Instead of writing bespoke tool wrappers separately for every IDE, chat client, and database, an MCP server exposes standardized tool schemas and data resources any compliant host/agent can use cleanly.',
      tip: 'Compare MCP to USB-C for connecting LLM hosts to data sources and tool servers.',
    },
  ],
  'multi-agent-hitl': [
    {
      id: 'iq-hitl-agents',
      level: 'Common',
      question: 'When should an Agentic AI workflow include Human-in-the-Loop (HITL) checkpoints?',
      shortAnswer:
        'Insert HITL pause/approval gates before irreversible, high-risk, or external actions such as financial transfers, production deployments, database writes, or sending customer emails.',
      explanation:
        'Frameworks like LangGraph persist graph state at an interrupt checkpoint, pause execution, show the proposed tool arguments to a human reviewer, and resume seamlessly once approved or edited.',
      tip: 'Pair HITL with state persistence/checkpointing so long-running approvals survive server restarts.',
    },
    {
      id: 'iq-multi-agent-patterns',
      level: 'Deep Dive',
      question: 'Compare Supervisor vs Peer-to-Peer Swarm topologies in Multi-Agent systems.',
      shortAnswer:
        'In a Supervisor pattern, a central coordinator assigns tasks to specialized worker agents; in a Swarm, peers hand off control directly based on local context and skills.',
      explanation:
        'Supervisor graphs give clearer control, auditability, and centralized stop conditions for enterprise pipelines, whereas peer handoffs keep specialized domains (billing -> tech support) responsive without central bottlenecks.',
      tip: 'Note why splitting 20+ tools across smaller role-focused agents lifts tool-calling accuracy.',
    },
  ],
  'self-correcting-loops': [
    {
      id: 'iq-loop-engineering',
      level: 'Common',
      question: 'What is Loop Engineering (Writer-Reviewer-Verifier), and why does it beat single-shot prompting?',
      shortAnswer:
        'Loop Engineering iteratively refines outputs through separate generation, critique, and deterministic verification steps until quality checks pass.',
      explanation:
        'Even strong LLMs miss subtle edge cases or formatting rules on their first pass. Feeding compiler errors, unit test failures, or a separate Reviewer prompt back into the Writer loop mimics human test-driven iteration and dramatically lifts reliability.',
      tip: 'Point out that deterministic verifiers (linters, SQL dry-runs, schema validators) are more reliable than LLM-only critics.',
    },
  ],
  'loop-stop-conditions': [
    {
      id: 'iq-loop-stop',
      level: 'Must-Know',
      question: 'Why are explicit stop conditions and budgets critical in agentic loops?',
      shortAnswer:
        'Without max-iteration caps, token/cost budgets, and loop-detection breakers, an agent stuck on an unsolvable tool error can spin indefinitely and drain API credits.',
      explanation:
        'Every agent loop must enforce hard termination paths: max steps (e.g., 8 iterations), wall-clock timeout, repeated-tool-call deduplication, and graceful escalation to a fallback message when confidence stays low.',
      tip: 'Always name at least 3 guardrails: max iterations, token budget, and repeated-action detection.',
    },
    {
      id: 'iq-flaky-tools-idempotency',
      level: 'Deep Dive',
      question: 'Why should agent tools that mutate state be designed as idempotent?',
      shortAnswer:
        'Because agent retries and network timeouts can trigger the same tool call twice; idempotency keys ensure duplicate executions do not double-charge users or create duplicate tickets.',
      explanation:
        'When a tool runtime retries a timed-out HTTP POST or an agent re-invokes a step after recovery, attaching a unique step/request idempotency token guarantees at-most-once side effects.',
      tip: 'Also return actionable error hints (e.g., "date must be YYYY-MM-DD") so the agent recovers cleanly on the next turn.',
    },
    {
      id: 'iq-code-agent-guard',
      level: 'Must-Know',
      question: 'Code Question: Write a safe Agent Loop with max_steps and repeated-tool-call circuit breaking.',
      shortAnswer:
        'Track seen (tool_name, args_json) signatures inside a bounded range(max_steps) loop and abort cleanly if a tool call repeats identically.',
      explanation:
        'Preventing infinite loops in Python takes just a step limit plus a signature set tracking identical consecutive tool invocations.',
      tip: 'Sort JSON keys (`json.dumps(args, sort_keys=True)`) so identical argument dicts always hash identically.',
      codeTitle: 'safe_agent_loop.py',
      codeLanguage: 'python',
      code: `import json

def run_safe_agent(llm_step, run_tool, query: str, max_steps: int = 6):
    history, seen_calls = [query], set()
    for _ in range(max_steps):
        decision = llm_step(history)
        if decision["type"] == "final":
            return decision["answer"]
        sig = (decision["tool"], json.dumps(decision["args"], sort_keys=True))
        if sig in seen_calls:
            return "Stopped safely: repeated identical tool call detected."
        seen_calls.add(sig)
        history.append(run_tool(decision["tool"], decision["args"]))
    return "Stopped safely: max step budget reached."`,
    },
  ],
  'routing-guardrails': [
    {
      id: 'iq-harness-routing',
      level: 'Common',
      question: 'What is Harness Engineering, and how do routing and guardrails cut cost while improving safety?',
      shortAnswer:
        'Harness Engineering wraps the LLM in deterministic software controls—routing simple tasks to small fast models, filtering prompt injections/PII via guardrails, and handling retries.',
      explanation:
        'Sending every FAQ lookup to a frontier reasoning model wastes latency and money. A lightweight classifier/router dispatches simple queries to a mini model and complex reasoning to a frontier model, while input/output guardrails block PII leakage and jailbreaks.',
      tip: 'Think of the model as the CPU and the harness as the operating system around it.',
    },
    {
      id: 'iq-prompt-injection',
      level: 'Must-Know',
      question: 'What is Indirect Prompt Injection in RAG/Agents, and how do you defend against it?',
      shortAnswer:
        'Indirect Prompt Injection hides malicious instructions inside retrieved web pages, emails, or PDFs so the agent executes attacker tool calls; defend via least-privilege tools, HITL gates, and input/output isolation.',
      explanation:
        'Because LLMs blend system prompts and retrieved untrusted text in one token stream, prompt rules alone cannot stop clever injections. Defense-in-depth restricts tool permissions per user, sanitizes retrieved snippets, and requires human approval before sensitive actions.',
      tip: 'State clearly: never rely solely on "ignore malicious instructions" prompts to stop injection.',
    },
  ],
  'tracing-observability': [
    {
      id: 'iq-agent-tracing',
      level: 'Common',
      question: 'What telemetry should you capture when tracing a multi-step AI agent in production?',
      shortAnswer:
        'Capture hierarchical trace spans covering every prompt, retrieved document, tool call, latency, token usage, cost, and final guardrail or eval outcome.',
      explanation:
        'Unlike stateless REST APIs, agent behavior is non-deterministic across steps. OpenTelemetry-style spans let engineers pinpoint whether a wrong answer came from bad chunk retrieval, malformed tool JSON, or reasoning drift.',
      tip: 'Highlight parent trace IDs linking user session -> retrieval -> LLM calls -> tool calls.',
    },
    {
      id: 'iq-code-hybrid-rrf',
      level: 'Deep Dive',
      question: 'Code Question: Implement Reciprocal Rank Fusion (RRF) in Python to merge BM25 and Vector rankings.',
      shortAnswer:
        'Sum 1 / (k + rank) across every ranked list per document ID (commonly k = 60) and sort descending by fused score.',
      explanation:
        'Because BM25 scores (unbounded) and Cosine Similarity (0 to 1) live on incompatible scales, RRF uses rank positions cleanly without score calibration.',
      tip: 'Standard k=60 dampens huge differences between rank 1 and rank 2 while rewarding docs appearing high in both lists.',
      codeTitle: 'reciprocal_rank_fusion.py',
      codeLanguage: 'python',
      code: `from collections import defaultdict

def rrf_merge(ranked_lists: list[list[str]], k: int = 60) -> list[str]:
    scores = defaultdict(float)
    for docs in ranked_lists:
        for rank, doc_id in enumerate(docs, start=1):
            scores[doc_id] += 1.0 / (k + rank)
    return sorted(scores, key=scores.get, reverse=True)`,
    },
  ],
  'model-quantization': [
    {
      id: 'iq-quantization-vram',
      level: 'Must-Know',
      question: 'How much GPU memory does quantization save on a 7B parameter LLM?',
      shortAnswer:
        'At 16-bit precision (FP16/BF16), 7B weights take ~14 GB VRAM; 8-bit cuts weights to ~7 GB, and 4-bit quantization compresses weights to ~3.5 GB (plus KV-cache/activations).',
      explanation:
        'Each weight in FP16 uses 2 bytes (7B x 2 bytes ≈ 14 GB). Converting weights to 4-bit integers (0.5 bytes per parameter) cuts weight storage by 4x, letting developer GPUs or laptops run capable local models smoothly with minimal accuracy loss.',
      tip: 'Always mention KV-cache memory grows with context length and batch size on top of static weights.',
    },
    {
      id: 'iq-ptq-vs-qat',
      level: 'Deep Dive',
      question: 'Compare Post-Training Quantization (PTQ) vs Quantization-Aware Training (QAT).',
      shortAnswer:
        'PTQ compresses an already-trained model cheaply using a small calibration set, while QAT simulates quantization noise during training for higher accuracy at ultra-low bit-widths.',
      explanation:
        'PTQ (such as AWQ or GPTQ) takes minutes/hours with zero full retraining and works cleanly for 8-bit and 4-bit models. QAT costs much more compute but shines when compressing models tightly (e.g., 4-bit or ternary weights on small SLMs).',
      tip: 'Mention AWQ (Activation-aware Weight Quantization) preserves salient 1% weights so 4-bit accuracy stays sharp.',
    },
  ],
  'lora-qlora-finetuning': [
    {
      id: 'iq-lora-qlora',
      level: 'Must-Know',
      question: 'How do LoRA and QLoRA enable fine-tuning large LLMs on consumer GPUs?',
      shortAnswer:
        'LoRA freezes base weights and trains tiny low-rank adapter matrices (A x B), while QLoRA stores the frozen base weights in 4-bit NF4 precision to slash optimizer and weight VRAM further.',
      explanation:
        'Full fine-tuning updates billions of parameters and stores massive optimizer states. LoRA approximates weight updates ΔW = B·A using rank r << d, reducing trainable parameters by ~99%. QLoRA adds 4-bit NormalFloat quantization + paged optimizers to fit 7B–70B runs on a single GPU.',
      tip: 'Remember: after training, LoRA adapters can even be merged back into W so inference adds zero extra latency.',
    },
    {
      id: 'iq-catastrophic-forgetting',
      level: 'Common',
      question: 'What is Catastrophic Forgetting in LLM fine-tuning, and how do LoRA and data mixing prevent it?',
      shortAnswer:
        'Catastrophic forgetting occurs when narrow fine-tuning overwrites a model’s general reasoning skills; prevent it using small LoRA ranks, low learning rates, and mixing general instruction examples into training data.',
      explanation:
        'Over-optimizing all weights on a tiny specialized JSON dataset erases broad world knowledge. Constraining updates to low-rank adapters with 10–20% general replay data preserves baseline capabilities alongside the new skill.',
      tip: 'Always benchmark general capability prompts alongside your domain eval set after fine-tuning.',
    },
  ],
  'llm-evals-metrics': [
    {
      id: 'iq-rag-evals',
      level: 'Must-Know',
      question: 'How do you evaluate a RAG or LLM pipeline before shipping changes to production?',
      shortAnswer:
        'Run automated eval suites over a golden test dataset measuring Retrieval Recall, Faithfulness (grounded in context), Answer Relevance, and format compliance via deterministic checks plus LLM-as-a-Judge.',
      explanation:
        'Vibe-checking 5 prompts manually misses silent regressions when you tweak chunk size or swap models. Automated evals score both retrieval (did we fetch the right doc?) and generation (did the answer invent facts outside the retrieved doc?) on every pull request.',
      tip: 'Separate Retrieval metrics (Context Precision/Recall) from Generation metrics (Faithfulness/Relevance).',
    },
    {
      id: 'iq-llm-judge-bias',
      level: 'Deep Dive',
      question: 'What biases affect LLM-as-a-Judge evaluations, and how do teams calibrate them?',
      shortAnswer:
        'LLM judges exhibit verbosity bias (favoring longer answers), position bias (favoring the first option), and self-preference; mitigate by swapping A/B order, using binary rubrics, and calibrating against human labels.',
      explanation:
        'Asking an LLM to score 1–10 scales arbitrarily leads to noisy comparisons. Defining strict checklist rubrics (pass/fail per criterion) and verifying correlation (Cohen’s kappa) with domain experts turns judges into dependable CI signals.',
      tip: 'Pairwise randomized A/B position swapping eliminates order bias immediately.',
    },
  ],
  'gateways-cost-latency': [
    {
      id: 'iq-ai-gateway',
      level: 'Common',
      question: 'Why do engineering teams place an AI Gateway in front of LLM providers?',
      shortAnswer:
        'An AI Gateway centralizes API key security, provider fallback routing, rate limiting, semantic caching, and unified cost/latency observability across multiple models.',
      explanation:
        'If OpenAI or Gemini experiences a regional outage or rate-limit spike, the gateway automatically fails over to a backup model without app downtime, while semantic caching serves repeated queries in milliseconds at zero token cost.',
      tip: 'Emphasize zero code-change model switching and centralized spend caps per team or tenant.',
    },
    {
      id: 'iq-ttft-tpot-pagedattention',
      level: 'Deep Dive',
      question: 'Explain TTFT vs TPOT (Inter-Token Latency) and how continuous batching / PagedAttention speed up serving.',
      shortAnswer:
        'TTFT measures prefill wait until the first token streams; TPOT measures generation speed per subsequent token. Continuous batching and PagedAttention prevent GPU idle stalls and KV-cache memory fragmentation.',
      explanation:
        'Static request batching forces fast requests to wait for the slowest prompt in a batch, and contiguous KV allocation wastes up to 60–80% VRAM. PagedAttention manages KV blocks like OS virtual memory pages while continuous batching inserts new requests immediately as tokens finish.',
      tip: 'Prefill (prompt processing) is compute-bound (affects TTFT); Decoding (token-by-token) is memory-bandwidth-bound (affects TPOT).',
    },
  ],
};
