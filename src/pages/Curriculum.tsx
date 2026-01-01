import { CheckCircle, Clock, BookOpen, Code2, Terminal, Layers } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const modules = [
  {
    level: "Week 1: Beginner",
    icon: BookOpen,
    color: "bg-success/10 text-success border-success/20",
    duration: "1 week",
    description: "Build a solid foundation with Angular fundamentals",
    topics: [
      {
        title: "Introduction to Angular & TypeScript",
        lessons: [
          "What is Angular & Why Use It",
          "Setting Up Development Environment",
          "Understanding TypeScript Basics",
          "Creating Your First Angular Component",
        ],
      },
      {
        title: "Components & Templates",
        lessons: [
          "Component Architecture & Structure",
          "Understanding Templates & Data Binding",
          "Component Communication",
          "Building Reusable Components",
        ],
      },
      {
        title: "Data Binding & Directives",
        lessons: [
          "Interpolation, Property & Event Binding",
          "Two-way Data Binding with ngModel",
          "Structural Directives (@if, @for, @switch)",
          "Attribute Directives",
        ],
      },
      {
        title: "Dependency Injection & Services",
        lessons: [
          "Understanding Dependency Injection",
          "Creating & Using Services",
          "Service Lifecycle & Providers",
          "Building a Todo App Project",
        ],
      },
    ],
  },
  {
    level: "Week 2: Intermediate",
    icon: Code2,
    color: "bg-accent/10 text-accent border-accent/20",
    duration: "1 week",
    description: "Master Angular Router, Forms, and HTTP Client",
    topics: [
      {
        title: "Angular Router & Navigation",
        lessons: [
          "Setting Up Angular Router",
          "Route Configuration",
          "Route Parameters & Query Strings",
          "Guards & Protected Routes",
        ],
      },
      {
        title: "Reactive Forms & Template-driven Forms",
        lessons: [
          "Building Forms in Angular",
          "Form Validation & Error Handling",
          "Reactive Forms vs Template-driven",
          "Building a Contact Form Project",
        ],
      },
      {
        title: "HTTP Client & Observables Basics",
        lessons: [
          "Using HttpClient Service",
          "Understanding Observables & RxJS",
          "Making API Calls & Error Handling",
          "Async Pipe & Data Fetching Patterns",
        ],
      },
      {
        title: "Pipes & Custom Pipes",
        lessons: [
          "Built-in Pipes (Date, Currency, etc.)",
          "Creating Custom Pipes",
          "Async Pipe for Observables",
          "Pipe Transform & Pure Pipes",
        ],
      },
    ],
  },
  {
    level: "Week 3: Advanced",
    icon: Terminal,
    color: "bg-primary/10 text-primary border-primary/20",
    duration: "1 week",
    description: "Learn production-ready Angular patterns, testing, and optimization",
    topics: [
      {
        title: "RxJS Deep Dive",
        lessons: [
          "Operators (map, filter, switchMap, etc.)",
          "Subjects & BehaviorSubject",
          "Error Handling & Retry Logic",
          "Advanced Observable Patterns",
        ],
      },
      {
        title: "State Management",
        lessons: [
          "NgRx Fundamentals & Store",
          "Signals API for Reactive State",
          "Choosing the Right State Solution",
          "Building a Shopping Cart App",
        ],
      },
      {
        title: "Testing with Jasmine & Karma",
        lessons: [
          "Setting Up Testing Environment",
          "Writing Component Tests",
          "Testing Services & HTTP Calls",
          "Integration & E2E Testing",
        ],
      },
      {
        title: "Performance Optimization",
        lessons: [
          "OnPush Change Detection Strategy",
          "Lazy Loading & Code Splitting",
          "TrackBy Functions for Lists",
          "Angular DevTools Profiling",
        ],
      },
    ],
  },
  {
    level: "Week 4: Enterprise Projects",
    icon: Layers,
    color: "bg-angular-red/10 text-angular-red border-angular-red/20",
    duration: "1 week",
    description: "Build 3 enterprise-level applications and master Angular V21 features",
    topics: [
      {
        title: "Angular V21: Latest Features & Migration",
        lessons: [
          "What's New in Angular V21 & Migration Guide",
          "Signals API: Complete Guide",
          "Standalone Components & New Architecture",
          "Control Flow Syntax (@if, @for, @switch)",
          "Server-Side Rendering with Angular Universal",
          "Improved Performance & Bundle Size",
        ],
      },
      {
        title: "Enterprise Project 1: E-commerce Platform",
        lessons: [
          "Project Architecture & Setup",
          "Product Catalog & Search",
          "Shopping Cart & Checkout",
          "Payment Integration & Order Management",
        ],
      },
      {
        title: "Enterprise Project 2: SaaS Dashboard",
        lessons: [
          "Dashboard Layout & Navigation",
          "Analytics & Data Visualization",
          "User Management System",
          "Settings & Configuration",
        ],
      },
      {
        title: "Enterprise Project 3: Social Media App",
        lessons: [
          "User Authentication & Profiles",
          "Post Creation & Feed",
          "Comments, Likes & Interactions",
          "Real-time Updates & Notifications",
        ],
      },
    ],
  },
];

const Curriculum = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-hero text-primary-foreground py-16 md:py-24">
        <div className="container text-center">
          <div className="inline-flex items-center gap-2 bg-angular-red/20 text-angular-red px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Layers className="h-4 w-4" />
            Complete Learning Path
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Full Angular V21 Curriculum
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            A structured 4-week intensive program taking you from absolute beginner to confident Angular developer.
          </p>
        </div>
      </section>

      {/* Curriculum Modules */}
      <SectionWrapper>
        <div className="space-y-12">
          {modules.map((module, moduleIndex) => (
            <Card key={moduleIndex} className={`border-2 ${module.color.split(' ')[2]}`}>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className={`h-14 w-14 rounded-xl flex items-center justify-center ${module.color.split(' ').slice(0, 2).join(' ')}`}>
                      <module.icon className="h-7 w-7" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">{module.level}</CardTitle>
                      <p className="text-muted-foreground">{module.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-5 w-5" />
                    <span className="font-medium">{module.duration}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {module.topics.map((topic, topicIndex) => (
                    <AccordionItem key={topicIndex} value={`${moduleIndex}-${topicIndex}`}>
                      <AccordionTrigger className="text-left hover:no-underline">
                        <span className="font-semibold">{topic.title}</span>
                      </AccordionTrigger>
                      <AccordionContent>
                        <ul className="space-y-2 pl-4">
                          {topic.lessons.map((lesson, lessonIndex) => (
                            <li key={lessonIndex} className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-success flex-shrink-0 mt-1" />
                              <span className="text-muted-foreground">{lesson}</span>
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionWrapper>
    </Layout>
  );
};

export default Curriculum;
