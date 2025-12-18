import { Provider } from 'react-redux';
import { store } from './app/store';
import ChannelList from './components/ChannelList/ChannelList';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <ChannelList />
      </div>
    </Provider>
  );
}

export default App;
