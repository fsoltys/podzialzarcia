import { useStore } from './store';
import './App.css';
import Home from './components/Home';
import GroupDashboard from './components/GroupDashboard';

function App() {
  const { currentGroup } = useStore();

  return (
    <div className="app-container">
      <header className="header animate-fade-in">
        <h1 className="gradient-text">Podział Żarcia</h1>
        <p>Rozlicz się ze znajomymi szybko i sprawiedliwie</p>
      </header>
      
      {!currentGroup ? <Home /> : <GroupDashboard />}
    </div>
  );
}

export default App;
