// Realistic mock data modelled after a Next.js 14 monorepo
// with intentional cycles, outdated, and vulnerable packages

export const packages = {
  'my-app': {
    id: 'my-app',
    name: 'my-app',
    version: '1.0.0',
    type: 'root',
    status: 'healthy',
    description: 'Root application — a full-stack Next.js 14 project with TypeScript and Tailwind CSS.',
    size: '—',
    license: 'MIT',
  },
  'next': {
    id: 'next',
    name: 'next',
    version: '14.2.3',
    type: 'prod',
    status: 'healthy',
    description: 'The React Framework for the Web — server-side rendering, routing, and API routes.',
    size: '82.3 MB',
    license: 'MIT',
  },
  'react': {
    id: 'react',
    name: 'react',
    version: '18.2.0',
    type: 'prod',
    status: 'healthy',
    description: 'A declarative, efficient, and flexible JavaScript library for building user interfaces.',
    size: '6.9 kB',
    license: 'MIT',
  },
  'react-dom': {
    id: 'react-dom',
    name: 'react-dom',
    version: '18.2.0',
    type: 'prod',
    status: 'healthy',
    description: 'Serves as the entry point to the DOM and server renderers for React.',
    size: '130 kB',
    license: 'MIT',
  },
  'axios': {
    id: 'axios',
    name: 'axios',
    version: '1.3.4',
    type: 'prod',
    status: 'outdated',
    description: 'Promise-based HTTP client for the browser and Node.js. Latest: 1.7.2.',
    size: '45.2 kB',
    license: 'MIT',
  },
  'zustand': {
    id: 'zustand',
    name: 'zustand',
    version: '4.5.2',
    type: 'prod',
    status: 'healthy',
    description: 'A small, fast state-management solution using simplified Flux principles.',
    size: '12.1 kB',
    license: 'MIT',
  },
  'tailwindcss': {
    id: 'tailwindcss',
    name: 'tailwindcss',
    version: '3.4.1',
    type: 'dev',
    status: 'healthy',
    description: 'A utility-first CSS framework for rapid UI development.',
    size: '5.8 MB',
    license: 'MIT',
  },
  'typescript': {
    id: 'typescript',
    name: 'typescript',
    version: '5.2.2',
    type: 'dev',
    status: 'outdated',
    description: 'TypeScript is a language for application-scale JavaScript. Latest: 5.5.0.',
    size: '63.6 MB',
    license: 'Apache-2.0',
  },
  'postcss': {
    id: 'postcss',
    name: 'postcss',
    version: '8.4.38',
    type: 'dev',
    status: 'healthy',
    description: 'A tool for transforming CSS with JavaScript plugins.',
    size: '108 kB',
    license: 'MIT',
  },
  'webpack': {
    id: 'webpack',
    name: 'webpack',
    version: '5.91.0',
    type: 'prod',
    status: 'outdated',
    description: 'A static module bundler for modern JavaScript applications. Latest: 5.94.0.',
    size: '16.4 MB',
    license: 'MIT',
  },
  'scheduler': {
    id: 'scheduler',
    name: 'scheduler',
    version: '0.23.0',
    type: 'prod',
    status: 'healthy',
    description: 'Cooperative scheduling for the browser.',
    size: '29 kB',
    license: 'MIT',
  },
  'follow-redirects': {
    id: 'follow-redirects',
    name: 'follow-redirects',
    version: '1.15.4',
    type: 'prod',
    status: 'vulnerable',
    description: 'HTTP/HTTPS module following redirects. ⚠ CVE-2024-28849: Proxy-Auth credential leak via cross-protocol redirect.',
    size: '29.5 kB',
    license: 'MIT',
  },
  'autoprefixer': {
    id: 'autoprefixer',
    name: 'autoprefixer',
    version: '10.4.19',
    type: 'dev',
    status: 'healthy',
    description: 'Parse CSS and add vendor prefixes to CSS rules using values from Can I Use.',
    size: '57 kB',
    license: 'MIT',
  },
  'tapable': {
    id: 'tapable',
    name: 'tapable',
    version: '2.2.1',
    type: 'prod',
    status: 'healthy',
    description: 'Library for hooking into the execution flow of webpack plugins.',
    size: '56 kB',
    license: 'MIT',
  },
  'enhanced-resolve': {
    id: 'enhanced-resolve',
    name: 'enhanced-resolve',
    version: '5.16.1',
    type: 'prod',
    status: 'healthy',
    description: 'Offers an async require.resolve function with high configurability.',
    size: '104 kB',
    license: 'MIT',
  },
  'js-tokens': {
    id: 'js-tokens',
    name: 'js-tokens',
    version: '4.0.0',
    type: 'prod',
    status: 'outdated',
    description: 'A handwritten parser/tokenizer for JavaScript. Latest: 9.0.0.',
    size: '8.8 kB',
    license: 'MIT',
  },
  'loose-envify': {
    id: 'loose-envify',
    name: 'loose-envify',
    version: '1.4.0',
    type: 'prod',
    status: 'healthy',
    description: 'Fast in-place environment variable replacement using js-tokens.',
    size: '4 kB',
    license: 'MIT',
  },
  'nanoid': {
    id: 'nanoid',
    name: 'nanoid',
    version: '3.3.7',
    type: 'dev',
    status: 'healthy',
    description: 'A tiny, secure, URL-friendly, unique string ID generator for JavaScript.',
    size: '8.2 kB',
    license: 'MIT',
  },
  // Circular dependency pair (intentional for demo)
  'plugin-a': {
    id: 'plugin-a',
    name: '@corp/plugin-a',
    version: '2.1.0',
    type: 'dev',
    status: 'healthy',
    description: 'Internal corporate build plugin for code transformation and dead code elimination.',
    size: '14.2 kB',
    license: 'UNLICENSED',
  },
  'plugin-b': {
    id: 'plugin-b',
    name: '@corp/plugin-b',
    version: '1.4.2',
    type: 'dev',
    status: 'healthy',
    description: 'Internal corporate build plugin for asset optimization and chunking strategy.',
    size: '9.8 kB',
    license: 'UNLICENSED',
  },
};

