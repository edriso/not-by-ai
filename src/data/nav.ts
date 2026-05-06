export type NavItem = {
  path: string
  title: string
  short?: string
  blurb?: string
}

export type NavGroup = {
  title: string
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    title: 'Start here',
    items: [
      {
        path: '/',
        title: 'Home',
        short: 'Home',
        blurb: 'What this is, who it is for, and how to use it.',
      },
      {
        path: '/ai-in-interviews',
        title: 'AI in Interviews',
        short: 'AI in Interviews',
        blurb: 'The new reality of code pairings and how to thrive.',
      },
    ],
  },
  {
    title: 'Languages',
    items: [
      {
        path: '/javascript',
        title: 'JavaScript Essentials',
        short: 'JavaScript',
        blurb: 'The parts of the language that interviewers actually probe.',
      },
      {
        path: '/typescript',
        title: 'TypeScript Essentials',
        short: 'TypeScript',
        blurb: 'Types, generics, narrowing, and the patterns you will reuse forever.',
      },
    ],
  },
  {
    title: 'Stack',
    items: [
      {
        path: '/react',
        title: 'React Mastery',
        short: 'React',
        blurb: 'Hooks, patterns, performance, and modern React.',
      },
      {
        path: '/node',
        title: 'Node and Express',
        short: 'Node and Express',
        blurb: 'How Node really works, middleware, REST, and error handling.',
      },
      {
        path: '/mongodb',
        title: 'MongoDB',
        short: 'MongoDB',
        blurb: 'Schema design, indexes, aggregation, and common pitfalls.',
      },
      {
        path: '/database-tuning',
        title: 'Database Tuning',
        short: 'DB Tuning',
        blurb: 'Indexes, query plans, the N+1 problem, and caching.',
      },
    ],
  },
  {
    title: 'Engineering craft',
    items: [
      {
        path: '/design-patterns',
        title: 'Design Patterns',
        short: 'Design Patterns',
        blurb: 'Classic patterns and the ones you actually meet on the frontend.',
      },
      {
        path: '/refactoring',
        title: 'Refactoring',
        short: 'Refactoring',
        blurb: 'Smells, safe steps, and how to clean code without breaking it.',
      },
      {
        path: '/software-design',
        title: 'Software Design',
        short: 'Software Design',
        blurb: 'SOLID, clean architecture, and thinking in layers.',
      },
      {
        path: '/best-practices',
        title: 'Best Practices',
        short: 'Best Practices',
        blurb: 'Naming, testing, git, accessibility, and performance.',
      },
    ],
  },
  {
    title: 'Get hired',
    items: [
      {
        path: '/interview-prep',
        title: 'Interview Prep',
        short: 'Interview Prep',
        blurb: 'Mock questions, behavioral answers, and salary tips.',
      },
    ],
  },
]

export const flatNav: NavItem[] = navGroups.flatMap((g) => g.items)
