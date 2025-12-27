import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // Manual sidebar for the AI Native book
  aiNativeBookSidebar: [
    {
      type: 'category',
      label: 'AI Native Book: The Nervous System of Robots and AI Technology',
      items: [
        'ai-native-book/intro',
        'ai-native-book/sensory-input-systems',
        'ai-native-book/processing-decision-making',
        'ai-native-book/motor-control-output',
        'ai-native-book/learning-memory-systems',
        'ai-native-book/communication-networks',
        'ai-native-book/adaptive-evolutionary-systems',
        'ai-native-book/ethics-safety-considerations',
        'ai-native-book/future-developments',
        'ai-native-book/embodied-cognition',
        'ai-native-book/collective-intelligence',
        'ai-native-book/adaptive-neural-interfaces'
      ],
    },
  ],

  // Manual sidebar for the AI in Everyday Applications section
  aiEverydayApplicationsSidebar: [
    {
      type: 'category',
      label: 'AI in Everyday Applications',
      items: [
        'ai-everyday-applications/intro',
        'ai-everyday-applications/smart-assistants-voice-interfaces',
        'ai-everyday-applications/personalized-recommendation-systems',
        'ai-everyday-applications/smart-home-iot-integration',
        'ai-everyday-applications/transportation-mobility',
        'ai-everyday-applications/health-wellness-applications',
        'ai-everyday-applications/financial-technology',
        'ai-everyday-applications/social-media-content-platforms',
        'ai-everyday-applications/retail-ecommerce',
        'ai-everyday-applications/education-learning',
        'ai-everyday-applications/workplace-productivity'
      ],
    },
  ],

  // But you can create a sidebar manually
  /*
  tutorialSidebar: [
    'intro',
    'hello',
    {
      type: 'category',
      label: 'Tutorial',
      items: ['tutorial-basics/create-a-document'],
    },
  ],
   */
};

export default sidebars;
