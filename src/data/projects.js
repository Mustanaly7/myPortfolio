// Add a GitHub link to any project with `repo: 'https://github.com/...'`
// and a "Code" button appears automatically.

export const featuredProjects = [
  {
    title: 'Pneumonia Detection',
    problem:
      "Reading chest X-rays takes specialist time, and an AI that can't show its reasoning won't be trusted by clinicians.",
    description:
      'A CNN for binary classification of normal vs. pneumonia-infected lungs on Kaggle Chest X-Ray images. Uses transfer learning with fine-tuned ResNet-18 and MobileNetV2, plus Grad-CAM heatmaps to verify the model focuses on symptomatic lung regions.',
    image: '/projects/pneumonia.png',
    tags: ['PyTorch', 'CNN', 'Grad-CAM'],
    metric: { value: '88.2%', label: 'Test accuracy' },
    demo: 'https://pneumonia-detection-mustan.streamlit.app/',
    repo: null,
  },
  {
    title: 'Toxic Comment Classification',
    problem:
      'Online communities need to flag toxic content at scale, but real-world data is heavily imbalanced and full of nuance.',
    description:
      'An NLP pipeline that detects toxic text on the Jigsaw Toxic Comment dataset, comparing TF-IDF baselines (Naive Bayes / Logistic Regression) against a fine-tuned DistilBERT transformer, with class weighting for imbalanced data.',
    image: '/projects/toxic-comment.png',
    tags: ['NLP', 'DistilBERT', 'Hugging Face'],
    metric: { value: '87.6%', label: 'Weighted F1-score' },
    demo: 'https://toxic-comment-classification-mustan.streamlit.app/',
    repo: null,
  },
  {
    title: 'Heart Disease Prediction',
    problem:
      'Early cardiovascular risk screening needs predictions that are accurate and explainable to the people acting on them.',
    description:
      'A supervised ML pipeline for cardiovascular disease prediction on the UCI Heart Disease dataset, comparing Logistic Regression, Random Forest, SVM and a custom PyTorch neural network, with SHAP for model interpretability.',
    image: '/projects/heart-disease.png',
    tags: ['Python', 'PyTorch', 'SHAP'],
    metric: { value: '85.4%', label: 'Accuracy' },
    demo: 'https://heart-disease-prediction-with-ml7.streamlit.app/',
    repo: null,
  },
]

export const otherProjects = [
  {
    title: 'Deforestation Tracker',
    description:
      'A real-time dashboard showing global deforestation activity as red-alert clusters, pulling live satellite data from the Global Forest Watch API.',
    image: '/projects/deforestation.jpg',
    tags: ['React', 'Satellite API'],
    link: { href: 'https://planet-pulse-eight.vercel.app/', label: 'Live Demo' },
    repo: null,
  },
  {
    title: 'Daily Carbon Footprint',
    description:
      'An interactive React app that quantifies how everyday habits — transport, food and energy — contribute to CO₂ emissions.',
    image: '/projects/carbon-footprint.jpg',
    tags: ['React', 'Interactive'],
    link: { href: 'https://daily-carbon.vercel.app/', label: 'Live Demo' },
    repo: null,
  },
  {
    title: 'Go Ahead',
    description:
      'An Android task manager that sends smart reminders one hour before and after a task is due. Built with React + Capacitor.',
    image: '/projects/go-ahead.png',
    tags: ['Android', 'Capacitor'],
    link: { href: '/files/GoAhead.apk', label: 'Download APK', download: 'GoAhead.apk' },
    repo: null,
  },
  {
    title: 'Vehicle Rental System',
    description:
      'An automobile rental platform where users browse vehicles and submit rental requests.',
    image: '/projects/vehicle-rental.png',
    tags: ['Full Stack'],
    link: { href: 'https://vehicle-rental-system-flame-two.vercel.app/', label: 'Live Demo' },
    repo: null,
  },
  {
    title: 'Amazon Clone',
    description:
      'A recreation of the Amazon homepage in HTML, CSS and JavaScript — my first-semester project.',
    image: '/projects/amazon-clone.png',
    tags: ['HTML', 'CSS', 'JS'],
    link: { href: 'https://first-clone-pied-sigma.vercel.app/', label: 'Live Demo' },
    repo: null,
  },
]
