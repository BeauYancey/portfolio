import { Project } from "../types/Project";

export const projects: Project[] = [
  {
    name: 'Spiritual Gifts Quiz',
    link: 'https://beauyancey.github.io/spiritual-gifts/',
    tech: ['Vite', 'React', 'TypeScript'],
    desc: 'Web quiz to help users identify, cultivate, and share their spiritual gifts.',
    img: ''
  },
  {
    name: 'Unofficial Alexa Skill for YNAB',
    link: 'https://github.com/BeauYancey/AlexaYNAB',
    tech: ['JavaScript', 'AWS SDK', 'YNAB API', 'Beta Testing'],
    desc: 'Alexa skill that integrates with the YNAB API to retrieve a user\'s budget information.',
    img: ''
  },
  {
    name: 'Chess Server',
    link: 'https://github.com/BeauYancey/chess',
    tech: ['Java', 'Maven', 'Spark Server', 'JUnit Jupiter'],
    desc: 'Online multiplayer chess server and a command line client built for a class. This service is not currently running.',
    img: '',
  },
  {
    name: 'Coming Soon',
    link: '',
    tech: ['NextJS', 'ASP .NET', 'React Native', 'Swift', 'Microservices'],
    desc: "I'm always working on more projects. Come back soon to see my new stuff. Reach out to me if you have a project you need built",
    img: '',
  },
]