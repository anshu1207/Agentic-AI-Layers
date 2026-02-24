import React from 'react';
import { Eye, Brain, HardDrive, Zap } from 'lucide-react';
import { LayerDefinition, LayerType } from './types';

export const LAYERS: LayerDefinition[] = [
  {
    id: LayerType.PERCEPTION,
    title: 'Perception',
    icon: <Eye className="w-6 h-6" />,
    description: 'The Perception Layer is responsible for collecting, interpreting, and preprocessing input data from the environment or the user.',
    responsibilities: [
      'Accept user input (text, voice, images, APIs, sensor data)',
      'Clean and normalize raw input',
      'Convert input into machine-understandable format (tokens, embeddings, structured data)'
    ],
    example: 'If the user says: "I want to learn Python for data science" - The perception layer: Captures the text, Removes noise, Identifies intent: learning request, Extracts keywords: Python, data science',
    color: 'text-blue-400 border-blue-400 bg-blue-900/20'
  },
  {
    id: LayerType.MEMORY,
    title: 'Memory',
    icon: <HardDrive className="w-6 h-6" />,
    description: 'The Memory Layer stores and retrieves information to make the system context-aware and personalized.',
    responsibilities: [
      'Store conversation history',
      'Store user preferences',
      'Store learned knowledge or previous decisions',
      'Retrieve relevant past data when needed'
    ],
    example: 'If the user previously said: "I am a B.Tech Data Science student" - The memory layer recalls this and adapts responses accordingly.',
    color: 'text-amber-400 border-amber-400 bg-amber-900/20'
  },
  {
    id: LayerType.REASONING,
    title: 'Reasoning',
    icon: <Brain className="w-6 h-6" />,
    description: 'The Reasoning Layer is the brain of the system. It decides what to do based on the perceived input.',
    responsibilities: [
      'Analyze intent and context',
      'Apply logic, rules, or AI models',
      'Plan next steps',
      'Decide which action or response is most suitable'
    ],
    example: 'From the earlier input, the reasoning layer decides: The user is a beginner, The best response is a structured learning roadmap, The response should include tools and examples',
    color: 'text-purple-400 border-purple-400 bg-purple-900/20'
  },
  {
    id: LayerType.ACTION,
    title: 'Action',
    icon: <Zap className="w-6 h-6" />,
    description: 'The Action Layer executes the final output decided by the reasoning layer.',
    responsibilities: [
      'Generate responses',
      'Call APIs',
      'Trigger tools or workflows',
      'Display results to the user'
    ],
    example: 'Returning a learning roadmap, Fetching data from a database, Sending an email or notification',
    color: 'text-green-400 border-green-400 bg-green-900/20'
  }
];
