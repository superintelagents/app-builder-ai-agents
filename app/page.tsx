'use client'

import { useState } from 'react'
import { 
  MessageSquare, 
  Bot, 
  Code, 
  Palette, 
  Database, 
  TestTube, 
  Rocket,
  FileCode,
  Layers,
  Zap,
  CheckCircle,
  Clock,
  User,
  Settings,
  Activity,
  Play,
  Github,
  Eye
} from 'lucide-react'

interface AppBuildStep {
  id: string
  title: string
  description: string
  agent: string
  status: 'pending' | 'in_progress' | 'completed'
  timestamp: Date
  outputs?: string[]
  code?: string
}

interface GeneratedApp {
  name: string
  description: string
  features: string[]
  tech_stack: string[]
  preview_url?: string
  github_url?: string
  components: number
  lines_of_code: number
}

export default function AppBuilderDemo() {
  const [requirement, setRequirement] = useState('')
  const [buildSteps, setBuildSteps] = useState<AppBuildStep[]>([])
  const [generatedApp, setGeneratedApp] = useState<GeneratedApp | null>(null)
  const [isBuilding, setIsBuilding] = useState(false)

  const specializedAgents = [
    {
      name: 'Requirements Analyst Agent',
      icon: MessageSquare,
      color: 'text-blue-400',
      capabilities: ['Parse user requirements', 'Extract features', 'Define specifications', 'Create user stories'],
      tools: ['NLP processing', 'Requirements parsing', 'Feature extraction', 'Story generation']
    },
    {
      name: 'Architecture Agent',
      icon: Layers,
      color: 'text-purple-400',
      capabilities: ['Design system architecture', 'Choose tech stack', 'Plan database schema', 'Define APIs'],
      tools: ['Architecture patterns', 'Technology selection', 'Schema design', 'API planning']
    },
    {
      name: 'Frontend Agent',
      icon: Palette,
      color: 'text-pink-400',
      capabilities: ['Generate UI components', 'Create responsive designs', 'Handle user interactions', 'Implement styling'],
      tools: ['React/Vue/Angular', 'CSS frameworks', 'Component libraries', 'Design systems']
    },
    {
      name: 'Backend Agent',
      icon: Database,
      color: 'text-green-400',
      capabilities: ['Create API endpoints', 'Design database', 'Handle authentication', 'Implement business logic'],
      tools: ['Node.js/Python/Go', 'Database design', 'API frameworks', 'Authentication systems']
    },
    {
      name: 'Testing Agent',
      icon: TestTube,
      color: 'text-yellow-400',
      capabilities: ['Write unit tests', 'Create integration tests', 'Performance testing', 'Security testing'],
      tools: ['Jest/Pytest/Go test', 'Test automation', 'Load testing', 'Security scanning']
    },
    {
      name: 'Deployment Agent',
      icon: Rocket,
      color: 'text-cyan-400',
      capabilities: ['Deploy applications', 'Setup CI/CD', 'Monitor performance', 'Handle scaling'],
      tools: ['Docker/K8s', 'CI/CD pipelines', 'Cloud platforms', 'Monitoring tools']
    }
  ]

  const sampleApps = [
    {
      name: 'Task Management App',
      requirement: 'Build a task management app with user authentication, project creation, task assignment, real-time collaboration, and progress tracking dashboard',
      features: ['User Authentication', 'Project Management', 'Task Assignment', 'Real-time Updates', 'Progress Dashboard', 'Team Collaboration'],
      tech_stack: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'JWT Auth'],
      components: 24,
      lines_of_code: 3420
    },
    {
      name: 'E-commerce Platform',
      requirement: 'Create an e-commerce platform with product catalog, shopping cart, payment processing, order management, and admin dashboard',
      features: ['Product Catalog', 'Shopping Cart', 'Payment Gateway', 'Order Tracking', 'Admin Panel', 'Inventory Management'],
      tech_stack: ['Next.js', 'Express', 'PostgreSQL', 'Stripe API', 'Redis'],
      components: 31,
      lines_of_code: 4850
    },
    {
      name: 'Learning Management System',
      requirement: 'Build an LMS with course creation, student enrollment, video streaming, quizzes, progress tracking, and certificates',
      features: ['Course Builder', 'Video Streaming', 'Quiz System', 'Progress Tracking', 'Certificates', 'Discussion Forums'],
      tech_stack: ['Vue.js', 'Django', 'MySQL', 'AWS S3', 'WebRTC'],
      components: 28,
      lines_of_code: 4200
    }
  ]

  const handleBuildApp = async (req: string) => {
    if (!req.trim()) return

    setRequirement(req)
    setIsBuilding(true)
    setBuildSteps([])
    setGeneratedApp(null)

    // Simulate the app building process
    await simulateAppBuilding(req)
  }

  const simulateAppBuilding = async (req: string) => {
    const steps: AppBuildStep[] = [
      {
        id: '1',
        title: 'Analyzing Requirements',
        description: 'Processing user requirements and extracting features',
        agent: 'Requirements Analyst Agent',
        status: 'pending',
        timestamp: new Date()
      },
      {
        id: '2',
        title: 'Designing Architecture',
        description: 'Creating system architecture and selecting tech stack',
        agent: 'Architecture Agent',
        status: 'pending',
        timestamp: new Date()
      },
      {
        id: '3',
        title: 'Building Frontend',
        description: 'Generating UI components and user interfaces',
        agent: 'Frontend Agent',
        status: 'pending',
        timestamp: new Date()
      },
      {
        id: '4',
        title: 'Creating Backend',
        description: 'Developing API endpoints and database schema',
        agent: 'Backend Agent',
        status: 'pending',
        timestamp: new Date()
      },
      {
        id: '5',
        title: 'Writing Tests',
        description: 'Creating comprehensive test suites',
        agent: 'Testing Agent',
        status: 'pending',
        timestamp: new Date()
      },
      {
        id: '6',
        title: 'Deploying Application',
        description: 'Deploying to production and setting up monitoring',
        agent: 'Deployment Agent',
        status: 'pending',
        timestamp: new Date()
      }
    ]

    setBuildSteps(steps)

    // Process each step
    for (let i = 0; i < steps.length; i++) {
      // Update current step to in_progress
      setBuildSteps(prev => 
        prev.map((step, idx) => 
          idx === i ? { ...step, status: 'in_progress', timestamp: new Date() } : step
        )
      )

      await new Promise(resolve => setTimeout(resolve, 2000))

      // Complete current step with outputs
      setBuildSteps(prev => 
        prev.map((step, idx) => 
          idx === i ? { 
            ...step, 
            status: 'completed', 
            timestamp: new Date(),
            outputs: generateStepOutputs(step.agent),
            code: i === 2 || i === 3 ? generateSampleCode(step.agent) : undefined
          } : step
        )
      )

      await new Promise(resolve => setTimeout(resolve, 1000))
    }

    // Generate final app
    const app = generateAppResult(req)
    setGeneratedApp(app)
    setIsBuilding(false)
  }

  const generateStepOutputs = (agent: string): string[] => {
    const outputs = {
      'Requirements Analyst Agent': [
        'Extracted 8 core features from requirements',
        'Generated 15 user stories',
        'Identified 3 user roles and permissions',
        'Created functional specifications document'
      ],
      'Architecture Agent': [
        'Selected modern tech stack (React + Node.js)',
        'Designed microservices architecture',
        'Created database schema with 12 tables',
        'Defined 24 API endpoints'
      ],
      'Frontend Agent': [
        'Generated 18 React components',
        'Created responsive design system',
        'Implemented user authentication flow',
        'Added real-time updates with WebSocket'
      ],
      'Backend Agent': [
        'Built REST API with 24 endpoints',
        'Implemented JWT authentication',
        'Created database migrations',
        'Added input validation and error handling'
      ],
      'Testing Agent': [
        'Wrote 45 unit tests (98% coverage)',
        'Created 12 integration tests',
        'Added end-to-end test scenarios',
        'Implemented performance benchmarks'
      ],
      'Deployment Agent': [
        'Containerized with Docker',
        'Set up CI/CD pipeline',
        'Deployed to AWS/Vercel',
        'Configured monitoring and alerts'
      ]
    }
    return outputs[agent as keyof typeof outputs] || []
  }

  const generateSampleCode = (agent: string): string => {
    if (agent === 'Frontend Agent') {
      return `// Generated React Component
import React, { useState, useEffect } from 'react';
import { Card, Button } from '../components/ui';

export const TaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/tasks');
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-4">Tasks</h2>
      {loading ? (
        <div>Loading...</div>
      ) : (
        tasks.map(task => (
          <div key={task.id} className="mb-2">
            {task.title}
          </div>
        ))
      )}
    </Card>
  );
};`
    } else if (agent === 'Backend Agent') {
      return `// Generated API Endpoint
import express from 'express';
import { Task } from '../models/Task';
import { auth } from '../middleware/auth';

const router = express.Router();

// GET /api/tasks
router.get('/tasks', auth, async (req, res) => {
  try {
    const tasks = await Task.find({ 
      userId: req.user.id 
    }).sort({ createdAt: -1 });
    
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to fetch tasks' 
    });
  }
});

// POST /api/tasks
router.post('/tasks', auth, async (req, res) => {
  try {
    const { title, description, priority } = req.body;
    
    const task = new Task({
      title,
      description,
      priority,
      userId: req.user.id,
      status: 'pending'
    });
    
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ 
      error: 'Failed to create task' 
    });
  }
});

export default router;`
    }
    return ''
  }

  const generateAppResult = (req: string): GeneratedApp => {
    // Simple keyword-based app generation for demo
    const keywords = req.toLowerCase()
    
    if (keywords.includes('task') || keywords.includes('project')) {
      return sampleApps[0]
    } else if (keywords.includes('ecommerce') || keywords.includes('shop')) {
      return sampleApps[1]
    } else if (keywords.includes('learning') || keywords.includes('course')) {
      return sampleApps[2]
    }
    
    // Default generic app
    return {
      name: 'Custom Application',
      description: 'AI-generated application based on your requirements',
      features: ['User Authentication', 'Dashboard', 'Data Management', 'Real-time Updates'],
      tech_stack: ['React', 'Node.js', 'MongoDB', 'WebSocket'],
      components: 15,
      lines_of_code: 2800
    }
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <Code className="w-8 h-8 text-purple-400" />
                <div>
                  <h1 className="text-xl font-semibold text-white">App Builder AI Agent Network</h1>
                  <p className="text-sm text-gray-400">SuperIntelAgents.ai Case Study</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-400">All agents online</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Build Interface */}
          <div className="lg:col-span-2">
            
            {/* App Builder Interface */}
            <div className="bg-gray-800 rounded-xl border border-gray-700 mb-8">
              <div className="border-b border-gray-700 p-4">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Bot className="w-5 h-5 text-purple-400" />
                  AI App Builder
                </h2>
                <p className="text-sm text-gray-400 mt-1">Describe your app idea and watch AI agents build it</p>
              </div>
              
              <div className="p-6">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Describe your application
                  </label>
                  <textarea
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    placeholder="Example: Build a task management app with user authentication, project creation, task assignment, and real-time collaboration..."
                    className="w-full h-32 bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 resize-none"
                  />
                </div>
                
                <div className="flex gap-4 mb-6">
                  <button
                    onClick={() => handleBuildApp(requirement)}
                    disabled={isBuilding || !requirement.trim()}
                    className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                  >
                    <Zap className="w-4 h-4" />
                    {isBuilding ? 'Building App...' : 'Build App'}
                  </button>
                  
                  <div className="flex gap-2">
                    {sampleApps.slice(0, 2).map((app, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleBuildApp(app.requirement)}
                        disabled={isBuilding}
                        className="px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 disabled:opacity-50 text-sm"
                      >
                        Try: {app.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Examples */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {sampleApps.map((app, idx) => (
                    <div key={idx} className="p-4 bg-gray-700/50 rounded-lg">
                      <h4 className="font-medium text-white mb-2">{app.name}</h4>
                      <p className="text-xs text-gray-400 mb-3">{app.features.slice(0, 3).join(' • ')}</p>
                      <button
                        onClick={() => handleBuildApp(app.requirement)}
                        disabled={isBuilding}
                        className="w-full px-3 py-1 bg-purple-600/20 text-purple-400 rounded text-sm hover:bg-purple-600/30 disabled:opacity-50"
                      >
                        Build This
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Build Progress */}
            {buildSteps.length > 0 && (
              <div className="bg-gray-800 rounded-xl border border-gray-700 mb-8">
                <div className="border-b border-gray-700 p-4">
                  <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Activity className="w-5 h-5 text-green-400" />
                    Build Progress
                  </h3>
                </div>
                
                <div className="p-6 space-y-4">
                  {buildSteps.map((step) => (
                    <div key={step.id} className="flex gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === 'completed' ? 'bg-green-500' :
                        step.status === 'in_progress' ? 'bg-yellow-500 animate-pulse' :
                        'bg-gray-600'
                      }`}>
                        {step.status === 'completed' && <CheckCircle className="w-4 h-4 text-white" />}
                        {step.status === 'in_progress' && <Clock className="w-4 h-4 text-white" />}
                        {step.status === 'pending' && <div className="w-3 h-3 bg-gray-400 rounded-full" />}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-white">{step.title}</h4>
                          <span className="text-xs text-gray-500">
                            {step.timestamp.toLocaleTimeString()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-400 mb-2">{step.description}</p>
                        <p className="text-xs text-purple-400 mb-2">Agent: {step.agent}</p>
                        
                        {step.outputs && (
                          <div className="mt-3 space-y-1">
                            {step.outputs.map((output, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-xs text-green-400">
                                <CheckCircle className="w-3 h-3" />
                                {output}
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {step.code && (
                          <div className="mt-3">
                            <div className="bg-gray-900 rounded p-3 text-xs">
                              <pre className="text-gray-300 overflow-x-auto whitespace-pre-wrap">
                                {step.code.slice(0, 300)}...
                              </pre>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Generated App Result */}
            {generatedApp && (
              <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/20 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                  <div>
                    <h3 className="text-xl font-semibold text-white">Application Built Successfully!</h3>
                    <p className="text-gray-400">Your app is ready for deployment</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-white mb-2">{generatedApp.name}</h4>
                    <p className="text-gray-400 mb-4">{generatedApp.description}</p>
                    
                    <h5 className="font-medium text-white mb-2">Features:</h5>
                    <ul className="space-y-1 mb-4">
                      {generatedApp.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                          <CheckCircle className="w-3 h-3 text-green-400" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="bg-gray-800 rounded p-3 text-center">
                        <div className="text-2xl font-bold text-purple-400">{generatedApp.components}</div>
                        <div className="text-xs text-gray-400">Components</div>
                      </div>
                      <div className="bg-gray-800 rounded p-3 text-center">
                        <div className="text-2xl font-bold text-green-400">{generatedApp.lines_of_code.toLocaleString()}</div>
                        <div className="text-xs text-gray-400">Lines of Code</div>
                      </div>
                    </div>
                    
                    <h5 className="font-medium text-white mb-2">Tech Stack:</h5>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {generatedApp.tech_stack.map((tech, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-4 mt-6">
                  <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500">
                    <Eye className="w-4 h-4" />
                    Preview App
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600">
                    <Github className="w-4 h-4" />
                    View Code
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-500">
                    <Rocket className="w-4 h-4" />
                    Deploy
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Agent Network Panel */}
          <div className="space-y-6">
            
            {/* Specialized Agents */}
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5 text-purple-400" />
                AI Agent Network
              </h3>
              <div className="space-y-4">
                {specializedAgents.map((agent, idx) => {
                  const Icon = agent.icon
                  return (
                    <div key={idx} className="p-3 bg-gray-700/50 rounded-lg">
                      <div className="flex items-center gap-3 mb-2">
                        <Icon className={`w-5 h-5 ${agent.color}`} />
                        <h4 className="font-medium text-white text-sm">{agent.name}</h4>
                      </div>
                      <div className="text-xs text-gray-400 space-y-1">
                        <div><strong>Capabilities:</strong></div>
                        {agent.capabilities.slice(0, 2).map((cap, i) => (
                          <div key={i}>• {cap}</div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Agent Capabilities Overview */}
        <div className="mt-12">
          <h2 className="text-2xl font-semibold text-white mb-6">Complete App Development Pipeline</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specializedAgents.map((agent, idx) => {
              const Icon = agent.icon
              return (
                <div key={idx} className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className={`w-6 h-6 ${agent.color}`} />
                    <h3 className="text-lg font-semibold text-white">{agent.name}</h3>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-medium text-gray-300 mb-2">Capabilities</h4>
                      <div className="space-y-1">
                        {agent.capabilities.map((cap, i) => (
                          <div key={i} className="text-sm text-gray-400 flex items-center gap-2">
                            <CheckCircle className="w-3 h-3 text-green-400" />
                            {cap}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-gray-300 mb-2">Tools & Technologies</h4>
                      <div className="space-y-1">
                        {agent.tools.map((tool, i) => (
                          <div key={i} className="text-sm text-gray-400 flex items-center gap-2">
                            <Zap className="w-3 h-3 text-yellow-400" />
                            {tool}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Technical Architecture */}
        <div className="mt-12 bg-gray-800 rounded-xl border border-gray-700 p-8">
          <h2 className="text-2xl font-semibold text-white mb-6">How It Works</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-medium text-white mb-4">Single Request, Complete App</h3>
              <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm mb-4">
                <div className="text-green-400">POST /build-app</div>
                <div className="text-gray-400 mt-2">
                  {`{
  "requirements": "Build a task management app...",
  "preferences": {
    "tech_stack": "modern",
    "ui_style": "minimal",
    "deployment": "cloud"
  }
}`}
                </div>
              </div>
              
              <h4 className="text-md font-medium text-white mt-6 mb-3">Agent Coordination:</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <div>1. <strong>Requirements Agent</strong> analyzes and structures requirements</div>
                <div>2. <strong>Architecture Agent</strong> designs system and selects tech stack</div>
                <div>3. <strong>Frontend Agent</strong> creates UI components and interactions</div>
                <div>4. <strong>Backend Agent</strong> builds APIs and database</div>
                <div>5. <strong>Testing Agent</strong> creates comprehensive test suites</div>
                <div>6. <strong>Deployment Agent</strong> deploys and monitors the app</div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-white mb-4">What Gets Generated</h3>
              <div className="space-y-4">
                <div className="bg-gray-900 rounded-lg p-4">
                  <h4 className="font-medium text-blue-400 mb-2">🎨 Frontend Components</h4>
                  <p className="text-sm text-gray-400">Responsive React/Vue components with modern UI design</p>
                </div>
                
                <div className="bg-gray-900 rounded-lg p-4">
                  <h4 className="font-medium text-green-400 mb-2">⚡ Backend APIs</h4>
                  <p className="text-sm text-gray-400">RESTful APIs with authentication, validation, and security</p>
                </div>
                
                <div className="bg-gray-900 rounded-lg p-4">
                  <h4 className="font-medium text-purple-400 mb-2">🗄️ Database Schema</h4>
                  <p className="text-sm text-gray-400">Optimized database design with relationships and indexes</p>
                </div>
                
                <div className="bg-gray-900 rounded-lg p-4">
                  <h4 className="font-medium text-yellow-400 mb-2">🧪 Test Suites</h4>
                  <p className="text-sm text-gray-400">Unit, integration, and E2E tests with high coverage</p>
                </div>
                
                <div className="bg-gray-900 rounded-lg p-4">
                  <h4 className="font-medium text-cyan-400 mb-2">🚀 Deployment Config</h4>
                  <p className="text-sm text-gray-400">Docker containers, CI/CD pipelines, and cloud deployment</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <a 
              href="https://superintelagents.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-500 transition-colors"
            >
              <Bot className="w-5 h-5" />
              Build Your App Builder Network
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}