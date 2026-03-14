export type Story = {
  id: string;
  category: string;
  title: string;
  summary: string;
  image: string;
  publishedAt: string;
  readTime: string;
};

export const leadStory: Story = {
  id: "lead-1",
  category: "सोनीपत",
  title: "मार्केट में नई ट्रैफिक योजना से शहर के मुख्य चौक पर जाम में कमी",
  summary:
    "सुबह के पीक ऑवर में पुलिस और नगर परिषद ने नई रूटिंग के साथ ट्रैफिक को तीन लेन में विभाजित किया है, जिससे मुख्य बाजार में ट्रैफिक फ्लो बेहतर हुआ है।",
  image:
    "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1200&q=80",
  publishedAt: "10 मिनट पहले",
  readTime: "4 min read",
};

export const topStories: Story[] = [
  {
    id: "story-1",
    category: "राजनीति",
    title: "जिला परिषद बैठक में पानी, सड़क और सफाई पर तीन नए प्रस्ताव पारित",
    summary: "स्थानीय निकायों को अगले 30 दिनों में प्राथमिक क्षेत्रों की रिपोर्ट देनी होगी।",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "25 मिनट पहले",
    readTime: "3 min read",
  },
  {
    id: "story-2",
    category: "तकनीकी",
    title: "हरियाणा के स्कूलों में एआई-आधारित उपस्थिति प्रणाली का पायलट शुरू",
    summary: "राज्य सरकार ने तीन जिलों में फेस-स्कैन आधारित अटेंडेंस ट्रायल चालू किया।",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "1 घंटा पहले",
    readTime: "5 min read",
  },
  {
    id: "story-3",
    category: "दुनिया",
    title: "मध्य-पूर्व तनाव पर भारत की नई एडवाइजरी, यात्रियों को सावधानी की सलाह",
    summary: "विदेश मंत्रालय ने प्रभावित एयर रूट और ट्रांजिट यात्रियों के लिए नई सलाह जारी की।",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2 घंटे पहले",
    readTime: "4 min read",
  },
];

export const categories = [
  "सोनीपत",
  "राजनीति",
  "दुनिया",
  "तकनीकी",
  "धर्म",
  "लाइफस्टाइल",
];

export const breakingItems = [
  "रेलवे रोड पर सुबह की भारी भीड़ के बाद ट्रैफिक डायवर्जन लागू",
  "नगर निगम ने बाजार क्षेत्र में रात 10 बजे तक सफाई अभियान बढ़ाया",
  "स्कूल बस रूट मॉनिटरिंग के लिए नया कंट्रोल डैशबोर्ड लाइव",
];
