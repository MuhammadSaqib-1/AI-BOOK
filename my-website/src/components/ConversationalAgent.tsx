import React, { useState, useEffect, useRef } from 'react';
import clsx from 'clsx';
import styles from './ConversationalAgent.module.css';
import { searchBookContent, findParagraphByName } from './BookContent';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface SourceChunk {
  id: string;
  text: string;
  chunk_index: number;
  start_pos: number;
  end_pos: number;
  metadata?: Record<string, any>;
}

interface SearchResult {
  text: string;
  start: number;
  end: number;
  section?: string;
}

interface HighlightedChunk {
  id: string;
  text: string;
  chunk_index: number;
  start_pos: number;
  end_pos: number;
  metadata?: Record<string, any>;
  highlightedText: string;
  linkUrl?: string;
}

interface QueryResponse {
  answer: string;
  source_chunks: SourceChunk[];
  status: string;
  traceability?: Record<string, any>;
}

// Get backend URL from document metadata or use default
const getBackendURL = (): string => {
  if (typeof document !== 'undefined') {
    const metaTag = document.querySelector('meta[name="REACT_APP_BACKEND_URL"]');
    return metaTag ? metaTag.getAttribute('content') || 'http://localhost:8000' : 'http://localhost:8000';
  }
  return 'http://localhost:8000'; // Default fallback for SSR
};

// Function to highlight keywords in text and create links
const highlightKeywords = (text: string, keywords: string[], query: string): string => {
  let highlightedText = text;
  const allKeywords = [...new Set([...keywords, ...query.toLowerCase().split(/\W+/).filter(k => k.length > 2)])]; // Include both provided keywords and query terms

  allKeywords.forEach(keyword => {
    if (keyword && keyword.length > 2) { // Only highlight words longer than 2 characters
      const regex = new RegExp(`(${keyword})`, 'gi');
      highlightedText = highlightedText.replace(regex, '<mark class="highlighted-keyword">$1</mark>');
    }
  });

  return highlightedText;
};

// Function to generate a link for the source chunk
const generateLinkForChunk = (chunk: SourceChunk, query: string): string => {
  // In a real implementation, this would link to the specific section of the book
  // For now, we'll create a placeholder that includes the chunk ID and query
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
  return `${baseUrl}/docs/ai-native-book#${chunk.id}?query=${encodeURIComponent(query)}`;
};

const BACKEND_URL = getBackendURL();

