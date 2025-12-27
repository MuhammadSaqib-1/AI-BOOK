// Book content for search functionality
export const bookContent = `
# AI Native Book

## Introduction
This book explores the fundamental concepts of AI-native systems and their applications in modern technology.

## Adaptive Neural Interfaces
Adaptive neural interfaces represent a significant advancement in brain-computer interaction. These systems use machine learning algorithms to interpret neural signals and translate them into actionable commands. The key components include signal acquisition, preprocessing, feature extraction, and classification modules.

## Communication Networks
Communication networks in AI systems are designed to facilitate seamless data exchange between distributed components. These networks use protocols optimized for machine learning workloads, including gradient synchronization and model parameter updates.

## Sensory Input Systems
Sensory input systems form the foundation of AI perception. These systems process various types of input including visual, auditory, and tactile data. Advanced preprocessing techniques ensure high-quality data feeds to downstream processing components.

## Processing and Decision-Making
Processing and decision-making modules implement complex algorithms for reasoning and action selection. These systems often combine symbolic AI approaches with neural networks to achieve robust performance across diverse scenarios.

## Learning and Memory Systems
Learning and memory systems enable AI agents to acquire new knowledge and retain important information. These systems implement various learning paradigms including supervised, unsupervised, and reinforcement learning.

## Motor Control and Output
Motor control systems translate AI decisions into physical actions. These systems must operate with high precision and reliability to ensure safe and effective interaction with the physical world.

## Collective Intelligence
Collective intelligence emerges from the interaction of multiple AI agents working toward common goals. These systems leverage distributed computation and coordination mechanisms to solve complex problems.

## Ethics and Safety Considerations
Ethics and safety considerations are paramount in AI system design. These include fairness, accountability, transparency, and robustness against adversarial attacks.

## Adaptive Evolutionary Systems
Adaptive evolutionary systems implement mechanisms inspired by biological evolution to optimize AI components. These systems use genetic algorithms and other bio-inspired approaches to evolve solutions to complex problems.

## Embodied Cognition
Embodied cognition emphasizes the role of physical interaction with the environment in cognitive processes. AI systems implementing embodied cognition principles demonstrate enhanced learning and adaptation capabilities.

## Future Developments
Future developments in AI-native systems include more sophisticated neural architectures, improved human-AI collaboration, and enhanced safety mechanisms.
`;

// Function to search for relevant content based on query
export const searchBookContent = (query: string): { text: string; start: number; end: number; section?: string }[] => {
  const lowerQuery = query.toLowerCase();
  const queryTerms = lowerQuery.split(/\s+/).filter(term => term.length > 2);

  const paragraphs = bookContent.split(/\n\s*\n/).filter(p => p.trim().length > 0);
  const results: { text: string; start: number; end: number; section?: string }[] = [];

  paragraphs.forEach(paragraph => {
    if (paragraph.length < 10) return; // Skip very short paragraphs

    // Check if any query term appears in the paragraph
    const hasTerm = queryTerms.some(term => paragraph.toLowerCase().includes(term));

    if (hasTerm) {
      // Determine which section this paragraph belongs to
      let section = 'ai-native-book';
      if (paragraph.toLowerCase().includes('adaptive neural interfaces')) {
        section = 'adaptive-neural-interfaces';
      } else if (paragraph.toLowerCase().includes('communication networks')) {
        section = 'communication-networks';
      } else if (paragraph.toLowerCase().includes('sensory input')) {
        section = 'sensory-input-systems';
      } else if (paragraph.toLowerCase().includes('processing and decision')) {
        section = 'processing-decision-making';
      } else if (paragraph.toLowerCase().includes('learning and memory')) {
        section = 'learning-memory-systems';
      } else if (paragraph.toLowerCase().includes('motor control')) {
        section = 'motor-control-output';
      } else if (paragraph.toLowerCase().includes('collective intelligence')) {
        section = 'collective-intelligence';
      } else if (paragraph.toLowerCase().includes('ethics and safety')) {
        section = 'ethics-safety-considerations';
      } else if (paragraph.toLowerCase().includes('adaptive evolutionary')) {
        section = 'adaptive-evolutionary-systems';
      } else if (paragraph.toLowerCase().includes('embodied cognition')) {
        section = 'embodied-cognition';
      } else if (paragraph.toLowerCase().includes('future developments')) {
        section = 'future-developments';
      } else if (paragraph.toLowerCase().includes('introduction') || paragraph.toLowerCase().includes('intro')) {
        section = 'intro';
      }

      // Find the start and end positions of the relevant text
      const start = Math.max(0, bookContent.toLowerCase().indexOf(paragraph.toLowerCase()) - 50);
      const end = Math.min(bookContent.length, start + paragraph.length + 100);
      const context = bookContent.substring(start, end);

      results.push({
        text: context,
        start,
        end,
        section
      });
    }
  });

  // If no specific terms matched, return paragraphs that contain any related concepts
  if (results.length === 0) {
    const aiRelatedTerms = [
      'ai', 'artificial intelligence', 'machine learning', 'neural', 'network', 'algorithm',
      'learning', 'data', 'model', 'training', 'prediction', 'classification', 'system'
    ];

    const relatedTerm = aiRelatedTerms.find(term => lowerQuery.includes(term));

    if (relatedTerm) {
      paragraphs.forEach(paragraph => {
        if (paragraph.toLowerCase().includes(relatedTerm) && paragraph.length > 10) {
          // Determine which section this paragraph belongs to
          let section = 'ai-native-book';
          if (paragraph.toLowerCase().includes('adaptive neural interfaces')) {
            section = 'adaptive-neural-interfaces';
          } else if (paragraph.toLowerCase().includes('communication networks')) {
            section = 'communication-networks';
          } else if (paragraph.toLowerCase().includes('sensory input')) {
            section = 'sensory-input-systems';
          } else if (paragraph.toLowerCase().includes('processing and decision')) {
            section = 'processing-decision-making';
          } else if (paragraph.toLowerCase().includes('learning and memory')) {
            section = 'learning-memory-systems';
          } else if (paragraph.toLowerCase().includes('motor control')) {
            section = 'motor-control-output';
          } else if (paragraph.toLowerCase().includes('collective intelligence')) {
            section = 'collective-intelligence';
          } else if (paragraph.toLowerCase().includes('ethics and safety')) {
            section = 'ethics-safety-considerations';
          } else if (paragraph.toLowerCase().includes('adaptive evolutionary')) {
            section = 'adaptive-evolutionary-systems';
          } else if (paragraph.toLowerCase().includes('embodied cognition')) {
            section = 'embodied-cognition';
          } else if (paragraph.toLowerCase().includes('future developments')) {
            section = 'future-developments';
          } else if (paragraph.toLowerCase().includes('introduction') || paragraph.toLowerCase().includes('intro')) {
            section = 'intro';
          }

          const start = Math.max(0, bookContent.toLowerCase().indexOf(paragraph.toLowerCase()) - 50);
          const end = Math.min(bookContent.length, start + paragraph.length + 100);
          const context = bookContent.substring(start, end);

          results.push({
            text: context,
            start,
            end,
            section
          });
        }
      });
    }
  }

  return results.slice(0, 3); // Return top 3 results
};

