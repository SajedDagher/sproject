
const articles = [
    {
      id: 1,
      title: "Understanding the difference between grid-template and grid-auto",
      date: "Oct 09, 2018",
      content: "CSS Grid offers two types of grid generation: explicit and implicit. grid-template properties define the explicit grid, while grid-auto properties control the implicit grid. Understanding this distinction is crucial for creating flexible and maintainable layouts.",
      category: "CSS"
    },
    {
      id: 2,
      title: "JavaScript Closures Explained",
      date: "Nov 15, 2019",
      content: "Closures are a fundamental concept in JavaScript that allow functions to access variables from an outer function even after that function has returned. This powerful feature enables patterns like data privacy and function factories.",
      category: "JavaScript"
    },
    {
      id: 3,
      title: "React Hooks: A Complete Guide",
      date: "Mar 22, 2020",
      content: "Hooks are a new addition in React 16.8 that let you use state and other React features without writing a class component. They provide a more direct API to the React concepts you already know.",
      category: "React"
    },
    {
      id: 4,
      title: "CSS Flexbox vs Grid: When to Use Which",
      date: "Jan 07, 2021",
      content: "While both Flexbox and Grid are CSS layout systems, they each have their own strengths and use cases. Flexbox is designed for one-dimensional layouts, while Grid is designed for two-dimensional layouts.",
      category: "CSS"
    },
    {
      id: 5,
      title: "Understanding Async/Await in JavaScript",
      date: "May 18, 2021",
      content: "Async/await is a modern way to handle asynchronous operations in JavaScript, making your code look more synchronous and easier to understand. It's built on top of Promises and provides a cleaner syntax.",
      category: "JavaScript"
    },
    {
      id: 6,
      title: "Introduction to TypeScript for JavaScript Developers",
      date: "Jul 12, 2021",
      content: "TypeScript is a typed superset of JavaScript that compiles to plain JavaScript. It adds optional types, classes, and modules to JavaScript, helping you catch errors early and write more maintainable code.",
      category: "TypeScript"
    },
    {
      id: 7,
      title: "Responsive Web Design Principles",
      date: "Sep 05, 2021",
      content: "Responsive web design is an approach to web design that makes web pages render well on a variety of devices and window sizes. It involves using flexible layouts, media queries, and responsive images.",
      category: "Web Design"
    },
    {
      id: 8,
      title: "State Management in React Applications",
      date: "Nov 18, 2021",
      content: "State management is a crucial aspect of React applications. While React's built-in state management works well for small applications, larger applications often benefit from libraries like Redux or Context API.",
      category: "React"
    },
    {
      id: 9,
      title: "CSS Variables: Custom Properties",
      date: "Feb 03, 2022",
      content: "CSS custom properties, also known as CSS variables, are entities defined by CSS authors that contain specific values to be reused throughout a document. They make it easier to manage and maintain consistent designs.",
      category: "CSS"
    },
    {
      id: 10,
      title: "Introduction to Web Accessibility",
      date: "Apr 15, 2022",
      content: "Web accessibility means that websites, tools, and technologies are designed and developed so that people with disabilities can use them. It's not only a moral imperative but also a legal requirement in many cases.",
      category: "Accessibility"
    },
    {
      id: 11,
      title: "JavaScript Event Loop Explained",
      date: "Jun 28, 2022",
      content: "The event loop is what allows JavaScript to handle asynchronous operations despite being single-threaded. Understanding how it works is key to writing efficient and non-blocking JavaScript code.",
      category: "JavaScript"
    },
    {
      id: 12,
      title: "Building RESTful APIs with Node.js",
      date: "Aug 10, 2022",
      content: "RESTful APIs are a popular way to provide data to client applications. With Node.js and Express, you can quickly build robust and scalable APIs that follow REST principles.",
      category: "Node.js"
    }
  ];
  
  // Highlight component to wrap matching text
  const Highlight = ({ text, searchTerm }) => {
    if (!searchTerm) return text;
    
    // Escape special regex characters in search term
    const escapedTerm = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escapedTerm})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? React.createElement('mark', { key: index }, part) : part
    );
  };
  
  // Main App component
  const App = () => {
    const [searchTerm, setSearchTerm] = React.useState('');
    const [results, setResults] = React.useState(articles);
    
    const handleSearch = (e) => {
      const term = e.target.value;
      setSearchTerm(term);
      
      if (term.trim() === '') {
        setResults(articles);
        return;
      }
      
      const filtered = articles.filter(article => 
        article.title.toLowerCase().includes(term.toLowerCase()) ||
        article.content.toLowerCase().includes(term.toLowerCase()) ||
        article.category.toLowerCase().includes(term.toLowerCase())
      );
      
      setResults(filtered);
    };
    
    return React.createElement('div', { className: 'container' },
      React.createElement('div', { className: 'header' },
        React.createElement('h1', null, 'Article Search'),
        React.createElement('p', null, 'Search through our collection of web development articles')
      ),
      
      React.createElement('div', { className: 'search-container' },
        React.createElement('input', {
          type: 'text',
          placeholder: 'Search articles by title, content, or category...',
          value: searchTerm,
          onChange: handleSearch,
          className: 'search-box'
        })
      ),
      
      React.createElement('div', { className: 'results-info' },
        React.createElement('strong', null, results.length),
        ' article(s) found' + (searchTerm ? ` for "${searchTerm}"` : '')
      ),
      
      results.length > 0 ? results.map(article => 
        React.createElement('div', { key: article.id, className: 'article-card' },
          React.createElement('h2', { className: 'article-title' },
            React.createElement(Highlight, { text: article.title, searchTerm: searchTerm })
          ),
          React.createElement('div', { className: 'article-meta' },
            React.createElement('span', null, article.date),
            React.createElement('span', { className: 'article-category' }, article.category)
          ),
          React.createElement('p', { className: 'article-content' },
            React.createElement(Highlight, { text: article.content, searchTerm: searchTerm })
          )
        )
      ) : React.createElement('div', { className: 'no-results' },
        'No articles found. Try a different search term.'
      ),
      
      React.createElement('div', { className: 'footer' },
        'bitsofcode • Articles on Frontend Development'
      )
    );
  };
  
  // Render the app
  ReactDOM.render(React.createElement(App), document.getElementById('root'));