// Directed edges: from -> to means "from depends on to"
export const dependencies = [
  // Root app
  { from: 'my-app', to: 'next',        depType: 'prod' },
  { from: 'my-app', to: 'react',       depType: 'prod' },
  { from: 'my-app', to: 'react-dom',   depType: 'prod' },
  { from: 'my-app', to: 'axios',       depType: 'prod' },
  { from: 'my-app', to: 'zustand',     depType: 'prod' },
  { from: 'my-app', to: 'tailwindcss', depType: 'dev'  },
  { from: 'my-app', to: 'typescript',  depType: 'dev'  },
  { from: 'my-app', to: 'plugin-a',    depType: 'dev'  },

  // next
  { from: 'next', to: 'react',      depType: 'prod' },
  { from: 'next', to: 'react-dom',  depType: 'prod' },
  { from: 'next', to: 'postcss',    depType: 'prod' },
  { from: 'next', to: 'webpack',    depType: 'prod' },

  // react
  { from: 'react', to: 'loose-envify', depType: 'prod' },

  // react-dom
  { from: 'react-dom', to: 'react',     depType: 'prod' },
  { from: 'react-dom', to: 'scheduler', depType: 'prod' },

  // axios
  { from: 'axios', to: 'follow-redirects', depType: 'prod' },

  // zustand
  { from: 'zustand', to: 'react', depType: 'peer' },

  // tailwindcss
  { from: 'tailwindcss', to: 'postcss',      depType: 'prod' },
  { from: 'tailwindcss', to: 'autoprefixer', depType: 'prod' },

  // postcss
  { from: 'postcss', to: 'nanoid', depType: 'prod' },

  // webpack
  { from: 'webpack', to: 'tapable',          depType: 'prod' },
  { from: 'webpack', to: 'enhanced-resolve', depType: 'prod' },

  // enhanced-resolve
  { from: 'enhanced-resolve', to: 'tapable', depType: 'prod' },

  // loose-envify
  { from: 'loose-envify', to: 'js-tokens', depType: 'prod' },

  // autoprefixer peer dep
  { from: 'autoprefixer', to: 'postcss', depType: 'peer' },

  // plugin-a
  { from: 'plugin-a', to: 'plugin-b', depType: 'dev' },
  { from: 'plugin-a', to: 'webpack',  depType: 'dev' },

  // plugin-b -> plugin-a  ← CIRCULAR DEPENDENCY (cycle)
  { from: 'plugin-b', to: 'plugin-a', depType: 'dev' },
];
