import { 
  FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaPython 
} from 'react-icons/fa';
import { 
  SiJavascript, SiTypescript, SiTailwindcss, SiExpress, SiMongodb, SiMysql, 
  SiPostman, SiVite, SiFirebase, SiSocketdotio, SiFramer, SiReactrouter,
  SiMongoose, SiVercel, SiDjango, SiGooglegemini, SiOpenai, SiJsonwebtokens
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { MdSecurity } from 'react-icons/md';
import { TbApi, TbBrain, TbPrompt } from 'react-icons/tb';

export const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'Python', icon: FaPython, color: '#3776AB' },
      { name: 'HTML5', icon: FaHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6' },
      { name: 'SQL', icon: SiMysql, color: '#4479A1' },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React.js', icon: FaReact, color: '#61DAFB' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38B2AC' },
      { name: 'Vite', icon: SiVite, color: '#646CFF' },
      { name: 'React Router', icon: SiReactrouter, color: '#CA4245' },
      { name: 'Framer Motion', icon: SiFramer, color: '#0055FF' },
      { name: 'Socket.IO', icon: SiSocketdotio, color: '#010101' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: FaNodeJs, color: '#339933' },
      { name: 'Express.js', icon: SiExpress, color: '#FFFFFF' },
      { name: 'REST APIs', icon: TbApi, color: '#9CA3AF' },
      { name: 'JWT Auth', icon: SiJsonwebtokens, color: '#FB015B' },
      { name: 'Socket.IO', icon: SiSocketdotio, color: '#010101' },
      { name: 'Django', icon: SiDjango, color: '#092E20' },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'Mongoose', icon: SiMongoose, color: '#880000' },
      { name: 'SQL', icon: SiMysql, color: '#4479A1' },
      { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
    ],
  },
  {
    title: 'Tools & Platforms',
    skills: [
      { name: 'VS Code', icon: VscVscode, color: '#007ACC' },
      { name: 'Git', icon: FaGitAlt, color: '#F05032' },
      { name: 'GitHub', icon: FaGithub, color: '#FFFFFF' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'MongoDB Atlas', icon: SiMongodb, color: '#47A248' },
      { name: 'Vercel', icon: SiVercel, color: '#FFFFFF' },
    ],
  },
  {
    title: 'AI & Integration',
    skills: [
      { name: 'Gemini API', icon: SiGooglegemini, color: '#8E75B2' },
      { name: 'OpenRouter API', icon: SiOpenai, color: '#412991' },
      { name: 'Prompt Engineering', icon: TbPrompt, color: '#10B981' },
      { name: 'AI Web Apps', icon: TbBrain, color: '#F59E0B' },
    ],
  },
];
