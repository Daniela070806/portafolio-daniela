import React, { useState, useEffect, createContext, useContext } from 'react';
import { Moon, Sun, Code, BookOpen, Briefcase, GraduationCap, Languages, Mail, Phone, MapPin, User } from 'lucide-react';
import axios from 'axios';

// API Client
const apiClient = axios.create({
  baseURL: 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Theme Context
const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

const useTheme = () => useContext(ThemeContext);

// Router Context (Simple implementation)
const RouterContext = createContext();

const Router = ({ children }) => {
  const [currentPath, setCurrentPath] = useState(window.location.hash.slice(1) || '/');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash.slice(1) || '/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (path) => {
    window.location.hash = path;
    setCurrentPath(path);
  };

  return (
    <RouterContext.Provider value={{ currentPath, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

const useRouter = () => useContext(RouterContext);

// Navigation Component
const Navigation = () => {
  const { theme, toggleTheme } = useTheme();
  const { currentPath, navigate } = useRouter();

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex flex-col space-y-3 md:flex-row md:justify-between md:items-center md:space-y-0">
          <div className="flex justify-between items-center">
            <button 
              onClick={() => navigate('/')}
              className="text-xl font-bold text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
            >
              Daniela Pinto
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all md:hidden"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>
          
          <div className="flex space-x-4 md:space-x-6">
            <button
              onClick={() => navigate('/')}
              className={`flex items-center space-x-2 ${currentPath === '/' ? 'text-purple-600 dark:text-purple-400' : 'text-gray-600 dark:text-gray-300'} hover:text-purple-600 dark:hover:text-purple-400 transition-colors`}
            >
              <User size={18} />
              <span>Sobre mí</span>
            </button>
            <button
              onClick={() => navigate('/posts')}
              className={`flex items-center space-x-2 ${currentPath.startsWith('/posts') ? 'text-purple-600 dark:text-purple-400' : 'text-gray-600 dark:text-gray-300'} hover:text-purple-600 dark:hover:text-purple-400 transition-colors`}
            >
              <BookOpen size={18} />
              <span>Blog</span>
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all hidden md:block"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// CV Page Component
const CVPage = ({ experiencia }) => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-8 mb-6 transition-colors duration-300">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-4xl font-bold">
              DP
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                DANIELA PINTO
              </h1>
              <p className="text-xl text-purple-600 dark:text-purple-400 mb-3">
                Desarrollador de Software
              </p>
              <p className="text-gray-600 dark:text-gray-400 mb-4">19 años</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 justify-center md:justify-start">
                  <Phone size={16} />
                  <span>098 7571 567</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 justify-center md:justify-start">
                  <Mail size={16} />
                  <span>monsepinto66@gmail.com</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 justify-center md:justify-start">
                  <MapPin size={16} />
                  <span>Fray Leonardo Murialdo y Av. 6 de diciembre</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 justify-center md:justify-start">
                  <User size={16} />
                  <span>@nani__monx</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* About Me */}
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-8 mb-6 transition-colors duration-300">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <User className="mr-3 text-purple-600 dark:text-purple-400" />
            Sobre Mí
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            Soy estudiante de Tecnología en Desarrollo de Software en la Pontificia Universidad Católica del Ecuador, 
            con conocimientos en programación, bases de datos y desarrollo de aplicaciones. He participado en proyectos 
            académicos y comunitarios donde he aplicado herramientas tecnológicas para resolver necesidades reales. 
            Me caracterizo por mi responsabilidad, adaptabilidad y compromiso con el aprendizaje continuo.
          </p>
        </div>

        {/* Experience */}
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-8 mb-6 transition-colors duration-300">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <Briefcase className="mr-3 text-purple-600 dark:text-purple-400" />
            Experiencia
          </h2>
          {experiencia.map((exp, idx) => (
            <div key={idx} className="mb-6 last:mb-0 border-l-4 border-purple-400 pl-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {exp.cargo}
                </h3>
                <span className="text-sm text-purple-600 dark:text-purple-400 font-medium">
                  {exp.periodo}
                </span>
              </div>
              <p className="text-md font-medium text-gray-700 dark:text-gray-400 mb-2">
                {exp.institucion}
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                {exp.descripcion}
              </p>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-8 mb-6 transition-colors duration-300">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <GraduationCap className="mr-3 text-purple-600 dark:text-purple-400" />
            Estudios
          </h2>
          
          <div className="mb-6 border-l-4 border-purple-400 pl-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              TÉCNICO SALESIANO DON BOSCO KENNEDY
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-1">
              Bachiller Técnico "Electrónica de consumo"
            </p>
          </div>

          <div className="border-l-4 border-purple-400 pl-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              PONTIFICIA UNIVERSIDAD CATÓLICA DEL ECUADOR
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              Cursando Tec. Superior en Desarrollo de Software
            </p>
          </div>
        </div>

        {/* Skills */}
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-8 mb-6 transition-colors duration-300">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <Code className="mr-3 text-purple-600 dark:text-purple-400" />
            Habilidades
          </h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Lenguajes de programación:
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Python', 'Java', 'JavaScript', 'HTML', 'CSS'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Bases de datos:
              </h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full text-sm">
                  SQL Server
                </span>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Herramientas y entornos:
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Visual Studio Code', 'GitHub'].map(tool => (
                  <span key={tool} className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full text-sm">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Conocimientos adicionales:
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Desarrollo web, lógica de programación, diseño de interfaces
              </p>
            </div>
          </div>
        </div>

        {/* Languages */}
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-8 transition-colors duration-300">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <Languages className="mr-3 text-purple-600 dark:text-purple-400" />
            Idiomas
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-900 dark:text-white font-medium">Español</span>
              <span className="text-gray-600 dark:text-gray-400">Nativo</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-900 dark:text-white font-medium">Inglés</span>
              <span className="text-gray-600 dark:text-gray-400">Intermedio</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Blog List Component
const BlogList = ({ posts, onPostClick }) => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-8 mb-8 transition-colors duration-300">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Blog Técnico
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Artículos sobre desarrollo web, JavaScript y tecnologías modernas
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-8 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              No hay posts disponibles. Asegúrate de que JSON Server esté corriendo.
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {posts.map(post => (
              <article 
                key={post.id}
                className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-8 transition-all duration-300"
              >
                <div className="flex items-center space-x-2 text-sm text-purple-600 dark:text-purple-400 mb-3">
                  <BookOpen size={16} />
                  <time>{post.date}</time>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {post.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {post.content.substring(0, 200)}...
                </p>
                <button 
                  onClick={() => onPostClick(post.id)}
                  className="inline-flex items-center text-purple-600 dark:text-purple-400 font-medium hover:underline hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
                >
                  Leer más →
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Blog Post Detail Component
const BlogPost = ({ post, onBack }) => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button
          onClick={onBack}
          className="mb-6 text-purple-600 dark:text-purple-400 hover:underline flex items-center space-x-2"
        >
          <span>←</span>
          <span>Volver al blog</span>
        </button>

        <article className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-8 md:p-12 transition-colors duration-300">
          <div className="flex items-center space-x-2 text-sm text-purple-600 dark:text-purple-400 mb-4">
            <BookOpen size={16} />
            <time>{post.date}</time>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
            {post.title}
          </h1>

          <div className="prose dark:prose-invert max-w-none">
            <div className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
              {post.content}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [posts, setPosts] = useState([]);
  const [experiencia, setExperiencia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { currentPath, navigate } = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch posts from JSON Server
        const postsResponse = await apiClient.get('/posts');
        setPosts(postsResponse.data);

        // Fetch experiencia from JSON Server
        const experienciaResponse = await apiClient.get('/experiencia');
        setExperiencia(experienciaResponse.data);

      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Error al cargar los datos. Asegúrate de que JSON Server esté corriendo en el puerto 3001.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-800">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Cargando datos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-800">
        <div className="text-center max-w-md">
          <div className="bg-red-100 dark:bg-red-900 rounded-lg p-6 mb-4">
            <p className="text-red-800 dark:text-red-200">{error}</p>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Ejecuta: <code className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">json-server db.json --port 3001</code>
          </p>
        </div>
      </div>
    );
  }

  // Route matching
  const postMatch = currentPath.match(/^\/posts\/(\d+)$/);
  
  if (postMatch) {
    const postId = parseInt(postMatch[1]);
    const post = posts.find(p => p.id === postId);
    if (post) {
      return <BlogPost post={post} onBack={() => navigate('/posts')} />;
    }
  }

  if (currentPath.startsWith('/posts')) {
    return <BlogList posts={posts} onPostClick={(id) => navigate(`/posts/${id}`)} />;
  }

  return <CVPage experiencia={experiencia} />;
};

// Root Component
export default function Portfolio() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
          <Navigation />
          <App />
        </div>
      </Router>
    </ThemeProvider>
  );
}