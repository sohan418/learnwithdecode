import { AIFundamentalsSim } from './AIFundamentalsSim';
import { ActivationPlotSim } from './ActivationPlotSim';
import { AgentLoopSim } from './AgentLoopSim';
import { AttentionHeatmapSim } from './AttentionHeatmapSim';
import { BTreeSim } from './BTreeSim';
import { GradientDescentSim } from './GradientDescentSim';
import { NetworkHandshakeSim } from './NetworkHandshakeSim';
import { NeuronSim } from './NeuronSim';
import { OverfittingSim } from './OverfittingSim';
import { SoftmaxSim } from './SoftmaxSim';
import { TokenizerSim } from './TokenizerSim';
import { VectorDotSim } from './VectorDotSim';

const REGISTRY = {
  'ai-basics-sim': AIFundamentalsSim,
  'neuron-sim': NeuronSim,
  'gradient-sim': GradientDescentSim,
  'tokenizer-sim': TokenizerSim,
  'attention-sim': AttentionHeatmapSim,
  'agent-sim': AgentLoopSim,
  'network-sim': NetworkHandshakeSim,
  'btree-sim': BTreeSim,
  'softmax-sim': SoftmaxSim,
  'vector-dot-sim': VectorDotSim,
  'activation-sim': ActivationPlotSim,
  'overfitting-sim': OverfittingSim,
};

export function SimulatorView({ simulatorId }) {
  const Component = REGISTRY[simulatorId];
  if (!Component) return null;
  return <Component />;
}
