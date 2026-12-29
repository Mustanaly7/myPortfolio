// Add a GitHub link to any project with `repo: 'https://github.com/...'`
// and a "Code" button appears automatically.

// Main projects: large cards, plus the list in the hero. Both stay hidden while this is empty.
// Each needs: title, problem, description, image, tags, metric: { value, label }, demo, repo
export const featuredProjects = []

export const otherProjects = [
  {
    title: 'Pneumonia Detection',
    problem:
      'Reading chest X-rays takes specialist time, and a screening model is only useful if it rarely misses a real pneumonia case.',
    description:
      'A Streamlit web app that classifies chest X-rays as normal or pneumonia using a MobileNetV2 fine-tuned in PyTorch, with a patient-level validation split and weighted loss for class imbalance. On 624 held-out X-rays it caught 389 of 390 pneumonia cases (99.7% recall), at the cost of false alarms on about 1 in 3 healthy patients.',
    image: '/projects/pneumonia.png',
    tags: ['PyTorch', 'MobileNetV2', 'Streamlit'],
    metric: { value: '88.0%', label: 'Test accuracy' },
    link: { href: 'https://pneumonia-detection-mustan.streamlit.app/', label: 'Live Demo' },
    repo: 'https://github.com/Mustanaly7/pneumonia-detection',
  },
  {
    title: 'Toxic Comment Classification',
    problem:
      'Online communities need to flag toxic comments at scale, but only about 1 in 10 is toxic, so a model can look accurate while catching nothing.',
    description:
      'A Streamlit app that scores how likely a comment is to be toxic, using DistilBERT fine-tuned on Wikipedia comments from the Jigsaw dataset, with weighted loss and leakage-safe data splits. On 22,549 held-out comments it caught 83.0% of toxic ones with 87.2% precision, beating a TF-IDF + logistic regression baseline (F1 0.851 vs. 0.786).',
    image: '/projects/toxic-comment.png',
    tags: ['DistilBERT', 'Hugging Face', 'Streamlit'],
    metric: { value: '85.1%', label: 'F1-score (toxic)' },
    link: { href: 'https://toxic-comment-classification-mustan.streamlit.app/', label: 'Live Demo' },
    repo: 'https://github.com/Mustanaly7/toxic-comment-classification',
  },
  {
    title: 'Heart Disease Prediction',
    problem:
      'Heart disease risk depends on many clinical measurements at once, and a prediction is only useful if people can see what drives it and how far to trust it.',
    description:
      'A Streamlit app that estimates heart disease risk from 13 clinical measurements, using a PyTorch neural network trained on the UCI Cleveland dataset, with SHAP to show which features it relies on. On 60 held-out patients it reached 0.847 ROC-AUC and caught 21 of 28 with heart disease, performing about the same as logistic regression, random forest and SVM baselines.',
    image: '/projects/heart-disease.png',
    tags: ['PyTorch', 'SHAP', 'Streamlit'],
    metric: { value: '80.0%', label: 'Test accuracy' },
    link: { href: 'https://heart-disease-prediction-with-ml7.streamlit.app/', label: 'Live Demo' },
    repo: 'https://github.com/Mustanaly7/heart-disease-prediction',
  },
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
