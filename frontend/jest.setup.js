// Mock React Router hooks
jest.mock('react-router-dom', () => ({
  useParams: () => ({}),
  useNavigate: () => ({}),
  Navigate: ({ to }) => <div data-testid="navigate-to" data-to={to}></div>,
  Routes: ({ children }) => <div data-testid="routes">{children}</div>,
  Route: ({ children }) => <div data-testid="route">{children}</div>,
  BrowserRouter: ({ children }) => <div data-testid="router">{children}</div>,
}));
