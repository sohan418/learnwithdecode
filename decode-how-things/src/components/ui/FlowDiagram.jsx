import { Badge, Card, CardBody, CardHeader } from './index';
import './FlowDiagram.css';

const DIAGRAMS = {
  'ai-ml-flow': {
    title: 'Flowchart: Traditional Code vs AI Learning',
    caption: 'Traditional software follows fixed human rules; Machine Learning discovers rules from data examples.',
    rows: [
      {
        label: 'Traditional Code',
        nodes: ['Input Data', 'Human Rules (if/else)', 'Fixed Output'],
      },
      {
        label: 'Machine Learning',
        nodes: ['Training Data + Labels', 'Model Learns Patterns', 'Trained Model -> Predictions'],
      },
    ],
  },
  'vector-flow': {
    title: 'Flowchart: Text/Image to Vector Similarity',
    caption: 'Raw data is encoded into vectors so distance formulas can measure meaning.',
    rows: [
      {
        label: 'Pipeline',
        nodes: ['Raw Input ("Puppy")', 'Feature Encoder', 'Vector [0.88, 0.21]', 'Cosine Similarity Score'],
      },
    ],
  },
  'neuron-flow': {
    title: 'Flowchart: Single Neuron Forward Pass',
    caption: 'Inputs are weighted, summed with bias, and squashed through an activation function.',
    rows: [
      {
        label: 'Forward Pass',
        nodes: ['Inputs (x1, x2)', 'Multiply Weights (w1, w2)', 'Sum + Bias (z)', 'Activation f(z) -> Output'],
      },
    ],
  },
  'activation-flow': {
    title: 'Flowchart: Why Non-Linear Activation Matters',
    caption: 'Each layer bends the decision boundary so deep networks can model complex shapes.',
    rows: [
      {
        label: 'Layer Step',
        nodes: ['Linear Sum (z)', 'Non-Linear Bend (ReLU/Sigmoid)', 'Richer Feature Output'],
      },
    ],
  },
  'loss-flow': {
    title: 'Flowchart: Grading Predictions with Loss',
    caption: 'Comparing predicted probability against ground truth produces a numeric error signal.',
    rows: [
      {
        label: 'Evaluation',
        nodes: ['Model Prediction (0.85)', 'True Label (1.0)', 'Loss Function (MSE / CE)', 'Error Score'],
      },
    ],
  },
  'training-loop-flow': {
    title: 'Flowchart: The Neural Network Training Loop',
    caption: 'Models improve iteratively by repeating Forward -> Loss -> Backprop -> Weight Update.',
    rows: [
      {
        label: 'Epoch Cycle',
        nodes: ['1. Forward Pass', '2. Compute Loss', '3. Backprop Gradients', '4. Update Weights (-lr * grad)'],
      },
    ],
  },
  'mlp-flow': {
    title: 'Flowchart: Deep Feature Hierarchy',
    caption: 'Each hidden layer combines simple patterns into higher-level concepts.',
    rows: [
      {
        label: 'Deep Layers',
        nodes: ['Raw Pixels', 'Layer 1: Edges', 'Layer 2: Shapes', 'Layer 3: Object ("Cat")'],
      },
    ],
  },
  'overfit-flow': {
    title: 'Flowchart: Train vs Validation Split',
    caption: 'Testing on unseen validation data detects memorization before deployment.',
    rows: [
      {
        label: 'Dataset Split',
        nodes: ['80% Training Data -> Fit Weights', '20% Validation Data -> Check Unseen Error', 'Stop at Sweet Spot'],
      },
    ],
  },
  'tokenizer-flow': {
    title: 'Flowchart: Text to Token IDs',
    caption: 'Prompts split into subword chunks mapped to vocabulary integers before entering the model.',
    rows: [
      {
        label: 'Tokenization',
        nodes: ['User Prompt Text', 'Subword BPE Split', 'Integer Token IDs', 'Embedding Vectors'],
      },
    ],
  },
  'attention-flow': {
    title: 'Flowchart: Scaled Dot-Product Self-Attention',
    caption: 'Each word queries every other word in the sentence to gather relevant context.',
    rows: [
      {
        label: 'Attention',
        nodes: ['Token -> Q, K, V', 'Dot Product (Q·K / √d)', 'Softmax Weights', 'Weighted Sum of V'],
      },
    ],
  },
  'rag-agent-flow': {
    title: 'Flowchart: RAG & AI Agent Loop',
    caption: 'Agents combine private vector search with external tool calls until ready to answer.',
    rows: [
      {
        label: 'Agent Cycle',
        nodes: ['User Query', 'Vector DB Retrieval (RAG)', 'LLM Thought -> Tool Call', 'Grounded Final Answer'],
      },
    ],
  },
  'https-flow': {
    title: 'Flowchart: Browser to HTTPS Server',
    caption: 'DNS resolution, TCP 3-way handshake, and TLS encryption happen before HTTP data flows.',
    rows: [
      {
        label: 'Connection',
        nodes: ['DNS Lookup -> IP', 'TCP SYN / ACK', 'TLS 1.3 Keys', 'Encrypted HTTP/2 Data'],
      },
    ],
  },
  'btree-flow': {
    title: 'Flowchart: B-Tree Index Search',
    caption: 'Balanced index pages skip millions of unrelated rows in just a few comparisons.',
    rows: [
      {
        label: 'Index Lookup',
        nodes: ['Query Key (62)', 'Root Page [35 | 70]', 'Branch (35 < 62 <= 70)', 'Leaf Row Found'],
      },
    ],
  },
  'softmax-flow': {
    title: 'Flowchart: Next-Token Sampling Pipeline',
    caption: 'Logits are scaled by Temperature T and converted into probabilities via Softmax.',
    rows: [
      {
        label: 'Sampling',
        nodes: ['Raw Logits', 'Divide by Temp (T)', 'Softmax Probabilities', 'Sample Next Token'],
      },
    ],
  },
  'genai-vs-agentic-flow': {
    title: 'Flowchart: GenAI Chatbot vs AI Agent vs Agentic Workflow',
    caption: 'Capabilities grow from one-turn text prediction to tool execution and autonomous multi-step planning.',
    rows: [
      {
        label: 'Generative AI',
        nodes: ['Single Prompt', 'LLM Forward Pass', 'Static Response'],
      },
      {
        label: 'Agentic AI',
        nodes: ['Goal Input', 'Plan Steps', 'Select Tools & Memory', 'Verify Result & Adapt'],
      },
    ],
  },
  'llm-training-pipeline': {
    title: 'Flowchart: How Modern LLMs Are Built',
    caption: 'Base next-token prediction becomes a helpful assistant through supervised tuning and preference alignment.',
    rows: [
      {
        label: 'Training Stages',
        nodes: ['Trillions of Raw Tokens', 'Pretraining (Base Model)', 'Supervised Fine-Tuning (SFT)', 'RLHF / DPO Alignment'],
      },
    ],
  },
  'structured-output-flow': {
    title: 'Flowchart: Reliable Structured Output Pipeline',
    caption: 'Schema validation turns free-form LLM text into predictable JSON objects your code can consume safely.',
    rows: [
      {
        label: 'JSON Enforcement',
        nodes: ['System Schema + Prompt', 'Constrained Decoding', 'JSON Schema Validator', 'Typed App Object'],
      },
    ],
  },
  'hybrid-rag-flow': {
    title: 'Flowchart: Hybrid RAG + Reranking Pipeline',
    caption: 'Combining keyword search (BM25) with semantic vectors and a reranker sharply boosts retrieval accuracy.',
    rows: [
      {
        label: 'Ingestion',
        nodes: ['Source Docs', 'Overlap Chunks', 'Embeddings + Keyword Index'],
      },
      {
        label: 'Retrieval',
        nodes: ['Rewritten Query', 'BM25 + Vector Search', 'Cross-Encoder Rerank', 'Cited LLM Answer'],
      },
    ],
  },
  'loop-engineering-flow': {
    title: 'Flowchart: Writer-Reviewer-Verifier Loop',
    caption: 'Iterative loops catch bugs and factual gaps before surfacing the final output.',
    rows: [
      {
        label: 'Self-Correction',
        nodes: ['Draft Output (Writer)', 'Critique Checks (Reviewer)', 'Pass Verifier?', 'Revise or Stop Safely'],
      },
    ],
  },
  'harness-engineering-flow': {
    title: 'Flowchart: Production AI Harness Architecture',
    caption: 'A model harness handles routing, safety guardrails, retries, and full trace telemetry around the LLM.',
    rows: [
      {
        label: 'Harness Layer',
        nodes: ['User Request', 'Input Guardrail & Router', 'LLM + Tool Runtime', 'Output Check + Trace Log'],
      },
    ],
  },
  'qlora-flow': {
    title: 'Flowchart: QLoRA Memory-Efficient Fine-Tuning',
    caption: 'Freeze the quantized 4-bit base model and train only tiny low-rank adapter matrices.',
    rows: [
      {
        label: 'QLoRA Pass',
        nodes: ['Input Hidden State', '4-Bit Frozen Base (W)', 'Trainable Low-Rank (A x B)', 'Merged Output'],
      },
    ],
  },
  'llmops-gateway-flow': {
    title: 'Flowchart: Production AI Gateway & LLMOps',
    caption: 'Gateways unify caching, provider fallback, rate limits, and cost/latency telemetry.',
    rows: [
      {
        label: 'Gateway Flow',
        nodes: ['App Request', 'Semantic Cache Check', 'Route + Fallback Provider', 'Log Latency, Cost & Eval'],
      },
    ],
  },
  'english-thinking-flow': {
    title: 'Flowchart: Word Translation vs Fluent Chunk Speaking',
    caption: 'Fluent speakers recall complete phrase chunks directly instead of translating word-for-word.',
    rows: [
      {
        label: 'Slow Habit',
        nodes: ['Hindi Thought', 'Word-by-Word Translate', 'Hesitate & Doubt Grammar'],
      },
      {
        label: 'Fluent Habit',
        nodes: ['Intent ("Ask politely")', 'Phrase Chunk ("Could you share...")', 'Speak Smoothly + Pause'],
      },
    ],
  },
  'star-interview-flow': {
    title: 'Flowchart: Structured 60-Second Answer Flow',
    caption: 'Keep your listener engaged by moving cleanly from context to your action and measurable impact.',
    rows: [
      {
        label: 'STAR Answer',
        nodes: ['Situation (1–2 lines)', 'Task (Your Goal)', 'Action ("I designed...")', 'Result (% Impact)'],
      },
    ],
  },
};

export function FlowDiagram({ diagramId }) {
  const diagram = DIAGRAMS[diagramId];
  if (!diagram) return null;

  return (
    <Card>
      <CardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <strong style={{ fontSize: '0.92rem', color: 'var(--text-primary)' }}>
            {diagram.title}
          </strong>
          <Badge variant="secondary" size="sm">Visual Flowchart</Badge>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
          {diagram.caption}
        </p>
      </CardHeader>
      <CardBody>
        <div className="dc-diagram-wrap" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {diagram.rows.map((row, rIdx) => (
            <div key={rIdx} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {diagram.rows.length > 1 && (
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  {row.label}
                </span>
              )}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                {row.nodes.map((node, nIdx) => {
                  const isLast = nIdx === row.nodes.length - 1;
                  return (
                    <div key={nIdx} className="dc-row-wrap">
                      <div className={`dc-flow-node ${isLast ? 'dc-flow-node-end' : ''}`}>
                        {node}
                      </div>
                      {!isLast && (
                        <span style={{ color: 'var(--brand-primary)', fontWeight: 800, fontSize: '1rem' }} aria-hidden="true">
                          &rarr;
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
}
