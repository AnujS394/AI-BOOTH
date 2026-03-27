import { Outlet, Link, useLocation, useNavigate } from 'react-router';
import { 
  LayoutDashboard, 
  MapPin, 
  Users, 
  UserCheck, 
  TrendingUp, 
  Construction, 
  MessageSquare, 
  FileText,
  Settings,
  ChevronDown,
  Menu,
  X,
  User,
  CreditCard,
  LogOut,
  Globe
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';
import { useEffect, useState } from 'react';
import { NotificationPanel } from '../components/NotificationPanel';
import { GlobalSearch } from '../components/GlobalSearch';
import { useUser } from '../context/UserContext';
import { useLanguage } from '../context/LanguageContext';
import { toast } from 'sonner';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Booth Management', href: '/dashboard/booth-management', icon: MapPin },
  { name: 'Voter Intelligence', href: '/dashboard/voter-intelligence', icon: Users },
  { name: 'Worker Management', href: '/dashboard/worker-management', icon: UserCheck },
  { name: 'Sentiment Analysis', href: '/dashboard/sentiment-analysis', icon: TrendingUp },
  { name: 'Development Tracker', href: '/dashboard/development-tracker', icon: Construction },
  { name: 'Messaging Engine', href: '/dashboard/messaging', icon: MessageSquare },
  { name: 'Reports', href: '/dashboard/reports', icon: FileText },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const { userData } = useUser();
  const { language, setLanguage, t } = useLanguage();

  const applyTheme = (isDark: boolean) => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  };

  const setAppLanguage = (langCode: string) => {
    setLanguage(langCode as any);
    toast.success(`Language changed to ${langCode.toUpperCase()}`);
  };

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    applyTheme(next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
    toast.info(next ? 'Dark mode enabled' : 'Light mode enabled');
    window.dispatchEvent(new CustomEvent('theme-changed', { detail: next }));
  };

  useEffect(() => {
    const storedLang = localStorage.getItem('preferredLanguage') || 'en';
    setLanguage(storedLang);
    document.documentElement.lang = storedLang;

    const storedTheme = localStorage.getItem('theme');
    const initialDark = storedTheme === 'dark';
    setDarkMode(initialDark);
    applyTheme(initialDark);

    const handleStorage = (event: StorageEvent) => {
      if (event.key === 'preferredLanguage' && event.newValue) {
        setLanguage(event.newValue);
        document.documentElement.lang = event.newValue;
      }
      if (event.key === 'theme') {
        const newDark = event.newValue === 'dark';
        setDarkMode(newDark);
        applyTheme(newDark);
      }
    };

    const handleThemeChanged = (event: any) => {
      setDarkMode(event.detail);
      applyTheme(event.detail);
    };

    const handleLangChanged = (event: any) => {
      setLanguage(event.detail);
      document.documentElement.lang = event.detail;
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('theme-changed', handleThemeChanged);
    window.addEventListener('language-changed', handleLangChanged);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('theme-changed', handleThemeChanged);
      window.removeEventListener('language-changed', handleLangChanged);
    };
  }, []);

  const handleLanguageChange = (langCode: string) => {
    setAppLanguage(langCode);
    window.dispatchEvent(new CustomEvent('language-changed', { detail: langCode }));
  };

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
  ];

  const navigation = [
    { name: t('dashboard'), href: '/dashboard', icon: LayoutDashboard },
    { name: t('boothManagement'), href: '/dashboard/booth-management', icon: MapPin },
    { name: t('voterIntelligence'), href: '/dashboard/voter-intelligence', icon: Users },
    { name: t('workerManagement'), href: '/dashboard/worker-management', icon: UserCheck },
    { name: t('sentimentAnalysis'), href: '/dashboard/sentiment-analysis', icon: TrendingUp },
    { name: t('developmentTracker'), href: '/dashboard/development-tracker', icon: Construction },
    { name: t('messagingEngine'), href: '/dashboard/messaging', icon: MessageSquare },
    { name: t('reports'), href: '/dashboard/reports', icon: FileText },
    { name: t('settings'), href: '/dashboard/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Navigation Bar */}
      <header className="bg-background border-b border-border sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 h-16">
          {/* Left Section */}
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
            
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <LayoutDashboard className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="font-bold text-foreground">Political Intelligence</h1>
                <p className="text-xs text-muted-foreground">Campaign 2026</p>
              </div>
            </div>
          </div>

          {/* Center Section - Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <GlobalSearch />
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            <NotificationPanel />

            <DropdownMenu>
              <DropdownMenuTrigger className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-gray-100 cursor-pointer">
                <Avatar className="w-8 h-8">
                  {userData.photoUrl ? (
                    <AvatarImage src={userData.photoUrl} alt={`${userData.firstName} ${userData.lastName}`} />
                  ) : (
                    <AvatarFallback className="bg-blue-600 text-white text-sm">
                      {userData.firstName.charAt(0)}{userData.lastName.charAt(0)}
                    </AvatarFallback>
                  )}
                </Avatar>
                <div className="hidden lg:block">
                  <p className="text-sm font-medium">{userData.firstName} {userData.lastName}</p>
                  <p className="text-xs text-gray-500">{userData.email}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate('/dashboard/profile')}>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('/dashboard/account')}>
                  <CreditCard className="mr-2 h-4 w-4" />
                  <span>Account</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate('/')} className="text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="secondary" size="sm" onClick={toggleTheme}>
              {darkMode ? t('lightMode') : t('darkMode')}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="hidden sm:flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  <span>{language.toUpperCase()}</span>
                  <ChevronDown className="w-3 h-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>Select Language</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={language === lang.code ? 'bg-blue-50' : ''}
                  >
                    <span className={language === lang.code ? 'font-semibold text-blue-600' : ''}>
                      {lang.name}
                    </span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <aside className={`
          fixed lg:sticky top-16 left-0 z-30 h-[calc(100vh-4rem)] w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar
          transition-transform duration-300 lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <nav className="p-4 space-y-1 overflow-y-auto h-full">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors
                    ${isActive 
                      ? 'bg-blue-50 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-medium' 
                      : 'text-sidebar-foreground hover:bg-accent dark:hover:bg-sidebar-ring'
                    }
                  `}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8 overflow-auto">
          <Outlet />
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}