// Function to find a specific paragraph/section by name
export const findParagraphByName = (paragraphName: string): { text: string; section?: string } | null => {
  const lowerQuery = paragraphName.toLowerCase().trim();

  // Define known section names and their content
  const knownSections: { [key: string]: { text: string; section: string } } = {
    'adaptive neural interfaces': {
      text: 'Adaptive neural interfaces represent a significant advancement in brain-computer interaction. These systems use machine learning algorithms to interpret neural signals and translate them into actionable commands. The key components include signal acquisition, preprocessing, feature extraction, and classification modules.',
      section: 'adaptive-neural-interfaces'
    },
    'communication networks': {
      text: 'Communication networks in AI systems are designed to facilitate seamless data exchange between distributed components. These networks use protocols optimized for machine learning workloads, including gradient synchronization and model parameter updates.',
      section: 'communication-networks'
    },
    'sensory input systems': {
      text: 'Sensory input systems form the foundation of AI perception. These systems process various types of input including visual, auditory, and tactile data. Advanced preprocessing techniques ensure high-quality data feeds to downstream processing components.',
      section: 'sensory-input-systems'
    },
    'processing and decision making': {
      text: 'Processing and decision-making modules implement complex algorithms for reasoning and action selection. These systems often combine symbolic AI approaches with neural networks to achieve robust performance across diverse scenarios.',
      section: 'processing-decision-making'
    },
    'learning and memory systems': {
      text: 'Learning and memory systems enable AI agents to acquire new knowledge and retain important information. These systems implement various learning paradigms including supervised, unsupervised, and reinforcement learning.',
      section: 'learning-memory-systems'
    },
    'motor control and output': {
      text: 'Motor control systems translate AI decisions into physical actions. These systems must operate with high precision and reliability to ensure safe and effective interaction with the physical world.',
      section: 'motor-control-output'
    },
    'collective intelligence': {
      text: 'Collective intelligence emerges from the interaction of multiple AI agents working toward common goals. These systems leverage distributed computation and coordination mechanisms to solve complex problems.',
      section: 'collective-intelligence'
    },
    'ethics and safety considerations': {
      text: 'Ethics and safety considerations are paramount in AI system design. These include fairness, accountability, transparency, and robustness against adversarial attacks.',
      section: 'ethics-safety-considerations'
    },
    'adaptive evolutionary systems': {
      text: 'Adaptive evolutionary systems implement mechanisms inspired by biological evolution to optimize AI components. These systems use genetic algorithms and other bio-inspired approaches to evolve solutions to complex problems.',
      section: 'adaptive-evolutionary-systems'
    },
    'embodied cognition': {
      text: 'Embodied cognition emphasizes the role of physical interaction with the environment in cognitive processes. AI systems implementing embodied cognition principles demonstrate enhanced learning and adaptation capabilities.',
      section: 'embodied-cognition'
    },
    'future developments': {
      text: 'Future developments in AI-native systems include more sophisticated neural architectures, improved human-AI collaboration, and enhanced safety mechanisms.',
      section: 'future-developments'
    },
    'introduction': {
      text: 'This book explores the fundamental concepts of AI-native systems and their applications in modern technology.',
      section: 'intro'
    }
  };

  // Check if the query matches any known section
  for (const [sectionName, content] of Object.entries(knownSections)) {
    if (lowerQuery.includes(sectionName) || sectionName.includes(lowerQuery)) {
      return {
        text: content.text,
        section: content.section
      };
    }
  }

  // If no exact match, try to find a partial match
  const allSectionNames = Object.keys(knownSections);
  for (const sectionName of allSectionNames) {
    if (sectionName.includes(lowerQuery) || lowerQuery.includes(sectionName)) {
      const content = knownSections[sectionName];
      return {
        text: content.text,
        section: content.section
      };
    }
  }

  return null;
};