import type { RoadmapWeek } from '../types/roadmap';
import heroSystemsArt from '../assets/images/hero_systems_architecture_1797312199310.jpg';
import month1Art from '../assets/images/month1_foundations_1797312196758.jpg';
import month2Art from '../assets/images/month2_scaling_1797312200145.jpg';
import month3Art from '../assets/images/month3_resilience_1797312200730.jpg';

export const HERO_ARTWORK = {
  src: heroSystemsArt,
  alt: 'Architectural isometric illustration of a distributed cloud system with interconnected server monoliths and storage clusters',
};

export interface MonthOverviewMeta {
  month: 1 | 2 | 3;
  shortTitle: string;
  title: string;
  targetPercent: number;
  weeksLabel: string;
  focus: string;
  imageSrc: string;
  imageAlt: string;
}

export const MONTH_META: MonthOverviewMeta[] = [
  {
    month: 1,
    shortTitle: 'Foundations & Storage',
    title: 'Month 1: Foundations & Distributed Storage',
    targetPercent: 25,
    weeksLabel: 'Weeks 1–4',
    focus: 'Core CS primitives, HTTP & networking essentials, database fundamentals, and storage internals.',
    imageSrc: month1Art,
    imageAlt: 'Isometric architectural illustration of core compute blocks and layered storage platters',
  },
  {
    month: 2,
    shortTitle: 'Scaling & Messaging',
    title: 'Month 2: Scaling, Caching & Messaging',
    targetPercent: 58,
    weeksLabel: 'Weeks 5–8',
    focus: 'Horizontal scale, elastic load balancing, multi-tier caching, deep database tuning, and event pipelines.',
    imageSrc: month2Art,
    imageAlt: 'Isometric architectural illustration of a load balancer distributing traffic across cache tiers and message queues',
  },
  {
    month: 3,
    shortTitle: 'Resilience & Interviews',
    title: 'Month 3: Resilience, Patterns & Interviews',
    targetPercent: 100,
    weeksLabel: 'Weeks 9–12',
    focus: 'Structured design methodology, fault-tolerant operational patterns, case studies, and mock interviews.',
    imageSrc: month3Art,
    imageAlt: 'Isometric architectural illustration of symmetrical fault-tolerant distributed clusters connected by bridges',
  },
];

export function getMonthMeta(month: 1 | 2 | 3): MonthOverviewMeta {
  return MONTH_META.find((m) => m.month === month) ?? MONTH_META[0];
}

