import { FaGithub, FaLinkedinIn, FaXTwitter, FaFacebookF } from 'react-icons/fa6'

export const profile = {
  firstName: 'Mustansir',
  fullName: 'Mustansir Ali Rana',
  role: 'ML & AI Engineer',
  tagline: 'CS Student & ML Engineer based in Islamabad, Pakistan',
  location: 'Islamabad, Pakistan',
  email: 'allyrana76@gmail.com',
  responseTime: 'Within 24 hours',
  quote: 'Turning raw data into systems that predict, understand and reason.',

  // Portrait. To get the cut-out look from the design, remove the photo's
  // background (e.g. remove.bg), save it as public/profile.png and set
  // src: '/profile.png', cutout: true.
  portrait: { src: '/profile.webp', cutout: false },

  github: 'https://github.com/Mustanaly7',
  socials: [
    { name: 'GitHub', url: 'https://github.com/Mustanaly7', icon: FaGithub },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/mustansir-ali-rana-3086aa32a/', icon: FaLinkedinIn },
    { name: 'X (Twitter)', url: 'https://x.com/mustanaly7', icon: FaXTwitter },
    { name: 'Facebook', url: 'https://www.facebook.com/Mustansir.Aly/', icon: FaFacebookF },
  ],

  bio: [
    "Hey there, I'm Mustansir — a Computer Science student specializing in Machine Learning and Artificial Intelligence, driven by turning raw data into systems that can predict, understand and reason.",
    'Recently that has meant training neural networks for cardiovascular disease prediction with explainable AI (SHAP), fine-tuning DistilBERT for NLP, and building CNNs with transfer learning and Grad-CAM for medical imaging — backed by a full-stack foundation that takes models beyond notebooks and into real products.',
  ],
  certifications: ['Meta Front-End Developer Specialization', 'Python Crash Course'],

  stats: [
    { value: '8+', label: 'Projects Shipped' },
    { value: '3', label: 'ML Models Deployed' },
    { value: '3+', label: 'Years Coding' },
  ],

  heroChips: [
    ['PyTorch', 'CNNs'],
    ['NLP / Transformers'],
    ['Computer Vision', 'React'],
  ],
  aboutTags: ['PyTorch', 'Scikit-learn', 'Hugging Face', 'SHAP', 'Grad-CAM'],
  marquee: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'Web Development', 'Android'],
}

export const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]
