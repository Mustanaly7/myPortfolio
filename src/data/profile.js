import { FaGithub, FaLinkedinIn, FaXTwitter, FaFacebookF } from 'react-icons/fa6'

export const profile = {
  firstName: 'Mustansir',
  fullName: 'Mustansir Ali Rana',
  role: 'Forward Deployed Engineer · In Training',
  tagline: 'I embed with real problems and ship AI systems that work in production. Based in Islamabad, Pakistan',
  location: 'Islamabad, Pakistan',
  email: 'allyrana76@gmail.com',
  responseTime: 'Within 24 hours',
  quote: 'Start from the problem, not the model. Ship it, measure it, make it better.',

  // Photo used in the About section.
  portrait: { src: '/profile.webp' },

  github: 'https://github.com/Mustanaly7',
  socials: [
    { name: 'GitHub', url: 'https://github.com/Mustanaly7', icon: FaGithub },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/mustansir-ali-rana-3086aa32a/', icon: FaLinkedinIn },
    { name: 'X (Twitter)', url: 'https://x.com/mustanaly7', icon: FaXTwitter },
    { name: 'Facebook', url: 'https://www.facebook.com/Mustansir.Aly/', icon: FaFacebookF },
  ],

  bio: [
    "Hey there, I'm Mustansir — a Computer Science student currently in Forward Deployed Engineer (FDE) training, learning to work the way FDEs do: sit close to the problem, scope it with the people who have it, and own the solution from first prototype to production.",
    'Recently that has meant training neural networks for cardiovascular disease prediction with explainable AI (SHAP), fine-tuning DistilBERT for NLP, and building CNNs with transfer learning and Grad-CAM for medical imaging — backed by a full-stack foundation that takes models beyond notebooks and into deployed products people can actually use.',
  ],
  certifications: ['Forward Deployed Engineer Training (in progress)', 'Meta Front-End Developer Specialization', 'Python Crash Course'],

  stats: [
    { value: '8+', label: 'Projects Shipped' },
    { value: '3', label: 'AI Systems in Production' },
    { value: '3+', label: 'Years Coding' },
  ],

  heroChips: [
    ['Problem Scoping', 'Prototyping'],
    ['ML / NLP / Vision'],
    ['Full-Stack', 'Deployment'],
  ],
  aboutTags: ['PyTorch', 'Scikit-learn', 'Hugging Face', 'SHAP', 'Grad-CAM'],
  marquee: ['Forward Deployed Engineering', 'Problem Discovery', 'Rapid Prototyping', 'ML in Production', 'NLP & Computer Vision', 'Full-Stack Delivery'],
}

export const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Approach' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

// Steps shown in the hero console's pipeline.
export const fdePipeline = ['Discover', 'Build', 'Deploy', 'Iterate']