export const ROADMAP_WEEKS: RoadmapWeek[] = [
  {
    weekNumber: 1,
    month: 1,
    title: 'Computer Science Basics',
    milestonePercent: 0,
    summary: 'Build the operating systems, networking, and algorithmic bedrock required to reason about hardware and latency.',
    topics: [
      { id: 'w1-t1', label: 'OS Concepts (Processes, Threads, Memory Management)' },
      { id: 'w1-t2', label: 'Networking Basics (TCP/IP, HTTP, DNS)' },
      { id: 'w1-t3', label: 'Data Structures (Arrays, Linked Lists, Trees)' },
      { id: 'w1-t4', label: 'Algorithms (Big O Notation, Sorting, Searching)' },
    ],
  },
  {
    weekNumber: 2,
    month: 1,
    title: 'Networking Essentials',
    milestonePercent: 8,
    summary: 'Understand how traffic routes across global infrastructure, edge caches, and load balancers.',
    topics: [
      { id: 'w2-t1', label: 'Load Balancing (Types, Algorithms)' },
      { id: 'w2-t2', label: 'HTTP Methods and Status Codes' },
      { id: 'w2-t3', label: 'Caching Mechanisms (Cache Invalidation, Cache-Aside)' },
      { id: 'w2-t4', label: 'CDN (Content Delivery Networks)' },
    ],
  },
  {
    weekNumber: 3,
    month: 1,
    title: 'Databases & Distributed Systems',
    milestonePercent: 17,
    summary: 'Evaluate relational and non-relational data stores, consistency boundaries, partitioning, and replication.',
    topics: [
      { id: 'w3-t1', label: 'Relational Databases vs NoSQL Databases' },
      { id: 'w3-t2', label: 'CAP Theorem & Trade-offs' },
      { id: 'w3-t3', label: 'Sharding & Partitioning Strategies' },
      { id: 'w3-t4', label: 'Data Replication Techniques' },
    ],
  },
  {
    weekNumber: 4,
    month: 1,
    title: 'OS Concepts & Storage',
    milestonePercent: 25,
    summary: 'Explore local and distributed file systems, containerization, and disk I/O consistency guarantees.',
    topics: [
      { id: 'w4-t1', label: 'File Systems (NTFS, EXT, HDFS)' },
      { id: 'w4-t2', label: 'Virtualization & Containers' },
      { id: 'w4-t3', label: 'Disk I/O and Data Consistency' },
      { id: 'w4-t4', label: 'Distributed File Systems' },
    ],
  },
  {
    weekNumber: 5,
    month: 2,
    title: 'Load Balancing & Scaling',
    milestonePercent: 33,
    summary: 'Design resilient traffic ingress layers capable of absorbing spikes through auto-scaling and throttling.',
    topics: [
      { id: 'w5-t1', label: 'Horizontal vs Vertical Scaling' },
      { id: 'w5-t2', label: 'Elastic Load Balancing (Auto-scaling)' },
      { id: 'w5-t3', label: 'Health Checks & Failover Mechanisms' },
      { id: 'w5-t4', label: 'Rate Limiting & Throttling' },
    ],
  },
  {
    weekNumber: 6,
    month: 2,
    title: 'Caching Systems',
    milestonePercent: 42,
    summary: 'Reduce latency and database pressure with in-memory stores, eviction policies, and CDN layering.',
    topics: [
      { id: 'w6-t1', label: 'Cache Types (Memory, Distributed)' },
      { id: 'w6-t2', label: 'Cache Eviction Strategies' },
      { id: 'w6-t3', label: 'Redis & Memcached' },
      { id: 'w6-t4', label: 'CDN Integration' },
    ],
  },
  {
    weekNumber: 7,
    month: 2,
    title: 'Databases Deep Dive',
    milestonePercent: 50,
    summary: 'Master transactional models, query plans, indexing structures, and consistency guarantees at scale.',
    topics: [
      { id: 'w7-t1', label: 'ACID vs BASE Transactions' },
      { id: 'w7-t2', label: 'SQL vs NoSQL Databases' },
      { id: 'w7-t3', label: 'Indexing & Query Optimization' },
      { id: 'w7-t4', label: 'CAP Theorem & Database Consistency Models (Eventual vs Strong)' },
    ],
  },
  {
    weekNumber: 8,
    month: 2,
    title: 'Queues & Messaging',
    milestonePercent: 58,
    summary: 'Decouple services using asynchronous brokers, pub/sub topologies, retries, and dead letter queues.',
    topics: [
      { id: 'w8-t1', label: 'Message Brokers (Kafka, RabbitMQ)' },
      { id: 'w8-t2', label: 'Publish-Subscribe Model' },
      { id: 'w8-t3', label: 'Dead Letter Queues & Retries' },
      { id: 'w8-t4', label: 'Event-Driven Architectures' },
    ],
  },
  {
    weekNumber: 9,
    month: 3,
    title: 'Design Thinking & Resilience',
    milestonePercent: 67,
    summary: 'Apply a repeatable 4-step architectural framework to spot bottlenecks and isolate cascading failures.',
    topics: [
      { id: 'w9-t1', label: '4-Step Design Approach' },
      { id: 'w9-t2', label: 'Bottleneck Identification' },
      { id: 'w9-t3', label: 'Data & Control Flow in Systems' },
      { id: 'w9-t4', label: 'Stateless vs Stateful Systems' },
      { id: 'w9-t5', label: 'Failure Handling & Circuit Breakers' },
    ],
  },
  {
    weekNumber: 10,
    month: 3,
    title: 'Design Patterns & Operational Strategies',
    milestonePercent: 75,
    summary: 'Implement battle-tested distributed coordination, read/write separation, and operational guardrails.',
    topics: [
      { id: 'w10-t1', label: 'Rate Limiting (Token Bucket, Leaky Bucket)' },
      { id: 'w10-t2', label: 'Circuit Breaker & Retry Logic' },
      { id: 'w10-t3', label: 'Leader Election Algorithms' },
      { id: 'w10-t4', label: 'CQRS (Command Query Responsibility Segregation)' },
      { id: 'w10-t5', label: 'Health Checks & Heartbeats' },
    ],
  },
  {
    weekNumber: 11,
    month: 3,
    title: 'Practice Questions',
    milestonePercent: 83,
    summary: 'Synthesize building blocks on classic end-to-end architecture prompts and timed whiteboard sessions.',
    topics: [
      { id: 'w11-t1', label: 'System Design Interview Questions (e.g., Design Twitter, Design Uber)' },
      { id: 'w11-t2', label: 'Whiteboard Design Exercises' },
      { id: 'w11-t3', label: 'Online Mock Interviews' },
    ],
  },
  {
    weekNumber: 12,
    month: 3,
    title: 'Mock Interviews & Review',
    milestonePercent: 100,
    summary: 'Simulate full interview loops, sharpen trade-off articulation, and close remaining knowledge gaps.',
    topics: [
      { id: 'w12-t1', label: 'Mock Interviews with Peers/Experts' },
      { id: 'w12-t2', label: 'Review System Design Frameworks' },
      { id: 'w12-t3', label: 'Identify Weak Areas & Improve' },
    ],
  },
];
