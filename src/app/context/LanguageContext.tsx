import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type LanguageCode = 'en' | 'hi' | 'es' | 'fr';

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (value: LanguageCode) => void;
  t: (key: string) => string;
}

const translations: Record<LanguageCode, Record<string, string>> = {
  en: {
    dashboard: 'Dashboard',
    dashboardOverview: 'Dashboard Overview',
    dashboardInsights: 'Real-time campaign analytics and insights',
    boothManagement: 'Booth Management',
    boothManagementOverview: 'Monitor and manage all polling booth operations',
    voterIntelligence: 'Voter Intelligence',
    workerManagement: 'Worker Management',
    sentimentAnalysis: 'Sentiment Analysis',
    developmentTracker: 'Development Tracker',
    messagingEngine: 'Messaging Engine',
    reports: 'Reports',
    settings: 'Settings',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    language: 'Language',
    saveChanges: 'Save Changes',
    appearance: 'Appearance Settings',
    filters: 'Filters',
    mapView: 'Map View',
    searchBooths: 'Search booths...',
    totalVoters: 'Total Voters',
    engagement: 'Engagement',
    beneficiaries: 'Beneficiaries',
    sentiment: 'Sentiment',
    voterSegmentationByAge: 'Voter Segmentation by Age',
    boothPerformanceComparison: 'Booth Performance Comparison',
    sentimentTrendOverTime: 'Sentiment Trend Over Time',
    geographicDistribution: 'Geographic Distribution & Engagement',
    recentActivity: 'Recent Activity',
    vsLastMonth: 'vs last month',
    voterIntelligenceOverview: 'Comprehensive voter data analytics and insights',
    exportData: 'Export Data',
    addVoter: 'Add Voter',
    ageDistribution: 'Age Distribution',
    occupationBreakdown: 'Occupation Breakdown',
    searchByNameOrPhone: 'Search by name or phone...',
    filterBySegment: 'Filter by segment',
    filterByBooth: 'Filter by booth',
    allSegments: 'All Segments',
    allBooths: 'All Booths',
    youth: 'Youth',
    farmer: 'Farmer',
    women: 'Women',
    business: 'Business',
  },
  hi: {
    dashboard: 'डैशबोर्ड',
    dashboardOverview: 'डैशबोर्ड अवलोकन',
    dashboardInsights: 'रियल-टाइम अभियान विश्लेषण और अंतर्दृष्टि',
    boothManagement: 'बूथ प्रबंधन',
    boothManagementOverview: 'सभी मतदान बूथ संचालन की निगरानी और प्रबंधन करें',
    voterIntelligence: 'मतदाता बुद्धिमत्ता',
    workerManagement: 'कर्मी प्रबंधन',
    sentimentAnalysis: 'भावना विश्लेषण',
    developmentTracker: 'विकास ट्रैकर',
    messagingEngine: 'संदेश इंजन',
    reports: 'रिपोर्ट',
    settings: 'सेटिंग्स',
    darkMode: 'डार्क मोड',
    language: 'भाषा',
    saveChanges: 'परिवर्तन सहेजें',
    appearance: 'दृश्य सेटिंग्स',
    filters: 'फ़िल्टर',
    mapView: 'मानचित्र दृश्य',
    searchBooths: 'बूथ खोजें...',
    totalVoters: 'कुल मतदाता',
    engagement: 'व्यस्तता',
    beneficiaries: 'लाभार्थी',
    sentiment: 'भावना',
    voterSegmentationByAge: 'आयु के अनुसार मतदाता विभाजन',
    boothPerformanceComparison: 'बूथ प्रदर्शन तुलना',
    sentimentTrendOverTime: 'समय के साथ भावना प्रवृत्ति',
    geographicDistribution: 'भौगोलिक वितरण और व्यस्तता',
    recentActivity: 'हाल की गतिविधि',
    vsLastMonth: 'पिछले महीने की तुलना में',
    voterIntelligenceOverview: 'व्यापक मतदाता डेटा विश्लेषण और अंतर्दृष्टि',
    exportData: 'डेटा निर्यात करें',
    addVoter: 'मतदाता जोड़ें',
    ageDistribution: 'आयु वितरण',
    occupationBreakdown: 'पेशा टूटना',
    searchByNameOrPhone: 'नाम या फ़ोन द्वारा खोजें...',
    filterBySegment: 'खंड द्वारा फ़िल्टर करें',
    filterByBooth: 'बूथ द्वारा फ़िल्टर करें',
    allSegments: 'सभी खंड',
    allBooths: 'सभी बूथ',
    youth: 'युवा',
    farmer: 'किसान',
    women: 'महिलाएँ',
    business: 'व्यापार',
  },
  es: {
    dashboard: 'Panel',
    dashboardOverview: 'Descripción del panel',
    dashboardInsights: 'Análisis de campaña en tiempo real e información',
    boothManagement: 'Gestión de cabinas',
    boothManagementOverview: 'Monitorear y administrar todas las operaciones de casillas',
    voterIntelligence: 'Inteligencia de votantes',
    workerManagement: 'Gestión de trabajadores',
    sentimentAnalysis: 'Análisis de sentimiento',
    developmentTracker: 'Seguimiento de desarrollo',
    messagingEngine: 'Motor de mensajería',
    reports: 'Informes',
    settings: 'Configuraciones',
    darkMode: 'Modo oscuro',
    language: 'Idioma',
    saveChanges: 'Guardar cambios',
    appearance: 'Configuración de apariencia',
    filters: 'Filtros',
    mapView: 'Vista de mapa',
    searchBooths: 'Buscar cabinas...',
    totalVoters: 'Votantes totales',
    engagement: 'Participación',
    beneficiaries: 'Beneficiarios',
    sentiment: 'Sentimiento',
    voterSegmentationByAge: 'Segmentación de votantes por edad',
    boothPerformanceComparison: 'Comparación de rendimiento de cabinas',
    sentimentTrendOverTime: 'Tendencia de sentimiento a lo largo del tiempo',
    geographicDistribution: 'Distribución geográfica y participación',
    recentActivity: 'Actividad reciente',
    vsLastMonth: 'vs mes anterior',
    voterIntelligenceOverview: 'Análisis y conocimientos integrales de datos de votantes',
    exportData: 'Exportar datos',
    addVoter: 'Agregar votante',
    ageDistribution: 'Distribución por edad',
    occupationBreakdown: 'Desglose de ocupación',
    searchByNameOrPhone: 'Buscar por nombre o teléfono...',
    filterBySegment: 'Filtrar por segmento',
    filterByBooth: 'Filtrar por cabina',
    allSegments: 'Todos los segmentos',
    allBooths: 'Todas las cabinas',
    youth: 'Juventud',
    farmer: 'Agricultor',
    women: 'Mujeres',
    business: 'Negocios',
  },
  fr: {
    dashboard: 'Tableau de bord',
    dashboardOverview: 'Aperçu du tableau de bord',
    dashboardInsights: 'Analyses et informations de campagne en temps réel',
    boothManagement: 'Gestion des bureaux',
    boothManagementOverview: 'Surveiller et gérer toutes les opérations des bureaux de vote',
    voterIntelligence: 'Compréhension des électeurs',
    workerManagement: 'Gestion des travailleurs',
    sentimentAnalysis: 'Analyse de sentiment',
    developmentTracker: 'Suivi du développement',
    messagingEngine: 'Moteur de messagerie',
    reports: 'Rapports',
    settings: 'Paramètres',
    darkMode: 'Mode sombre',
    language: 'Langue',
    saveChanges: 'Enregistrer les modifications',
    appearance: 'Paramètres d apparence',
    filters: 'Filtres',
    mapView: 'Vue cartographique',
    searchBooths: 'Rechercher des bureaux...',
    totalVoters: 'Votants totaux',
    engagement: 'Engagement',
    beneficiaries: 'Bénéficiaires',
    sentiment: 'Sentiment',
    voterSegmentationByAge: 'Segmentation des électeurs par âge',
    boothPerformanceComparison: 'Comparaison des performances des bureaux',
    sentimentTrendOverTime: 'Tendance sentimentale au fil du temps',
    geographicDistribution: 'Distribution géographique et engagement',
    recentActivity: 'Activité récente',
    vsLastMonth: 'vs le mois dernier',
    voterIntelligenceOverview: 'Analytique et informations complètes des données des électeurs',
    exportData: 'Exporter des données',
    addVoter: 'Ajouter un électeur',
    ageDistribution: 'Répartition par âge',
    occupationBreakdown: 'Répartition par profession',
    searchByNameOrPhone: 'Rechercher par nom ou téléphone...',
    filterBySegment: 'Filtrer par segment',
    filterByBooth: 'Filtrer par bureau',
    allSegments: 'Tous les segments',
    allBooths: 'Tous les bureaux',
    youth: 'Jeunesse',
    farmer: 'Agriculteur',
    women: 'Femmes',
    business: 'Affaires',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>('en');

  useEffect(() => {
    const storedLang = (localStorage.getItem('preferredLanguage') as LanguageCode) || 'en';
    setLanguageState(storedLang);
    document.documentElement.lang = storedLang;
  }, []);

  const setLanguage = (value: LanguageCode) => {
    setLanguageState(value);
    localStorage.setItem('preferredLanguage', value);
    document.documentElement.lang = value;
    window.dispatchEvent(new CustomEvent('language-changed', { detail: value }));
  };

  const t = (key: string) => {
    return translations[language]?.[key] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