export default function ConversationalAgent(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<null | HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // Add welcome message when chat opens
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => {
        setMessages([
          {
            id: 'welcome',
            text: "Hello! I'm your AI Book Assistant. I can help answer questions based on content from the book. If your question contains words that are located in the book, I'll search and provide the relevant information with direct links to the content. What would you like to know?",
            isUser: false,
            timestamp: new Date()
          }
        ]);
      }, 300);
    }
  }, [isOpen, messages.length]);

  // Scroll to bottom of messages when needed with smart scrolling
  useEffect(() => {
    // Always scroll to bottom when messages change to ensure new messages are visible
    scrollToBottom();
  }, [messages]);


  const scrollToBottom = () => {
    // Always scroll to bottom to show the latest message
    setTimeout(() => {
      const messagesContainer = document.querySelector(`.${styles.messagesContainer}`);
      if (messagesContainer) {
        // Smooth scroll to the bottom to show the latest message
        messagesContainer.scrollTo({
          top: messagesContainer.scrollHeight,
          behavior: 'smooth'
        });
      }
    }, 50); // Shorter delay for better responsiveness
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim() !== '') {
      sendMessage();
    }
  };

  const queryRAGBackend = async (input: string): Promise<QueryResponse> => {
    try {
      const response = await fetch(`${BACKEND_URL}/v1/query`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: input,
          max_chunks: 5,
          score_threshold: 0.3  // Lower threshold to get more results
        })
      });

      if (!response.ok) {
        // If the backend is not available, return a helpful message
        console.warn('RAG backend not available, using enhanced fallback response');
        return await enhancedFallbackSearch(input);
      }

      const data: QueryResponse = await response.json();

      // If the backend returns no results, try enhanced fallback
      if (data.status === "not_found" || (data.source_chunks && data.source_chunks.length === 0)) {
        console.warn('No results from RAG backend, using enhanced fallback');
        return await enhancedFallbackSearch(input);
      }

      return data;
    } catch (error) {
      console.error('Error querying RAG backend:', error);
      // Always use enhanced fallback when there are any issues
      console.warn('Using enhanced fallback response due to backend error');
      return await enhancedFallbackSearch(input);
    }
  };

  // Enhanced fallback search function - more specific and helpful
  const enhancedFallbackSearch = async (query: string): Promise<QueryResponse> => {
    // Generate more contextually relevant responses based on the query
    const lowerQuery = query.toLowerCase().trim();

    // Check for greeting words - improved to handle more greeting variations
    const greetingWords = [
      'hi', 'hello', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening',
      'morning', 'afternoon', 'evening', 'good day', 'howdy', 'hola', 'bonjour', 'ciao'
    ];
    const isGreeting = greetingWords.some(greeting => lowerQuery.includes(greeting));

    if (isGreeting) {
      const greetingResponses = [
        "Hello! I'm your AI Book Assistant. I can help answer questions based on content from the book. If your question contains words that are located in the book, I'll search and provide the relevant information with direct links to the content. What would you like to know?",
        "Hi there! I'm here to help you with any questions about AI and machine learning from our book library. How can I assist you today?",
        "Greetings! I'm your AI assistant. Feel free to ask me anything about artificial intelligence, machine learning, or related topics from our collection.",
        "Hello! I'm excited to help you explore the world of AI. Please ask me any questions you have about the book content."
      ];
      const randomResponse = greetingResponses[Math.floor(Math.random() * greetingResponses.length)];

      return {
        answer: randomResponse,
        source_chunks: [],
        status: "greeting"
      };
    }

    // Check for conversational phrases like "how are you", "what's up", etc.
    const conversationalPhrases = [
      'how are you', 'how do you do', 'what\'s up', 'what\'s new', 'how\'s it going',
      'how are things', 'how is everything', 'how are you doing', 'how have you been',
      'what are you up to', 'what are you doing', 'tell me about yourself',
      'who are you', 'what is your name', 'introduce yourself', 'what can you do',
      'what do you do', 'what are you', 'describe yourself', 'tell me about you'
    ];

    const isConversational = conversationalPhrases.some(phrase => lowerQuery.includes(phrase));

    if (isConversational) {
      const conversationalResponses = [
        "I'm doing well, thank you for asking! I'm here to help you with any questions about AI and machine learning from our book library. What would you like to know?",
        "I'm your AI Book Assistant, ready to help! I can answer questions based on the book content. What can I assist you with today?",
        "Thanks for asking! I'm functioning properly and ready to help you explore AI concepts from our book collection. What would you like to learn about?",
        "I'm here and ready to assist! I specialize in answering questions about artificial intelligence and machine learning based on our book content. How can I help you?"
      ];
      const randomResponse = conversationalResponses[Math.floor(Math.random() * conversationalResponses.length)];

      return {
        answer: randomResponse,
        source_chunks: [],
        status: "conversational"
      };
    }

    // Improved question pattern detection
    const questionPatterns = [
      { pattern: /\b(what|who|where|when|why|how|can you|could you|would you|explain|define|describe|tell me about)\b/i, type: 'question' },
      { pattern: /\b(please|could you|would you|can you|help me|assist me)\b/i, type: 'request' },
      { pattern: /\b(find|search|look for|locate|show me|give me|information about)\b/i, type: 'search' }
    ];

    const hasQuestionPattern = questionPatterns.some(pattern => pattern.pattern.test(lowerQuery));

    // Check if user is asking for a specific paragraph/section
    const specificParagraph = findParagraphByName(query);
    let response = '';

    if (specificParagraph) {
      // User asked for a specific paragraph, return that content directly
      let highlightedText = specificParagraph.text;
      const allKeywords = [...new Set([...query.toLowerCase().split(/\W+/).filter(k => k.length > 2)])];

      allKeywords.forEach(keyword => {
        if (keyword && keyword.length > 2) {
          const regex = new RegExp(`(${keyword})`, 'gi');
          highlightedText = highlightedText.replace(regex, '<mark class="highlighted-keyword">$1</mark>');
        }
      });

      response = `Here is the requested content from the book:\n\n**${query}**\n<div class="source-chunk"><p>${highlightedText}</p></div>`;
    } else {
      // Check if query contains terms related to the book content
      const bookRelatedTerms = [
        'ai', 'artificial intelligence', 'machine learning', 'ml', 'neural network', 'deep learning',
        'nlp', 'natural language', 'robotics', 'algorithm', 'neural', 'learning', 'intelligent',
        'cognitive', 'automation', 'data', 'model', 'training', 'prediction', 'classification',
        'computer vision', 'transformer', 'gpt', 'llm', 'large language model', 'chatbot',
        'automation', 'cognition', 'perception', 'reasoning', 'planning', 'knowledge representation',
        'neural network', 'supervised learning', 'unsupervised learning', 'reinforcement learning',
        'backpropagation', 'gradient descent', 'convolutional', 'recurrent', 'lstm', 'gru',
        'attention mechanism', 'transformer architecture', 'self-attention', 'encoder', 'decoder'
      ];

      const isBookRelated = bookRelatedTerms.some(term => lowerQuery.includes(term));
      const hasBookReference = lowerQuery.includes('book') || lowerQuery.includes('library') || lowerQuery.includes('content');

      // Construct response based on detected patterns
      if (isBookRelated || hasBookReference) {
        // Search the actual book content for relevant information
        const searchResults = searchBookContent(query);

        if (searchResults.length > 0) {
          // Use the found content from the book
          response = `I found the following information from the book about "${query}":\n\n`;

          searchResults.forEach((result, index) => {
            // Highlight the query terms in the result
            let highlightedText = result.text;
            const allKeywords = [...new Set([...query.toLowerCase().split(/\W+/).filter(k => k.length > 2)])];

            allKeywords.forEach(keyword => {
              if (keyword && keyword.length > 2) {
                const regex = new RegExp(`(${keyword})`, 'gi');
                highlightedText = highlightedText.replace(regex, '<mark class="highlighted-keyword">$1</mark>');
              }
            });

            response += `**Result ${index + 1}:** ${highlightedText}\n\n`;
          });
        } else {
          // If no specific content found, provide general information
          if (lowerQuery.includes('ai') || lowerQuery.includes('artificial intelligence')) {
            response = `Artificial Intelligence (AI) is a core topic in our AI Book Library. AI refers to the simulation of human intelligence in machines that are programmed to think like humans and mimic their actions. The term may also be applied to any machine that exhibits traits associated with a human mind such as learning and problem-solving. Our books cover AI fundamentals, neural networks, machine learning, and practical applications extensively.`;
          } else if (lowerQuery.includes('machine learning') || lowerQuery.includes('ml')) {
            response = `Machine Learning is extensively covered in our AI Book Library. It's a subset of AI that enables systems to learn and improve from experience without being explicitly programmed. It focuses on developing algorithms that can access data and use it to learn for themselves. Our books detail supervised, unsupervised, and reinforcement learning techniques with practical examples.`;
          } else if (lowerQuery.includes('neural') && lowerQuery.includes('network')) {
            response = `Neural networks are a major topic in our AI Book Library. They are a series of algorithms that mimic the operations of a human brain to recognize relationships between vast amounts of data. They are used in various applications such as image recognition, speech recognition, and natural language processing. Our books cover both basic perceptrons and advanced architectures like CNNs and RNNs.`;
          } else if (lowerQuery.includes('deep learning') || lowerQuery.includes('deep')) {
            response = `Deep Learning is comprehensively covered in our AI Book Library. It's part of a broader family of machine learning methods based on artificial neural networks with representation learning. Learning can be supervised, semi-supervised or unsupervised. Our books include practical implementations and real-world applications of deep learning.`;
          } else if (lowerQuery.includes('nlp') || lowerQuery.includes('natural language')) {
            response = `Natural Language Processing (NLP) is an important topic in our AI Book Library. It's a field of AI focused on making human language accessible to computers. It involves processing and analyzing large amounts of natural language data. Our books cover tokenization, sentiment analysis, language models, and transformer architectures.`;
          } else if (lowerQuery.includes('robotics')) {
            response = `Robotics is covered in our AI Book Library as an interdisciplinary field combining mechanical engineering, electrical engineering, computer science, and others. It deals with the design, construction, operation, and use of robots. Our books explore how AI is integrated with robotics for autonomous systems.`;
          } else if (lowerQuery.includes('algorithm')) {
            response = `Algorithms are fundamental to AI and are covered throughout our AI Book Library. An algorithm is a step-by-step procedure for solving a problem or completing a task. In computer science, algorithms provide specific sets of instructions that computers can execute. Our books detail algorithms for search, optimization, and learning in AI systems.`;
          } else if (hasBookReference) {
            response = `Our AI Book Library contains comprehensive resources on artificial intelligence, machine learning, neural networks, deep learning, and related topics. The books cover both theoretical foundations and practical implementations. You can ask me about specific AI concepts, techniques, or applications, and I'll do my best to provide information from our collection.`;
          } else {
            // For other book-related queries with more context
            response = `The AI Book Library contains detailed information about ${query}. Our books cover both theoretical foundations and practical implementations of various AI concepts. You can ask me about specific aspects of ${query}, and I'll provide detailed information from our book collection.`;
          }
        }

        // Add helpful follow-up based on question patterns
        if (hasQuestionPattern) {
          response += `\n\nIf you're looking for specific information, try asking more detailed questions like "What is [specific concept]?" or "Explain [topic] in the book."`;
        } else {
          response += `\n\nTo get the most relevant information, please ask specific questions about AI concepts or topics from the book.`;
        }
      } else {
        // For non-book-related queries, provide a more guided response
        if (hasQuestionPattern) {
          response = `I specialize in answering questions about AI and related topics from our book library. Your question about "${query}" might be outside the scope of our AI Book Library. I can help with topics like artificial intelligence, machine learning, neural networks, deep learning, natural language processing, robotics, and other AI-related subjects. For example, you could ask: "What is machine learning?", "Explain neural networks", or "How does deep learning work?"`;
        } else {
          response = `I'm designed to help with questions about AI and related topics from our book library. Your input "${query}" seems to be outside the scope of our AI Book Library. I can help with topics like artificial intelligence, machine learning, neural networks, deep learning, natural language processing, robotics, and other AI-related subjects. What specific AI concept would you like to know about?`;
        }
      }
    }

    response += ` If you have a more specific question about AI, machine learning, or related topics from our book library, please ask, and I'll try to provide more targeted information.`;

    // Search for relevant content to include as source chunks
    // If it's a specific paragraph request, create a source chunk for that
    let sourceChunks: SourceChunk[] = [];
    if (specificParagraph) {
      sourceChunks = [{
        id: `specific-paragraph-${Date.now()}`,
        text: specificParagraph.text,
        chunk_index: 0,
        start_pos: 0,
        end_pos: specificParagraph.text.length,
        metadata: {
          source: 'book-content',
          type: 'specific-paragraph',
          section: specificParagraph.section || 'ai-native-book'
        }
      }];
    } else {
      // For general search results
      const searchResults = searchBookContent(query);
      sourceChunks = searchResults.map((result, index) => ({
        id: `search-result-${index}`,
        text: result.text,
        chunk_index: index,
        start_pos: result.start,
        end_pos: result.end,
        metadata: {
          source: 'book-content',
          type: 'search-result',
          section: result.section || 'ai-native-book'
        }
      }));
    }

    return {
      answer: response,
      source_chunks: sourceChunks,
      status: "enhanced_fallback"
    };
  };

  // Original fallback function (kept for compatibility)
  const fallbackInternetSearch = async (query: string): Promise<QueryResponse> => {
    // This function is kept for compatibility but enhancedFallbackSearch is used primarily
    return await enhancedFallbackSearch(query);
  };

  const sendMessage = async () => {
    if (inputValue.trim() === '') return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Query the RAG backend
      const response = await queryRAGBackend(inputValue);

      // Calculate typing delay but cap it for better UX
      const words = response.answer.split(' ').length;
      // Faster typing simulation: 300ms per 10 words, max 1.5 seconds
      const typingDelay = Math.max(300, Math.min(1500, (words / 10) * 300));

      // Wait for the typing simulation period
      await new Promise(resolve => setTimeout(resolve, typingDelay));

      // Process the response and handle source chunks if they exist
      let enhancedResponse = response.answer;

      // If there are source chunks, process them to add highlighting
      if (response.source_chunks && response.source_chunks.length > 0) {
        // Add a section for source chunks with highlighting
        response.source_chunks.forEach((chunk, index) => {
          // Highlight keywords from the original input in the chunk text
          const keywords = inputValue.toLowerCase().split(/\W+/).filter(k => k.length > 2);
          let highlightedText = chunk.text;

          keywords.forEach(keyword => {
            if (keyword && keyword.length > 2) {
              const regex = new RegExp(`(${keyword})`, 'gi');
              highlightedText = highlightedText.replace(regex, '<mark class="highlighted-keyword">$1</mark>');
            }
          });

          // Add the source chunk to the response if it's not already included
          if (!enhancedResponse.includes(chunk.text.substring(0, 50))) { // Check if it's already in the response
            enhancedResponse += `\n\n**Additional Content:**\n<div class="source-chunk"><p>${highlightedText}</p></div>`;
          }
        });
      }

      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: enhancedResponse,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      // Faster error response
      await new Promise(resolve => setTimeout(resolve, 400));

      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: "I apologize, but I encountered an issue processing your request. Please try rephrasing your question.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
    } finally {
      setIsLoading(false);
      // Focus back to the input after loading is complete
      setTimeout(() => {
        const inputElement = document.querySelector(`.${styles.inputContainer} input`) as HTMLInputElement;
        if (inputElement) {
          inputElement.focus();
        }
      }, 100);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Function to scroll to a specific source chunk
  const scrollToSourceChunk = (chunkId: string) => {
    setTimeout(() => {
      const element = document.getElementById(chunkId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Add visual indication that this is the focused element
        element.style.backgroundColor = '#ffeb3b';
        element.style.transition = 'background-color 2s ease';
        setTimeout(() => {
          if (element) {
            element.style.backgroundColor = '';
          }
        }, 2000);
      }
    }, 100);
  };

  return (
    <div className={styles.agentContainer}>
      {isOpen ? (
        <div className={styles.agentWindow}>
          <div className={styles.agentHeader}>
            <div className={styles.headerContent}>
              <div className={styles.avatar}>
                <div className={styles.chipIcon}>
                  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <rect x="15" y="20" width="70" height="60" rx="8" fill="#ffffff" stroke="#ffffff" stroke-width="2" opacity="0.2"/>
                    <rect x="20" y="25" width="60" height="50" rx="4" fill="#ffffff" opacity="0.1"/>
                    <rect x="25" y="35" width="50" height="2" fill="#ffffff" opacity="0.3"/>
                    <rect x="25" y="45" width="40" height="2" fill="#ffffff" opacity="0.3"/>
                    <rect x="25" y="55" width="45" height="2" fill="#ffffff" opacity="0.3"/>
                    <rect x="25" y="65" width="35" height="2" fill="#ffffff" opacity="0.3"/>
                    <rect x="50" y="75" width="20" height="10" rx="2" fill="#ffffff" opacity="0.7"/>
                  </svg>
                </div>
              </div>
              <div className={styles.headerText}>
                <h4>AI Book Assistant</h4>
                <p>Ask about content in my book</p>
              </div>
            </div>
            <button
              className={styles.closeButton}
              onClick={toggleChat}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>
          <div className={styles.agentBody}>
            <div className={styles.messagesContainer} ref={messagesContainerRef}>
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={clsx(styles.message, {
                    [styles.userMessage]: message.isUser,
                    [styles.agentMessage]: !message.isUser
                  })}
                >
                  <div className={styles.messageContent}>
                    {message.isUser ? (
                      message.text
                    ) : (
                      <div dangerouslySetInnerHTML={{ __html: message.text.replace(/\n/g, '<br />') }} />
                    )}
                  </div>
                  <div className={styles.messageTime}>
                    {formatTime(message.timestamp)}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className={clsx(styles.message, styles.agentMessage)}>
                  <div className={styles.messageContent}>
                    <div className={styles.typingIndicator}>
                      <div className={styles.dot}></div>
                      <div className={styles.dot}></div>
                      <div className={styles.dot}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            <div className={styles.inputContainer}>
              <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about content in my book..."
                disabled={false} // Keep input enabled during loading
                style={{ opacity: isLoading ? 0.6 : 1 }} // Visual indicator when loading
              />
              <button
                onClick={sendMessage}
                disabled={inputValue.trim() === ''} // Only disable when input is empty
                style={{ opacity: isLoading ? 0.6 : 1 }} // Visual indicator when loading
                className={styles.sendButton}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <button
        className={clsx(styles.agentButton, {
          [styles.open]: isOpen
        })}
        onClick={toggleChat}
        aria-label={isOpen ? "Close chat" : "Open AI Assistant"}
      >
        <div className={styles.buttonContent}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" fill="#61dafb"/>
          </svg>
          <span className={styles.buttonText}>AI BOOK</span>
        </div>
      </button>
    </div>
  );
}