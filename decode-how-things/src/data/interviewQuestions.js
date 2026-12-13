import { ENGLISH_INTERVIEW_QUESTIONS } from './englishInterviewQuestions';
import { GENAI_INTERVIEW_QUESTIONS } from './genaiAgenticInterviewQuestions';

export const INTERVIEW_QUESTIONS_BY_LESSON = {
  'what-is-ai': [
    {
      id: 'iq-ai-ml-dl',
      level: 'Must-Know',
      question: 'What is the difference between AI, Machine Learning, and Deep Learning?',
      shortAnswer:
        'AI is the broad goal of smart machines; Machine Learning is AI that learns from data; Deep Learning is ML using multi-layer neural networks.',
      explanation:
        'Think of concentric circles: Artificial Intelligence includes rule-based systems and search. Machine Learning learns statistical patterns from examples instead of hard-coded rules. Deep Learning scales ML with layered neural networks capable of processing raw images, audio, and text.',
      tip: 'Give one quick example for each: chess rules (AI), spam filter (ML), Face ID or LLMs (Deep Learning).',
    },
    {
      id: 'iq-sup-unsup',
      level: 'Common',
      question: 'Compare Supervised, Unsupervised, and Reinforcement Learning.',
      shortAnswer:
        'Supervised uses labeled answers, Unsupervised finds hidden structure in unlabeled data, and Reinforcement learns via trial, error, and rewards.',
      explanation:
        'In Supervised learning (classification/regression), every input has a target label. In Unsupervised learning (clustering, dimensionality reduction), the model discovers groupings on its own. In Reinforcement learning, an agent takes actions in an environment to maximize cumulative reward.',
      tip: 'Mention that modern LLMs combine unsupervised pre-training with supervised fine-tuning (SFT) and RLHF.',
    },
    {
      id: 'iq-bias-variance',
      level: 'Must-Know',
      question: 'What is the Bias-Variance Trade-Off in Machine Learning?',
      shortAnswer:
        'High bias means an overly simple model underfits the data; high variance means an overly flexible model overfits noise and fails on unseen test samples.',
      explanation:
        'Total generalization error decomposes into Bias squared (systematic error from wrong assumptions), Variance (sensitivity to small fluctuations in training samples), and irreducible noise. Tuning model capacity, regularization, or ensembling balances both.',
      tip: 'Give concrete fixes: increase capacity/features for high bias; add data, regularization, or pruning for high variance.',
    },
  ],
  'vectors-and-features': [
    {
      id: 'iq-cosine-vs-euclidean',
      level: 'Must-Know',
      question: 'Why is Cosine Similarity preferred over Euclidean Distance for text embeddings?',
      shortAnswer:
        'Cosine similarity measures vector direction (semantic meaning) rather than vector length, making it robust to document size.',
      explanation:
        'A long article and a short summary about the same topic have different magnitudes in frequency/raw space, so Euclidean distance sees them as far apart. Cosine similarity normalizes by length and compares only the angle between embeddings.',
      tip: 'Also note that when embeddings are L2-normalized to unit length, Cosine Similarity equals the Dot Product.',
    },
    {
      id: 'iq-feature-scaling',
      level: 'Common',
      question: 'When should you use Standardization (Z-score) vs Min-Max Normalization?',
      shortAnswer:
        'Use Min-Max scaling to bound features cleanly into [0, 1] for bounded inputs/images; use Z-score Standardization (mean 0, std 1) when outliers exist or algorithms assume centered features.',
      explanation:
        'Gradient descent converges slowly when one feature ranges 0–100,000 and another ranges 0–1 because loss contours stretch into narrow ellipses. Z-score standardization resists extreme outliers far better than Min-Max compression.',
      tip: 'Note that tree-based models (XGBoost, Random Forest) are scale-invariant, whereas neural networks, SVMs, and k-NN require scaling.',
    },
    {
      id: 'iq-code-cosine-python',
      level: 'Must-Know',
      question: 'Code Question: Implement Cosine Similarity between two vectors in pure Python, safely handling zero vectors.',
      shortAnswer:
        'Compute dot(a, b) / (norm(a) * norm(b)) and return 0.0 when either Euclidean norm is zero to avoid ZeroDivisionError.',
      explanation:
        'Interviewers test both the mathematical formula and edge-case defense (mismatched lengths or an all-zero vector in sparse/empty embeddings).',
      tip: 'Always check denom == 0 before dividing — missing that guard is a common interview fail.',
      codeTitle: 'cosine_similarity.py',
      codeLanguage: 'python',
      code: `import math

def cosine_similarity(a: list[float], b: list[float]) -> float:
    if len(a) != len(b):
        raise ValueError("Vectors must have equal length")
    dot = sum(x * y for x, y in zip(a, b))
    norm_a = math.sqrt(sum(x * x for x in a))
    norm_b = math.sqrt(sum(y * y for y in b))
    denom = norm_a * norm_b
    return dot / denom if denom != 0 else 0.0`,
    },
  ],
  'single-neuron': [
    {
      id: 'iq-bias-role',
      level: 'Must-Know',
      question: 'Why does an artificial neuron need a bias term in addition to weights?',
      shortAnswer:
        'Bias shifts the activation threshold independently of the inputs, allowing the decision boundary to move away from the origin.',
      explanation:
        'Without bias (b = 0), the weighted sum w·x is always 0 when all inputs are 0, forcing every separating line/hyperplane through the origin. Adding bias b lets the neuron fire even with zero inputs or delay firing until signals exceed a threshold.',
      tip: 'Compare it directly to the y-intercept c in y = mx + c.',
    },
    {
      id: 'iq-xor-linear',
      level: 'Common',
      question: 'Why can a single perceptron never solve the XOR logic gate?',
      shortAnswer:
        'A single perceptron can only draw one straight linear boundary, whereas XOR classes are not linearly separable in 2D space.',
      explanation:
        'For inputs (0,0)->0, (1,1)->0 and (0,1)->1, (1,0)->1, no single straight line separates 1s from 0s. Adding a hidden layer with non-linear activations bends space into a higher representation where XOR becomes linearly separable.',
      tip: 'This historical limitation motivated Multi-Layer Perceptrons (MLPs) and Deep Learning.',
    },
  ],
  'activation-functions': [
    {
      id: 'iq-why-nonlinearity',
      level: 'Must-Know',
      question: 'What happens if you remove all non-linear activation functions from a deep neural network?',
      shortAnswer:
        'Any number of stacked linear layers collapses mathematically into a single linear transformation, so the network cannot learn non-linear patterns.',
      explanation:
        'Multiplying matrices W2(W1x) equals (W2W1)x = W_combined·x. Without non-linear bends like ReLU or GELU between layers, a 100-layer network has the exact same expressive power as a single-layer linear model.',
      tip: 'Follow up by mentioning ReLU solves vanishing gradients for positive inputs compared to Sigmoid.',
    },
    {
      id: 'iq-relu-gelu-dying',
      level: 'Deep Dive',
      question: 'What is the Dying ReLU problem, and why do Transformers prefer GELU or SwiGLU?',
      shortAnswer:
        'If a ReLU neuron receives negative inputs for every sample, its gradient stays zero forever so it stops updating; GELU/SwiGLU keep smooth non-zero gradients near zero.',
      explanation:
        'ReLU(x) = max(0, x) outputs exact 0 and slope 0 for all x <= 0. If large negative weight updates push a unit permanently below zero, it never recovers. Smooth activations like GELU allow slight negative flow and improve gradient dynamics in deep Transformers.',
      tip: 'Mention LeakyReLU or lower learning rates as quick fixes for dying ReLU in standard MLPs.',
    },
  ],
  'loss-functions': [
    {
      id: 'iq-mse-vs-ce',
      level: 'Must-Know',
      question: 'When should you use Cross-Entropy Loss instead of Mean Squared Error (MSE)?',
      shortAnswer:
        'Use MSE for continuous regression values and Cross-Entropy for classification probabilities.',
      explanation:
        'Cross-Entropy measures divergence between predicted probabilities and true class labels, producing strong gradients even when a Sigmoid/Softmax prediction is confidently wrong. MSE with Sigmoid can suffer from tiny gradients when predictions saturate near 0 or 1.',
      tip: 'State the rule of thumb clearly: Regression = MSE/MAE, Classification = Cross-Entropy.',
    },
    {
      id: 'iq-ce-gradient',
      level: 'Deep Dive',
      question: 'Why does Softmax + Cross-Entropy produce such a clean gradient during backpropagation?',
      shortAnswer:
        'The derivative of Softmax combined with Cross-Entropy simplifies cleanly to (predicted_probability - true_label), preventing gradient saturation.',
      explanation:
        'Logarithms in Cross-Entropy cancel the exponentials inside Softmax when differentiating, leaving a direct linear error signal (p - y). When the model is confidently wrong (p=0.01 when y=1), the gradient magnitude stays large so weights correct rapidly.',
      tip: 'Always pass raw logits to framework functions like CrossEntropyLoss rather than applying Softmax manually twice.',
    },
  ],
  'gradient-descent': [
    {
      id: 'iq-learning-rate',
      level: 'Must-Know',
      question: 'How does the learning rate affect Gradient Descent training?',
      shortAnswer:
        'Too low makes training painfully slow or stuck in local plateaus; too high causes overshooting and diverging loss.',
      explanation:
        'Each weight update moves by -lr * gradient. A well-tuned learning rate (or adaptive optimizer like Adam with warmup/cosine decay) descends smoothly to a flat minimum without bouncing out of the valley.',
      tip: 'Mention learning rate schedulers or AdamW if asked how teams tune it in practice.',
    },
    {
      id: 'iq-vanishing-grad',
      level: 'Deep Dive',
      question: 'What is the Vanishing Gradient problem?',
      shortAnswer:
        'During backpropagation through many layers, repeated multiplication of small derivatives (< 1) shrinks early-layer gradients toward zero so they stop learning.',
      explanation:
        'Sigmoid has a maximum derivative of 0.25. Multiplying 0.25 across 10 layers shrinks the signal exponentially. Modern architectures prevent this using ReLU/GELU activations, Residual (skip) connections, and Layer/Batch Normalization.',
      tip: 'Always pair the problem with the 3 fixes: ReLU, Residual connections, and Normalization.',
    },
    {
      id: 'iq-adamw-vs-sgd',
      level: 'Common',
      question: 'Compare SGD with Momentum vs AdamW — why does AdamW dominate Transformer training?',
      shortAnswer:
        'SGD applies one global step size with momentum, whereas AdamW adapts per-parameter learning rates using first/second gradient moments and decouples L2 weight decay properly.',
      explanation:
        'Attention layers and embedding matrices have wildly varying gradient scales across parameters. AdamW scales updates individually per weight so rare tokens still train reliably, while decoupled weight decay stops regularization from interacting badly with adaptive step scaling.',
      tip: 'Emphasize "decoupled weight decay" — that is the exact W difference between Adam and AdamW.',
    },
    {
      id: 'iq-code-zero-grad-bug',
      level: 'Must-Know',
      question: 'Code Debug Question: What happens in this PyTorch training loop if optimizer.zero_grad() is missing?',
      shortAnswer:
        'Gradients accumulate (.grad += new_grad) across every mini-batch step instead of resetting, corrupting weight updates and diverging training.',
      explanation:
        'PyTorch accumulates gradients by default on loss.backward() (useful for gradient accumulation over large effective batches). Without optimizer.zero_grad(set_to_none=True), old gradients leak into every subsequent step.',
      tip: 'Bonus: mention optimizer.zero_grad(set_to_none=True) saves memory traffic vs zeroing tensors in-place.',
      codeTitle: 'pytorch_training_loop.py',
      codeLanguage: 'python',
      code: `for xb, yb in dataloader:
    optimizer.zero_grad(set_to_none=True)  # REQUIRED: clear previous gradients
    preds = model(xb)
    loss = criterion(preds, yb)
    loss.backward()
    optimizer.step()`,
    },
  ],
  'hidden-layers': [
    {
      id: 'iq-depth-vs-width',
      level: 'Common',
      question: 'Why do deep networks (more layers) often outperform very wide single-layer networks?',
      shortAnswer:
        'Depth builds hierarchical features compositionally, reusing lower-level patterns exponentially more efficiently than one wide layer.',
      explanation:
        'While a single infinitely wide layer can theoretically approximate any function, deep layers learn edges -> shapes -> objects sequentially, requiring far fewer parameters and generalizing better on structured real-world data.',
      tip: 'Cite computer vision or language hierarchies as concrete proof.',
    },
    {
      id: 'iq-batchnorm-vs-layernorm',
      level: 'Deep Dive',
      question: 'Why do Transformers use LayerNorm (or RMSNorm) instead of BatchNorm?',
      shortAnswer:
        'BatchNorm normalizes across the batch dimension and struggles with variable sequence lengths and small batches, while LayerNorm/RMSNorm normalizes independently across features per token.',
      explanation:
        'In NLP and LLM inference, batch sizes can be 1 and sequences vary in length. LayerNorm works identically during training and single-token autoregressive decoding with zero cross-batch dependency; RMSNorm simplifies it further by omitting mean subtraction.',
      tip: 'Remember: BatchNorm = normalize across batch (CNNs); LayerNorm/RMSNorm = normalize across hidden dims per token (LLMs).',
    },
  ],
  'overfitting-regularization': [
    {
      id: 'iq-overfitting-fixes',
      level: 'Must-Know',
      question: 'How do you detect and fix overfitting in a machine learning model?',
      shortAnswer:
        'Overfitting shows low training loss alongside rising validation loss; fix it with more data, regularization (L2/Dropout), early stopping, or simpler models.',
      explanation:
        'When a high-capacity model memorizes noise in the training set, it fails on unseen validation samples. Monitoring the validation curve reveals the exact point to apply Early Stopping, Dropout, weight decay, or data augmentation.',
      tip: 'Always mention checking both Train and Validation metrics together.',
    },
    {
      id: 'iq-l1-vs-l2-dropout',
      level: 'Common',
      question: 'Compare L1 vs L2 Regularization and explain how Dropout prevents overfitting.',
      shortAnswer:
        'L1 shrinks unimportant weights to exact zero (feature selection), L2 shrinks all weights smoothly toward zero, and Dropout randomly zeroes activations during training to prevent neuron co-adaptation.',
      explanation:
        'L1 adds |w| penalty producing sparse models, while L2 adds w^2 penalizing large extreme weights. Dropout forces the network to learn redundant distributed representations rather than relying on one memorized path, and is turned off at inference time.',
      tip: 'Point out inverted dropout scales kept activations by 1/(1-p) during training so test time needs no rescaling.',
    },
  ],
  tokenization: [
    {
      id: 'iq-bpe-tokens',
      level: 'Must-Know',
      question: 'Why do LLMs use subword tokenization (like BPE) instead of words or characters?',
      shortAnswer:
        'Subwords balance vocabulary size and sequence length: common words stay whole while rare words split cleanly without unknown-token errors.',
      explanation:
        'Word-level vocabularies explode in size and fail on typos/new words. Character-level sequences become too long for attention’s O(N²) cost. Byte-Pair Encoding (BPE) merges frequent character pairs to get the best of both worlds.',
      tip: 'Mention why this explains LLM quirks like struggling to count letters in "strawberry".',
    },
    {
      id: 'iq-context-quadratic',
      level: 'Common',
      question: 'Why do long context windows increase LLM latency and memory so rapidly?',
      shortAnswer:
        'Standard Self-Attention compares every token to every other token, giving O(N²) compute and memory scaling with sequence length N alongside linear KV-cache growth.',
      explanation:
        'Doubling sequence length N quadruples raw N x N attention score computations in naive attention and doubles the cached Key/Value vectors stored in GPU VRAM for decoding.',
      tip: 'Mention FlashAttention (tiling in fast GPU SRAM) and Grouped-Query Attention (GQA) as key mitigations.',
    },
  ],
  'self-attention': [
    {
      id: 'iq-qkv-attention',
      level: 'Must-Know',
      question: 'Explain Query, Key, and Value in Self-Attention simply.',
      shortAnswer:
        'Query is what a token seeks, Key is what a token advertises, and Value is the information shared once attention weights match Query to Key.',
      explanation:
        'Think of searching a library: your search phrase is the Query, book titles are Keys, and the book contents are Values. Softmax(Q·K^T / sqrt(d_k)) turns match scores into weights summing to 1, then blends the Values.',
      tip: 'Remember why we divide by sqrt(d_k): to stop large dot products from saturating Softmax.',
    },
    {
      id: 'iq-multihead-kvcache',
      level: 'Deep Dive',
      question: 'What do Multi-Head Attention and the KV Cache each solve in Transformers?',
      shortAnswer:
        'Multi-Head Attention lets the model track different syntactic/semantic relationships in parallel subspaces, while the KV Cache avoids recomputing past Key/Value vectors during token generation.',
      explanation:
        'One attention head might link pronouns to nouns while another tracks verb tense or positional distance. During autoregressive decoding, caching already-computed K and V tensors reduces per-token step compute from O(N^2) down to O(N).',
      tip: 'Contrast training (parallel across sequence, no KV cache needed) vs inference (sequential decoding, KV cache critical).',
    },
    {
      id: 'iq-code-scaled-attention',
      level: 'Deep Dive',
      question: 'Code Question: Implement Scaled Dot-Product Attention in PyTorch/NumPy.',
      shortAnswer:
        'Multiply Q @ K.transpose(-2, -1), divide by sqrt(d_k), apply softmax along the last dimension, and multiply by V.',
      explanation:
        'Using Q @ K^T computes all token-to-token similarity scores in one matrix multiply; scaling by sqrt(d_k) keeps softmax gradients healthy before weighting Value rows.',
      tip: 'Mention passing an optional causal mask (setting future upper-triangle scores to -inf) for decoder-only LLMs.',
      codeTitle: 'scaled_dot_product_attention.py',
      codeLanguage: 'python',
      code: `import math
import torch
import torch.nn.functional as F

def attention(q, k, v, mask=None):
    d_k = q.size(-1)
    scores = (q @ k.transpose(-2, -1)) / math.sqrt(d_k)
    if mask is not None:
        scores = scores.masked_fill(mask == 0, float("-inf"))
    weights = F.softmax(scores, dim=-1)
    return weights @ v, weights`,
    },
  ],
  'rag-agents': [
    {
      id: 'iq-rag-vs-finetune',
      level: 'Must-Know',
      question: 'When should you use RAG vs Fine-Tuning for an LLM application?',
      shortAnswer:
        'Use RAG for fresh, private, or citable factual knowledge; use Fine-Tuning to teach a specific tone, format, or specialized task behavior.',
      explanation:
        'RAG injects retrieved documents into the prompt at runtime, making updates instant and reducing hallucinations with source citations. Fine-tuning updates model weights, which is expensive and better suited for style, domain jargon, or structured tool-calling accuracy.',
      tip: 'Say "RAG gives the model knowledge; Fine-tuning teaches the model skill/style."',
    },
    {
      id: 'iq-llm-hallucinations',
      level: 'Must-Know',
      question: 'Why do LLMs hallucinate, and what engineering steps reduce hallucinations in production?',
      shortAnswer:
        'LLMs predict statistically plausible next tokens rather than querying a verified fact database; reduce hallucinations using RAG grounding, mandatory citations, lower temperature, and deterministic verification.',
      explanation:
        'When a prompt asks about obscure, recent, or missing facts, next-token probabilities still generate fluent confident prose rather than admitting uncertainty. Grounding replies in retrieved passages with Faithfulness evals and explicit "say I don’t know if missing" rules cuts fabricated answers sharply.',
      tip: 'Pair at least 3 concrete defenses: RAG retrieval, lower temperature, and post-generation verification/evals.',
    },
  ],
  'https-handshake': [
    {
      id: 'iq-https-flow',
      level: 'Must-Know',
      question: 'What happens step-by-step when you type a URL and press Enter?',
      shortAnswer:
        'DNS resolves the domain to an IP, TCP completes a 3-way handshake, TLS negotiates encryption keys, and the browser sends an HTTPS request.',
      explanation:
        'First the browser checks DNS caches (browser -> OS -> resolver) to get the server IP. Next TCP SYN/SYN-ACK/ACK opens a reliable connection. Then TLS 1.3 verifies the server certificate and establishes symmetric session encryption before HTTP HTML/JSON streams back.',
      tip: 'Keep the 4 steps crisp: DNS -> TCP -> TLS -> HTTP.',
    },
    {
      id: 'iq-tls-asymmetric-symmetric',
      level: 'Common',
      question: 'Why does TLS use both asymmetric and symmetric encryption instead of just one?',
      shortAnswer:
        'TLS uses asymmetric public-key cryptography to verify identity and exchange a session key safely over untrusted networks, then switches to fast symmetric encryption (like AES-GCM) for bulk data.',
      explanation:
        'Asymmetric RSA/ECDHE key exchange lets client and server agree on a shared secret without having met beforehand, but it is far too CPU-expensive for gigabytes of video or JSON traffic. Symmetric encryption is orders of magnitude faster once the shared key exists.',
      tip: 'Highlight key exchange (ECDHE) + certificate authentication (signatures) + bulk transport (AES-GCM / ChaCha20).',
    },
  ],
  'btree-indexing': [
    {
      id: 'iq-btree-index',
      level: 'Must-Know',
      question: 'How does a B-Tree index speed up database queries, and what is the trade-off?',
      shortAnswer:
        'A B-Tree keeps sorted keys in a shallow balanced tree for O(log N) lookups, trading extra storage and slightly slower writes for much faster reads.',
      explanation:
        'Instead of scanning millions of table rows sequentially (O(N)), the database traverses 3–4 sorted B-Tree nodes straight to the target row pointer. However, every INSERT/UPDATE/DELETE must also update and rebalance the index.',
      tip: 'Mention composite index column order (leftmost prefix rule) if asked for a bonus detail.',
    },
    {
      id: 'iq-composite-index-leftmost',
      level: 'Deep Dive',
      question: 'What is the Leftmost Prefix Rule in a SQL composite index like (user_id, created_at)?',
      shortAnswer:
        'An index on (A, B) accelerates queries filtering by A alone or by (A, B), but generally cannot optimize queries filtering only by B.',
      explanation:
        'Because composite B-Tree keys sort primarily by A and break ties by B, all rows for a given A are grouped contiguously, while identical B values are scattered across every A partition.',
      tip: 'Always put the equality/high-selectivity column first before range columns like created_at > date.',
    },
    {
      id: 'iq-code-sargable-sql',
      level: 'Must-Know',
      question: 'Code / SQL Question: Why does WHERE YEAR(created_at) = 2026 disable a B-Tree index, and how do you fix it?',
      shortAnswer:
        'Wrapping an indexed column in a function forces a full O(N) table scan; rewrite it as a sargable range query (>= and <) so the B-Tree seeks in O(log N).',
      explanation:
        'A B-Tree stores raw created_at timestamps, not precomputed YEAR(created_at) outputs. Replacing the function call with explicit boundary comparisons lets the query planner jump straight to the matching leaf pages.',
      tip: 'Always watch out for functions on indexed columns (LOWER(email), DATE(ts), math ops) in SQL interviews.',
      codeTitle: 'sargable_query.sql',
      codeLanguage: 'sql',
      code: `-- Slow (Full Table Scan):
SELECT * FROM orders WHERE YEAR(created_at) = 2026;

-- Fast (Uses B-Tree Index on created_at):
SELECT * FROM orders
WHERE created_at >= '2026-01-01'
  AND created_at <  '2027-01-01';`,
    },
  ],
  'softmax-temperature': [
    {
      id: 'iq-temp-top-p',
      level: 'Must-Know',
      question: 'How does Temperature work in LLM decoding compared to Top-P?',
      shortAnswer:
        'Temperature rescales logits before Softmax to flatten or sharpen probabilities, while Top-P restricts sampling to the smallest token set whose probabilities sum to P.',
      explanation:
        'Low Temperature (< 0.3) amplifies the top token, giving deterministic answers for code/math. High Temperature (> 0.9) lifts lower-ranked tokens for creative writing. Top-P (nucleus sampling) dynamically cuts off the unlikely long tail.',
      tip: 'Note that Temperature = 0 corresponds to greedy decoding (always picking the highest-logit token).',
    },
    {
      id: 'iq-topk-vs-topp',
      level: 'Common',
      question: 'Why is Top-P (Nucleus) sampling often preferred over fixed Top-K sampling?',
      shortAnswer:
        'Top-K always keeps a fixed K candidates regardless of confidence, whereas Top-P dynamically shrinks the candidate pool when the model is confident and widens it when choices are genuinely uncertain.',
      explanation:
        'For a deterministic completion like "The capital of France is ___", Top-1 already holds ~99% probability—Top-K=50 needlessly exposes 49 noisy alternatives, while Top-P=0.9 narrows cleanly to just the top token.',
      tip: 'Use a clear contrast: Top-K = fixed count; Top-P = dynamic probability mass.',
    },
    {
      id: 'iq-code-stable-softmax',
      level: 'Must-Know',
      question: 'Code Question: Implement numerically stable Softmax in Python without NaN overflow.',
      shortAnswer:
        'Subtract max(logits) from every logit before calling math.exp() — shifting logits by a constant leaves Softmax mathematically identical while preventing float overflow.',
      explanation:
        'If logits contain large numbers like 1000, exp(1000) overflows float64 to inf, producing inf / inf = NaN. Subtracting max_val keeps the largest exponent at exp(0) = 1.0.',
      tip: 'Be ready to prove quickly on the whiteboard why adding/subtracting c cancels in exp(x_i - c) / sum(exp(x_j - c)).',
      codeTitle: 'stable_softmax.py',
      codeLanguage: 'python',
      code: `import math

def stable_softmax(logits: list[float], temp: float = 1.0) -> list[float]:
    scaled = [x / max(temp, 1e-6) for x in logits]
    m = max(scaled)
    exps = [math.exp(x - m) for x in scaled]
    total = sum(exps)
    return [e / total for e in exps]`,
    },
  ],
  ...GENAI_INTERVIEW_QUESTIONS,
  ...ENGLISH_INTERVIEW_QUESTIONS,
};
