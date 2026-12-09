type Project = { name: string; tag: string; text: string; demo?: string; repo?: string }

export const profile = {
  name: 'Hossam Mahmoud Sobhy',
  role: 'Frontend Developer',
  email: 'hossammahmoud5511@gmail.com',
  phone: '+20 109 775 9151',
  github: 'https://github.com/hossammahoud5511',
  linkedin: 'https://www.linkedin.com/in/hossam-mahmoud-9481641a1/',
  location: 'El Bagour, Menoufia, Egypt',
  summary:
    'Frontend developer with 5+ years of JavaScript and 3+ years building Vue and Nuxt applications for banking, e-commerce and medical companies.',
  experience: [
    { company: 'FFS', years: '2 years', field: 'E-commerce & e-banking' },
    { company: 'CAT', years: '3 years', field: 'Medical & e-commerce' }
  ],
  stack: [
    'Vue 2 / 3', 'Nuxt 4', 'Nuxt UI 4', 'Vuex', 'Vuetify', 'TypeScript', 'JavaScript (ES6+)',
    'Axios & REST APIs', 'HTML5', 'CSS3 / Sass', 'Bootstrap', 'Semantic UI', 'jQuery'
  ],
  projects: [
    { name: 'Catalog Dashboard', tag: 'Nuxt · TypeScript · Pinia', text: 'Product catalog dashboard with search, filters, sortable table, pagination and a chart, built on a public API.', demo: 'https://hossammahoud5511.github.io/catalog-dashboard/', repo: 'https://github.com/hossammahoud5511/catalog-dashboard' },
    { name: 'CXLink', tag: 'Vue.js', text: 'Modern banking web platform focused on user experience, dashboard performance and secure client interactions.' },
    { name: 'Trusted Pay', tag: 'Nuxt 4', text: 'Secure payment gateway integrated into banking apps, handling reliable transactions between users and financial institutions.' },
    { name: 'VYA', tag: 'Vue · Vuetify', text: 'E-commerce platform with buyer and seller flows and an admin dashboard.' },
    { name: 'Catalyst', tag: 'Internal tool', text: 'Application and web view used inside the company to streamline daily work.' },
    { name: 'E-Detailing', tag: 'Animation', text: 'Interactive detailers with smooth animation for global pharma and consumer-tech clients.' },
    { name: 'Elso7ab Cafe', tag: 'HTML · CSS · JS', text: 'Promotional site for a cafe with location, drinks menu and contact details.' }
  ] as Project[],
  education: 'Faculty of Electronic Engineering, Menoufia University — graduated 2018',
  languages: ['Arabic (native)', 'English (very good)']
}
