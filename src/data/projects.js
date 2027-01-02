// Keep each description short enough to fit 3 lines on a card (about 105 characters).

// Main projects: large cards, plus the list in the hero. Both stay hidden while this is empty.
// Each needs: title, problem, description, image, tags, metric: { value, label }, demo
export const featuredProjects = []

export const otherProjects = [
  {
    title: 'OZREN Store',
    description:
      'A shoe store with cart, checkout and admin dashboard. My first full-stack project in my FDE training.',
    image: '/projects/ozren-store.png',
    imageClass: 'object-left',
    tags: ['FastAPI', 'PostgreSQL', 'Redux'],
    link: { href: 'https://ozrenstore.vercel.app/', label: 'Live Demo' },
  },
  {
    title: 'Pneumonia Detection',
    problem:
      'Reading chest X-rays takes specialist time, and a screening model is only useful if it rarely misses a real pneumonia case.',
    description:
      'Classifies chest X-rays with a fine-tuned MobileNetV2, catching 389 of 390 pneumonia cases in testing.',
    image: '/projects/pneumonia.png',
    tags: ['PyTorch', 'MobileNetV2', 'Streamlit'],
    metric: { value: '88.0%', label: 'Test accuracy' },
    link: { href: 'https://pneumonia-detection-mustan.streamlit.app/', label: 'Live Demo' },
  },
  {
    title: 'Toxic Comment Classification',
    problem:
      'Online communities need to flag toxic comments at scale, but only about 1 in 10 is toxic, so a model can look accurate while catching nothing.',
    description:
      'Flags toxic comments with a fine-tuned DistilBERT, catching 83% of them at 87% precision in testing.',
    image: '/projects/toxic-comment.png',
    tags: ['DistilBERT', 'Hugging Face', 'Streamlit'],
    metric: { value: '85.1%', label: 'F1-score (toxic)' },
    link: { href: 'https://toxic-comment-classification-mustan.streamlit.app/', label: 'Live Demo' },
  },
  {
    title: 'Heart Disease Prediction',
    problem:
      'Heart disease risk depends on many clinical measurements at once, and a prediction is only useful if people can see what drives it and how far to trust it.',
    description:
      'Estimates heart disease risk from 13 clinical measurements, with SHAP showing what drives the model.',
    image: '/projects/heart-disease.png',
    tags: ['PyTorch', 'SHAP', 'Streamlit'],
    metric: { value: '80.0%', label: 'Test accuracy' },
    link: { href: 'https://heart-disease-prediction-with-ml7.streamlit.app/', label: 'Live Demo' },
  },
  {
    title: 'Deforestation Tracker',
    description:
      'A real-time dashboard showing global deforestation activity as red-alert clusters, pulling live satellite data from the Global Forest Watch API.',
    image: '/projects/deforestation.jpg',
    tags: ['React', 'Satellite API'],
    link: { href: 'https://planet-pulse-eight.vercel.app/', label: 'Live Demo' },
  },
  {
    title: 'Daily Carbon Footprint',
    description:
      'An interactive React app that quantifies how everyday habits — transport, food and energy — contribute to CO₂ emissions.',
    image: '/projects/carbon-footprint.jpg',
    tags: ['React', 'Interactive'],
    link: { href: 'https://daily-carbon.vercel.app/', label: 'Live Demo' },
  },
  {
    title: 'Go Ahead',
    description:
      'An Android task manager that sends smart reminders one hour before and after a task is due. Built with React + Capacitor.',
    image: '/projects/go-ahead.png',
    tags: ['Android', 'Capacitor'],
    link: { href: '/files/GoAhead.apk', label: 'Download APK', download: 'GoAhead.apk' },
  },
  {
    title: 'Vehicle Rental System',
    description:
      'An automobile rental platform where users browse vehicles and submit rental requests.',
    image: '/projects/vehicle-rental.png',
    tags: ['Full Stack'],
    link: { href: 'https://vehicle-rental-system-flame-two.vercel.app/', label: 'Live Demo' },
  },
  {
    title: 'Amazon Clone',
    description:
      'A recreation of the Amazon homepage in HTML, CSS and JavaScript — my first-semester project.',
    image: '/projects/amazon-clone.png',
    tags: ['HTML', 'CSS', 'JS'],
    link: { href: 'https://first-clone-pied-sigma.vercel.app/', label: 'Live Demo' },
  },
]
