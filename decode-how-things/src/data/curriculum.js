import { ENGLISH_SPEAKING_COURSE } from './englishSpeakingCourse';
import { GENAI_AGENTIC_COURSE } from './genaiAgenticCourse';
import { INTERVIEW_QUESTIONS_BY_LESSON } from './interviewQuestions';

export const CATEGORIES = [
  { id: 'all', label: 'All Tracks' },
  { id: 'ai-ml', label: 'AI & Deep Learning' },
  { id: 'llms', label: 'LLMs & Agents' },
  { id: 'english', label: 'English Speaking' },
  { id: 'systems', label: 'Systems & Web' },
  { id: 'math', label: 'Math & Algorithms' },
  { id: 'custom', label: 'Custom Tutorials' },
];

const RAW_TRACKS = [
  {
    id: 'ai-fundamentals-course',
    title: 'Course 1: Core Fundamentals of AI',
    subtitle: 'From Zero to Neural Networks — Step-by-Step Interactive Course',
    category: 'ai-ml',
    difficulty: 'Beginner',
    icon: 'brain',
    coverImage: '/images/ai-fundamentals.jpg',
    estimatedMinutes: 95,
    outcomes: [
      'Understand AI vs Machine Learning vs Deep Learning vs Generative AI',
      'Represent real-world text, images, and signals as numerical feature vectors',
      'Build and tune a single artificial neuron with weights, bias, and activations',
      'Visualize loss functions, gradient descent, and how models avoid overfitting',
    ],
    modules: [
      {
        title: 'Module 1: Core Fundamentals of AI',
        lessonIds: ['what-is-ai', 'vectors-and-features'],
      },
      {
        title: 'Module 2: Inside an Artificial Neuron',
        lessonIds: ['single-neuron', 'activation-functions'],
      },
      {
        title: 'Module 3: Training & Optimization',
        lessonIds: ['loss-functions', 'gradient-descent'],
      },
      {
        title: 'Module 4: Deep Networks & Generalization',
        lessonIds: ['hidden-layers', 'overfitting-regularization'],
      },
    ],
    description:
      'Start from absolute basics: understand what AI actually is, how machines learn patterns from data instead of hard-coded rules, and how neural networks train.',
    lessons: [
      {
        id: 'what-is-ai',
        title: 'What Is AI? Rules vs Learning',
        duration: '12 min',
        xp: 50,
        summary:
          'Start with a crystal-clear definition of Artificial Intelligence, what separates AI from normal software, and how machines learn from data.',
        steps: [
          {
            id: 'step-1',
            title: 'What Is Artificial Intelligence (AI)?',
            body: '==Artificial Intelligence (AI)== is the field of computer science focused on building machines that can ==perceive information, learn from experience, reason about patterns, and make intelligent decisions==—tasks that normally require human intelligence.',
            highlights: [
              '==Core Definition:== Software that perceives, learns from data, and decides—rather than blindly repeating fixed instructions.',
              '==3 Pillars of AI:== 1) Perceive (text/images/audio) -> 2) Learn & Reason (patterns) -> 3) Act (predict, generate, or decide).',
              '==Not AI vs AI:== A calculator (2+2=4) follows static rules; Google Maps predicting traffic jams from live data is AI.',
            ],
            image: '/images/ai-fundamentals.jpg',
            imageCaption: 'AI systems perceive raw inputs, learn patterns in data, and adapt decisions over time.',
            imageSourceLabel: 'Wikimedia Commons AI Overview',
            imageSourceUrl: 'https://commons.wikimedia.org/wiki/Category:Artificial_intelligence',
            example:
              '==Normal App vs AI:== An alarm clock rings at 7:00 AM every day (static rule). Spotify Discover Weekly studies what songs you skip or replay and predicts brand-new music you will enjoy (AI).',
            callout:
              'Think of AI as the umbrella: ==AI== (the goal of smart machines) -> ==Machine Learning== (learning from data) -> ==Deep Learning== (multi-layer neural nets) -> ==Generative AI / LLMs== (creating text, code, and images).',
          },
          {
            id: 'step-2',
            title: 'Traditional Programming vs Machine Learning',
            body: 'In traditional software, humans write ==exact rules (if/else)== to transform inputs into outputs. In ==Machine Learning== (a core subset of AI), we feed ==examples of inputs and desired outputs==, and the computer discovers the rules automatically.',
            highlights: [
              '==Traditional Code:== Rules + Data -> Output',
              '==Machine Learning:== Data + Expected Answers -> Learned Model/Rules',
            ],
            example:
              '==Gmail Spam Filter:== Instead of engineers writing 50,000 rules for every suspicious phrase, ML learns from millions of emails marked "Spam" vs "Not Spam" and catches brand-new scam phrasing automatically.',
            diagramId: 'ai-ml-flow',
            codeTitle: 'rules_vs_ml.py',
            codeLanguage: 'python',
            code: `# Traditional rule-based spam filter (brittle)
def is_spam_rules(text):
    return "free money" in text.lower() or "click now" in text.lower()

# Machine Learning idea: learn weights from thousands of labeled emails
def spam_score(features, weights, bias):
    return sum(f * w for f, w in zip(features, weights)) + bias`,
          },
          {
            id: 'step-3',
            title: 'Visual Explorer: AI Hierarchy & Rules vs ML',
            body: 'Click each layer of the AI family tree to see short definitions and real-world examples, or switch to Rules vs ML to test how AI catches tricky spam.',
            simulatorId: 'ai-basics-sim',
          },
          {
            id: 'step-4',
            title: 'Three Ways Machines Learn',
            body: '1) ==Supervised Learning== learns from labeled examples (e.g., spam vs inbox). 2) ==Unsupervised Learning== finds hidden clusters in unlabeled data. 3) ==Reinforcement Learning== learns by trial, error, and reward signals (used in robotics and game-playing agents).',
            highlights: [
              '==Supervised:== Has right/wrong labels (spam vs inbox, price prediction)',
              '==Unsupervised:== Finds hidden groups with no labels (customer segments)',
              '==Reinforcement:== Learns from rewards & penalties (robotics, RLHF)',
            ],
            callout:
              'Almost every modern AI assistant uses a mix: unsupervised pre-training on massive text, supervised fine-tuning on helpful answers, and reinforcement learning from feedback.',
          },
          {
            id: 'step-5',
            title: 'Quick Knowledge Check',
            body: 'Check your understanding of the core AI paradigm.',
            quiz: {
              question:
                'What is the key difference between traditional programming and Machine Learning?',
              options: [
                'In ML, the algorithm learns patterns/rules from data examples rather than relying only on hand-coded rules',
                'Traditional programming requires GPUs while ML only runs in browsers',
                'ML never uses math or variables',
                'Traditional programming cannot process text',
              ],
              correctIndex: 0,
              explanation:
                'Traditional code applies explicit human-written rules to data, whereas Machine Learning infers statistical rules/parameters directly from training examples.',
            },
          },
        ],
      },
      {
        id: 'vectors-and-features',
        title: 'Data, Features & Vector Similarity',
        duration: '12 min',
        xp: 50,
        summary:
          'Learn how AI converts words, pixels, and user behavior into numbers (vectors) and compares meaning using dot products.',
        steps: [
          {
            id: 'step-1',
            title: 'Everything in AI Becomes Numbers',
            body: 'Computers cannot directly read concepts like "cat" or "happy". Instead, AI turns raw inputs into lists of numbers called ==feature vectors==. Two items with similar meaning end up pointing in ==similar directions== in vector space.',
            highlights: [
              '==Vector:== A list of numbers representing meaning or features (e.g., [0.9, 0.2])',
              '==Cosine Similarity:== Measures angle alignment between two vectors (-1 to +1)',
            ],
            image: '/images/math-sampling.jpg',
            imageCaption: 'Feature encoders project text, images, and preferences into multidimensional vector geometry.',
            example:
              'Spotify & Netflix Recommendations: If you watch sci-fi thrillers, your taste vector points near movies like Interstellar and Inception, so cosine similarity ranks them at the top.',
            diagramId: 'vector-flow',
            codeTitle: 'cosine_similarity.py',
            codeLanguage: 'python',
            code: `import math

def dot_product(a, b):
    return sum(x * y for x, y in zip(a, b))

def cosine_similarity(a, b):
    mag_a = math.sqrt(sum(x * x for x in a))
    mag_b = math.sqrt(sum(x * x for x in b))
    return dot_product(a, b) / (mag_a * mag_b)

print(round(cosine_similarity([0.9, 0.2], [0.85, 0.3]), 3))`,
          },
          {
            id: 'step-2',
            title: 'Interactive Vector Similarity Lab',
            body: 'Rotate vectors A and B to observe how aligned vectors yield high positive similarity while perpendicular (90°) vectors give zero.',
            simulatorId: 'vector-dot-sim',
            quiz: {
              question: 'If two unit text embeddings point in the exact opposite direction (180 degrees apart), what is their Cosine Similarity?',
              options: [
                '-1.0 (opposite semantic alignment)',
                '+1.0 (identical meaning)',
                '0.0 (completely unrelated)',
                '+100.0',
              ],
              correctIndex: 0,
              explanation:
                'Cosine similarity ranges from -1 (opposite direction) through 0 (orthogonal/unrelated) up to +1 (identical direction).',
            },
          },
        ],
      },
      {
        id: 'single-neuron',
        title: 'How a Single Neuron Learns',
        duration: '12 min',
        xp: 50,
        summary:
          'Understand weights, bias, dot products, and activation functions by adjusting parameters and watching the neuron output respond in real time.',
        steps: [
          {
            id: 'step-1',
            title: 'Inputs, Weights & Bias',
            body: 'An artificial neuron takes numerical inputs (x1, x2), multiplies each by a ==learnable importance weight (w1, w2)==, adds a ==bias offset (b)==, and passes the total through an ==activation function==.',
            highlights: [
              '==Core Formula:== z = (x1 * w1) + (x2 * w2) + bias',
              '==Weights:== Control how strongly each input influences the decision',
              '==Bias:== Shifts how easily the neuron activates even near zero input',
            ],
            image: '/images/neural-network.jpg',
            imageCaption: 'Artificial neurons connect weighted inputs through hidden layers to produce activated decisions.',
            imageSourceLabel: 'Wikimedia Commons ANN Diagrams',
            imageSourceUrl: 'https://commons.wikimedia.org/wiki/Category:Artificial_neural_networks',
            example:
              'Loan Approval Decision: Input x1 = Monthly Income (high positive weight), x2 = Missed Payments (strong negative weight), Bias b = base bank strictness. Together they produce an approval probability.',
            diagramId: 'neuron-flow',
            callout:
              'Think of weights as volume knobs: a positive weight amplifies a signal, a negative weight suppresses it, and the bias shifts how easily the neuron fires.',
            codeTitle: 'neuron.py',
            codeLanguage: 'python',
            code: `import math

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

def neuron(x1, x2, w1=1.2, w2=-0.8, bias=0.2):
    z = (x1 * w1) + (x2 * w2) + bias
    return sigmoid(z)

print(round(neuron(0.8, 0.3), 4))`,
          },
          {
            id: 'step-2',
            title: 'Interactive Neuron Lab',
            body: 'Drag the sliders below to tune weights w1, w2 and bias b. Switch between Sigmoid and ReLU activations to see how the weighted sum z maps into an output.',
            simulatorId: 'neuron-sim',
          },
          {
            id: 'step-3',
            title: 'Quick Knowledge Check',
            body: 'Verify your intuition on how weights and bias shape a single neuron.',
            quiz: {
              question:
                'If you keep inputs positive and increase the bias b significantly, what happens to the pre-activation score z = w1*x1 + w2*x2 + b?',
              options: [
                'z increases linearly, making the neuron more likely to activate',
                'z always drops to zero regardless of weights',
                'z becomes independent of the activation function output',
                'Weights automatically reset to 1.0',
              ],
              correctIndex: 0,
              explanation:
                'Because bias b is added directly to the weighted sum, increasing b shifts z upward across all inputs, lowering the threshold needed for the neuron to fire.',
            },
          },
        ],
      },
      {
        id: 'activation-functions',
        title: 'Activation Functions & Non-Linearity',
        duration: '12 min',
        xp: 50,
        summary:
          'Discover why non-linear functions like ReLU, Sigmoid, and Tanh allow neural networks to learn curves instead of only straight lines.',
        steps: [
          {
            id: 'step-1',
            title: 'Why Linear Layers Are Not Enough',
            body: 'Real-world patterns (speech, images, language) are curvy and complex. If a neural network only multiplied and added numbers without an ==activation bend==, stacking 50 layers would be ==no smarter than 1 straight line==.',
            highlights: [
              '==ReLU:== max(0, x) — fast, prevents vanishing gradient for positive values',
              '==Sigmoid:== Squashes values to (0, 1) — great for binary probabilities',
            ],
            image: '/images/neural-network.jpg',
            imageCaption: 'Non-linear activations at each node let stacked layers bend around complex real-world patterns.',
            example:
              'Self-Driving Car Lane Detection: Road curves are non-linear. ReLU activations let the network bend decision boundaries around curved lanes, pedestrians, and traffic signs.',
            diagramId: 'activation-flow',
            callout:
              'ReLU (max(0, x)) is the workhorse of deep learning because its slope stays 1 for positive values, keeping training fast.',
          },
          {
            id: 'step-2',
            title: 'Interactive Activation Plotter',
            body: 'Switch between ReLU, Sigmoid, Tanh, and Linear curves and drag the probe slider to see how each transforms negative and positive inputs.',
            simulatorId: 'activation-sim',
            quiz: {
              question: 'What does ReLU(x) = max(0, x) output when given a negative weighted sum x = -3.4?',
              options: [
                '0 (zeroes out negative activations cleanly)',
                '-3.4',
                '+3.4',
                '1.0',
              ],
              correctIndex: 0,
              explanation:
                'ReLU passes positive values unchanged (slope = 1) and outputs 0 for all negative values.',
            },
          },
        ],
      },
      {
        id: 'loss-functions',
        title: 'Loss Functions: Measuring Mistakes',
        duration: '10 min',
        xp: 45,
        summary:
          'Learn how AI grades its own predictions using Mean Squared Error (regression) and Cross-Entropy (classification).',
        steps: [
          {
            id: 'step-1',
            title: 'Turning Errors Into a Single Score',
            body: 'Before a model can improve, it needs a clear score telling it how wrong its current prediction is. That score is the ==Loss Function==: ==lower loss means better predictions==.',
            highlights: [
              '==MSE Loss:== Best for predicting continuous numbers (prices, scores)',
              '==Cross-Entropy Loss:== Best for classification probabilities (spam/not spam)',
            ],
            image: '/images/math-sampling.jpg',
            imageCaption: 'Loss functions map model prediction errors onto smooth curves so optimizers can minimize mistakes.',
            example:
              'House Price App vs Medical Test: Predicting a ₹85L home price uses MSE (how many lakhs off?), whereas predicting "Cancer vs Healthy" uses Cross-Entropy (how confident and accurate was the probability?).',
            diagramId: 'loss-flow',
            codeTitle: 'losses.py',
            codeLanguage: 'python',
            code: `import math

def mse_loss(y_true, y_pred):
    return (y_true - y_pred) ** 2

def binary_cross_entropy(y_true, p):
    p = min(max(p, 1e-7), 1 - 1e-7)
    return -(y_true * math.log(p) + (1 - y_true) * math.log(1 - p))`,
          },
          {
            id: 'step-2',
            title: 'Quick Knowledge Check',
            body: 'Confirm when to pick each loss function.',
            quiz: {
              question:
                'Which loss function is standard when predicting probabilities across categories (like "cat" vs "dog")?',
              options: [
                'Cross-Entropy Loss',
                'Bubble Sort Loss',
                'Pixel Height Loss',
                'Zero Variance Loss',
              ],
              correctIndex: 0,
              explanation:
                'Cross-Entropy heavily penalizes confident wrong probabilities and pairs cleanly with Softmax / Sigmoid outputs.',
            },
          },
        ],
      },
      {
        id: 'gradient-descent',
        title: 'Gradient Descent & Loss Curves',
        duration: '15 min',
        xp: 60,
        summary:
          'See how neural networks minimize prediction error step-by-step using derivatives and learning rate tuning.',
        steps: [
          {
            id: 'step-1',
            title: 'Walking Downhill on the Loss Surface',
            body: 'Training means finding weights that make the loss (error) as small as possible. ==Gradient descent== computes the ==slope of the loss function== and nudges each weight in the ==opposite direction==.',
            highlights: [
              '==Update Rule:== new_weight = old_weight - learning_rate * gradient',
              '==Too Large LR:== Overshoots valley and diverges',
            ],
            image: '/images/gradient-descent.jpg',
            imageCaption: 'Iterative gradient steps guide model weights down the loss surface toward the minimum basin.',
            imageSourceLabel: 'Wikimedia Commons Gradient Descent',
            imageSourceUrl: 'https://commons.wikimedia.org/wiki/Category:Gradient_descent',
            example:
              'Blindfolded Hiker Finding a Valley: You feel which way the ground slopes under your feet and take a step downhill (learning rate). Too big a step leaps across the valley; steady steps reach the bottom.',
            diagramId: 'training-loop-flow',
            callout:
              'Too small a learning rate crawls slowly; too large a learning rate overshoots the valley and diverges!',
            codeTitle: 'gradient_descent.py',
            codeLanguage: 'python',
            code: `w = 4.0
lr = 0.15

for step in range(8):
    loss = (w - 1.0) ** 2
    grad = 2 * (w - 1.0)
    w = w - lr * grad
    print(f"step={step} w={w:.3f} loss={loss:.4f}")`,
          },
          {
            id: 'step-2',
            title: 'Interactive Gradient Descent Lab',
            body: 'Adjust the learning rate and watch the optimizer step along the quadratic loss curve. Try pushing the learning rate above 0.9 to observe oscillation!',
            simulatorId: 'gradient-sim',
          },
          {
            id: 'step-3',
            title: 'Quick Knowledge Check',
            body: 'Test your understanding of learning rate behavior.',
            quiz: {
              question:
                'What typically happens during gradient descent if the learning rate is set far too high?',
              options: [
                'The optimizer steps smoothly to the exact global minimum in 1 step',
                'Parameters overshoot the minimum and the loss oscillates or diverges',
                'The gradient becomes permanently zero',
                'Training data size doubles automatically',
              ],
              correctIndex: 1,
              explanation:
                'Large steps jump past the bottom of the valley onto the opposite slope with an even steeper gradient, causing oscillation or divergence.',
            },
          },
        ],
      },
      {
        id: 'hidden-layers',
        title: 'Hidden Layers & Feature Hierarchy',
        duration: '12 min',
        xp: 55,
        summary:
          'Understand why stacking layers lets networks build simple patterns into high-level concepts automatically.',
        steps: [
          {
            id: 'step-1',
            title: 'Composing Features Layer by Layer',
            body: 'In a multi-layer perceptron (MLP), early layers detect basic signals (like edges or short word pairs), middle layers combine them into shapes or phrases, and final layers make high-level decisions.',
            image: '/images/neural-network.jpg',
            imageCaption: 'Each hidden layer transforms low-level signals into progressively richer concepts.',
            example:
              'Phone Face Unlock: Layer 1 detects light/dark edges, Layer 2 spots eyes/nose curves, Layer 3 combines them into your unique facial structure.',
            diagramId: 'mlp-flow',
            codeTitle: 'mlp_forward.py',
            codeLanguage: 'python',
            code: `def relu(x):
    return max(0.0, x)

def forward_two_layer(x, w1, b1, w2, b2):
    hidden = [relu(sum(xi * wij for xi, wij in zip(x, row)) + bi) for row, bi in zip(w1, b1)]
    return sum(h * w for h, w in zip(hidden, w2)) + b2`,
            quiz: {
              question: 'Why do deep neural networks stack multiple hidden layers instead of one flat linear layer?',
              options: [
                'Each layer composes simple features (edges -> shapes -> concepts) hierarchically with far fewer parameters',
                'Hidden layers convert JSON files into SQL tables',
                'Stacking layers removes the need for weights',
                'More layers guarantee zero validation loss automatically',
              ],
              correctIndex: 0,
              explanation:
                'Hierarchical feature composition lets deep networks reuse lower-level detectors exponentially more efficiently.',
            },
          },
        ],
      },
      {
        id: 'overfitting-regularization',
        title: 'Overfitting, Validation & Generalization',
        duration: '12 min',
        xp: 60,
        summary:
          'Learn why memorizing training examples fails on new data and how train/validation splits catch overfitting early.',
        steps: [
          {
            id: 'step-1',
            title: 'Memorization vs True Learning',
            body: 'The goal of AI is ==generalization== — performing well on unseen real-world inputs. We hold back a ==Validation Set== that the model never trains on to measure real progress.',
            highlights: [
              '==Underfitting:== High train error + high validation error (model too simple)',
              '==Overfitting:== Near-zero train error + rising validation error (memorizing noise)',
            ],
            image: '/images/overfitting-curve.jpg',
            imageCaption: 'Smooth generalization curves capture true signal while high-variance curves memorize noisy training points.',
            imageSourceLabel: 'Wikimedia Commons Overfitting',
            imageSourceUrl: 'https://commons.wikimedia.org/wiki/Category:Overfitting',
            example:
              'Exam Preparation: Memorizing exact textbook answers gives 100% on homework (training) but fails on new exam questions (validation). Understanding the core concept passes both!',
            diagramId: 'overfit-flow',
            callout:
              'Common defenses against overfitting: more diverse data, early stopping, dropout, and L2 weight decay.',
          },
          {
            id: 'step-2',
            title: 'Interactive Overfitting Explorer',
            body: 'Move the model complexity slider from 1 to 10 to see Underfitting, the Sweet Spot, and Overfitting where validation error climbs back up.',
            simulatorId: 'overfitting-sim',
            quiz: {
              question: 'Which curve pattern clearly signals your model is overfitting during training?',
              options: [
                'Training loss keeps dropping toward zero while validation loss reverses and climbs upward',
                'Both training and validation loss drop together steadily',
                'Both training and validation loss stay very high on epoch 1',
                'Validation accuracy reaches 100% on unseen test samples',
              ],
              correctIndex: 0,
              explanation:
                'When training error shrinks while unseen validation error rises, the model has memorized training noise and stopped generalizing.',
            },
          },
        ],
      },
    ],
  },
  GENAI_AGENTIC_COURSE,
  ENGLISH_SPEAKING_COURSE,
  {
    id: 'llm-transformers',
    title: 'Transformers, LLMs & AI Agents',
    category: 'llms',
    difficulty: 'Intermediate',
    icon: 'sparkles',
    coverImage: '/images/llm-attention.jpg',
    estimatedMinutes: 45,
    description:
      'Decode how modern language models split text into tokens, compute self-attention across context, and orchestrate tools via RAG & Agents.',
    lessons: [
      {
        id: 'tokenization',
        title: 'Tokenization & Context Windows',
        duration: '12 min',
        xp: 50,
        summary:
          'Discover why LLMs read subword tokens instead of raw characters and how token counts affect latency and cost.',
        steps: [
          {
            id: 'step-1',
            title: 'Why Subword Tokens?',
            body: 'Language models convert text into integer IDs using subword vocabularies (like BPE). Common words become 1 token, while rare or long words split into meaningful chunks.',
            image: '/images/llm-attention.jpg',
            imageCaption: 'Subword tokens convert raw language into dense numerical vectors inside the Transformer pipeline.',
            example:
              'API Billing & Context Limits: A 1,500-word prompt becomes ~2,000 tokens. Knowing how subwords split explains why emojis and code cost more tokens per word.',
            diagramId: 'tokenizer-flow',
            callout:
              'Rough rule of thumb in English: 100 tokens equals about 75 words. Code and non-English scripts often use more tokens per word.',
          },
          {
            id: 'step-2',
            title: 'Live Subword Tokenizer',
            body: 'Type any sentence or code snippet below to inspect how it segments into color-coded tokens with simulated token IDs.',
            simulatorId: 'tokenizer-sim',
          },
          {
            id: 'step-3',
            title: 'Quick Knowledge Check',
            body: 'Check how tokenization impacts LLM behavior.',
            quiz: {
              question:
                'Why do LLMs sometimes struggle with character-level tasks like counting letters inside a long word?',
              options: [
                'They process multi-letter subword token IDs rather than seeing individual letters directly',
                'GPUs cannot store strings longer than 4 characters',
                'Softmax deletes vowels during tokenization',
                'Tokenizers encrypt words randomly every prompt',
              ],
              correctIndex: 0,
              explanation:
                'The model receives whole subword token embeddings (e.g., "straw" + "berry"), so it must infer spelling patterns indirectly from training rather than iterating char-by-char.',
            },
          },
        ],
      },
      {
        id: 'self-attention',
        title: 'Self-Attention: Understanding Context',
        duration: '18 min',
        xp: 75,
        summary:
          'Click words in a sentence to inspect how Query-Key attention weights link pronouns and modifiers to the right nouns.',
        steps: [
          {
            id: 'step-1',
            title: 'Queries, Keys & Values',
            body: 'Every token emits three vectors: a Query (what I am looking for), a Key (what I represent), and a Value (information I pass along). Dot products between Queries and Keys produce attention scores.',
            image: '/images/llm-attention.jpg',
            imageCaption: 'Transformer attention links related tokens across a sequence using Query-Key alignment beams.',
            imageSourceLabel: 'Wikimedia Commons Transformers',
            imageSourceUrl: 'https://commons.wikimedia.org/wiki/Category:Transformers_(machine_learning)',
            example:
              'Resolving Pronouns: In "The robot picked up the cup because it was light", self-attention links "it" strongly to "cup" instead of "robot".',
            diagramId: 'attention-flow',
            codeTitle: 'scaled_attention.py',
            codeLanguage: 'python',
            code: `import math

def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

def attention_weight(q, keys):
    d = len(q)
    scores = [dot(q, k) / math.sqrt(d) for k in keys]
    exps = [math.exp(s) for s in scores]
    total = sum(exps)
    return [round(e / total, 3) for e in exps]`,
          },
          {
            id: 'step-2',
            title: 'Interactive Self-Attention Explorer',
            body: 'Select any token in the sentence below to see which words it attends to most strongly.',
            simulatorId: 'attention-sim',
          },
          {
            id: 'step-3',
            title: 'Quick Knowledge Check',
            body: 'Reinforce how scaled dot-product attention works.',
            quiz: {
              question:
                'Why do Transformers divide Q·K^T by sqrt(d_k) before applying Softmax?',
              options: [
                'To keep dot-product magnitudes stable so Softmax gradients do not saturate',
                'To convert floating-point numbers into ASCII tokens',
                'To double the number of attention heads automatically',
                'To remove positional information from the sequence',
              ],
              correctIndex: 0,
              explanation:
                'For large dimensions d_k, dot products grow large in variance, pushing Softmax into near-zero gradient regions. Scaling by sqrt(d_k) keeps gradients healthy.',
            },
          },
        ],
      },
      {
        id: 'rag-agents',
        title: 'RAG, Tool Calling & Agent Loops',
        duration: '15 min',
        xp: 70,
        summary:
          'Step through how AI agents combine private knowledge retrieval (RAG) with multi-step tool execution.',
        steps: [
          {
            id: 'step-1',
            title: 'From Static Chat to Grounded Agents',
            body: 'Base LLMs only know what was in their training weights. Retrieval-Augmented Generation (RAG) injects fresh documents at query time, while Tool Calling lets the model invoke APIs, databases, and code.',
            image: '/images/rag-agent.jpg',
            imageCaption: 'AI Agents combine a core LLM with vector memory (RAG) and live API tools.',
            example:
              'Customer Support Agent: Instead of guessing your order status, the agent searches company refund PDFs (RAG) and queries the live Orders API (Tool Call) before replying.',
            diagramId: 'rag-agent-flow',
            callout:
              'An Agent Loop repeats Thought -> Tool Call -> Observation until the model has enough verified evidence to answer.',
          },
          {
            id: 'step-2',
            title: 'Interactive Agent & RAG Stepper',
            body: 'Click Step Forward to trace a real user question through embedding search, context injection, tool execution, and final grounded response.',
            simulatorId: 'agent-sim',
            quiz: {
              question: 'In a RAG + Agent loop, why do we inject retrieved documents before generating the answer?',
              options: [
                'To ground the LLM in fresh, verified facts and cite exact sources instead of guessing from stale training weights',
                'To encrypt HTTP requests over TLS',
                'To reduce vocabulary size to 10 tokens',
                'To skip backpropagation during pretraining',
              ],
              correctIndex: 0,
              explanation:
                'RAG supplies fresh external evidence at runtime so the model answers from verified documents.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'systems-web',
    title: 'How Systems & The Web Work',
    category: 'systems',
    difficulty: 'Beginner',
    icon: 'network',
    coverImage: '/images/systems-web.jpg',
    estimatedMinutes: 30,
    description:
      'Go behind the scenes of everyday computing: trace HTTPS requests across the network and see how databases find 1 row in millions instantly.',
    lessons: [
      {
        id: 'https-handshake',
        title: 'DNS, TCP & HTTPS Handshake',
        duration: '14 min',
        xp: 55,
        summary:
          'Follow every packet from typing a URL in your browser to receiving an encrypted HTTPS response.',
        steps: [
          {
            id: 'step-1',
            title: 'What Happens When You Load a Page?',
            body: 'Before a single byte of HTML arrives, your browser resolves the domain via DNS, opens a reliable TCP connection (SYN -> SYN-ACK -> ACK), and negotiates encryption keys using TLS.',
            image: '/images/https-handshake.jpg',
            imageCaption: 'Client and server negotiate DNS, TCP, and TLS encryption keys before exchanging HTTPS packets.',
            imageSourceLabel: 'Wikimedia Commons TLS Handshake',
            imageSourceUrl: 'https://commons.wikimedia.org/wiki/Category:Transport_Layer_Security',
            example:
              'Opening a Bank Website: Even on fast Wi-Fi, your browser completes DNS + TCP + TLS in ~50ms first so your password cannot be read on public networks.',
            diagramId: 'https-flow',
          },
          {
            id: 'step-2',
            title: 'Interactive Packet Timeline',
            body: 'Step through each network phase to inspect client/server messages and latency cost.',
            simulatorId: 'network-sim',
            quiz: {
              question: 'In what exact order do core connection steps happen before encrypted HTTPS HTML arrives?',
              options: [
                'DNS Lookup -> TCP 3-Way Handshake -> TLS Key Negotiation -> HTTP Request',
                'HTTP Request -> DNS Lookup -> TLS -> TCP',
                'TLS -> HTTP -> B-Tree -> DNS',
                'CSS Parse -> DNS -> TCP SYN',
              ],
              correctIndex: 0,
              explanation:
                'First DNS resolves the IP, TCP establishes a reliable socket, TLS secures the tunnel, and then HTTP flows.',
            },
          },
        ],
      },
      {
        id: 'btree-indexing',
        title: 'How Databases Index Millions of Rows',
        duration: '16 min',
        xp: 65,
        summary:
          'Compare O(N) full table scans against O(log N) B-Tree index lookups interactively.',
        steps: [
          {
            id: 'step-1',
            title: 'Why Indexes Feel Instant',
            body: 'Without an index, a database scans row by row. A B-Tree index keeps keys sorted across balanced tree pages so searching 1,000,000 rows takes just ~3–4 disk hops.',
            image: '/images/btree-index.jpg',
            imageCaption: 'Balanced B-Tree pages jump straight to matching records instead of scanning millions of rows.',
            imageSourceLabel: 'Wikimedia Commons B-Trees',
            imageSourceUrl: 'https://commons.wikimedia.org/wiki/Category:B-trees',
            example:
              'Book Index vs Reading Every Page: Looking up "Transformers" in the back-of-book index takes 2 seconds instead of flipping through all 600 pages.',
            diagramId: 'btree-flow',
            callout:
              'Indexes speed up reads dramatically, at the cost of extra disk space and slightly slower writes (since the tree must stay balanced).',
          },
          {
            id: 'step-2',
            title: 'Interactive B-Tree Lookup Lab',
            body: 'Enter any target ID between 10 and 95 and watch how many comparisons B-Tree traversal takes compared to a sequential scan.',
            simulatorId: 'btree-sim',
            quiz: {
              question: 'Why do database engineers avoid putting redundant indexes on write-heavy tables?',
              options: [
                'Every INSERT, UPDATE, and DELETE must also update and rebalance each index, slowing down writes and taking extra storage',
                'Indexes prevent SELECT queries from returning strings',
                'B-Trees delete random rows every midnight',
                'SQL syntax disables WHERE clauses when indexed',
              ],
              correctIndex: 0,
              explanation:
                'Indexes trade write overhead and disk space for O(log N) read speedups.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'math-algorithms',
    title: 'Math, Probability & Sampling',
    category: 'math',
    difficulty: 'Intermediate',
    icon: 'sliders',
    coverImage: '/images/math-sampling.jpg',
    estimatedMinutes: 20,
    description:
      'Master the math powers behind AI creativity and reasoning — starting with logits, Softmax, and temperature sampling.',
    lessons: [
      {
        id: 'softmax-temperature',
        title: 'Softmax & LLM Temperature Sampling',
        duration: '15 min',
        xp: 60,
        summary:
          'Explore how raw model logits turn into token probabilities and why Temperature controls creativity vs determinism.',
        steps: [
          {
            id: 'step-1',
            title: 'From Raw Logits to Probabilities',
            body: 'An LLM outputs raw unnormalized scores (logits) for every token in its vocabulary. Dividing logits by Temperature T before applying Softmax reshapes the probability distribution.',
            image: '/images/math-sampling.jpg',
            imageCaption: 'Softmax reshapes raw logits into smooth probability distributions controlled by Temperature T.',
            example:
              'Coding vs Story Writing: Use Temperature = 0.1 when generating SQL/Python so the AI picks the safest answer; use 0.9+ when brainstorming creative marketing slogans.',
            diagramId: 'softmax-flow',
            codeTitle: 'softmax_temp.js',
            codeLanguage: 'javascript',
            code: `export function softmax(logits, temperature = 1.0) {
  const t = Math.max(0.1, temperature);
  const scaled = logits.map((v) => v / t);
  const maxVal = Math.max(...scaled);
  const exps = scaled.map((v) => Math.exp(v - maxVal));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
}`,
          },
          {
            id: 'step-2',
            title: 'Interactive Softmax & Temperature Lab',
            body: 'Slide Temperature from 0.1 (focused/greedy) to 2.0 (creative/flat) and observe how token probabilities shift.',
            simulatorId: 'softmax-sim',
            quiz: {
              question: 'What happens to next-token probabilities when you lower Temperature toward 0.1?',
              options: [
                'The highest-logit token receives nearly 100% probability mass, producing deterministic factual answers',
                'All vocabulary words become equally likely random noise',
                'The sequence length doubles automatically',
                'Cross-entropy switches into Mean Squared Error',
              ],
              correctIndex: 0,
              explanation:
                'Dividing logits by a tiny T < 1 exaggerates gaps between top candidates so Softmax sharpens onto the top token.',
            },
          },
        ],
      },
    ],
  },
];

export const TRACKS = RAW_TRACKS.map((track) => ({
  ...track,
  lessons: track.lessons.map((lesson) => ({
    ...lesson,
    interviewQuestions:
      lesson.interviewQuestions || INTERVIEW_QUESTIONS_BY_LESSON[lesson.id] || [],
  })),
}));
