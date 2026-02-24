import React from 'react';

export enum LayerType {
  PERCEPTION = 'Perception',
  MEMORY = 'Memory',
  REASONING = 'Reasoning',
  ACTION = 'Action'
}

export interface LayerDefinition {
  id: LayerType;
  title: string;
  icon: React.ReactNode;
  description: string;
  responsibilities: string[];
  example: string;
  color: string;
}

export interface SimulationStep {
  layer: LayerType;
  status: 'idle' | 'processing' | 'complete';
  output: string;
  details?: string;
}

export interface AgentResponse {
  perception: string;
  memory: string;
  reasoning: string;
  action: string;
  final_output: string;
}