/* Data*/
import { pizzaData } from './db/data';

/* Components */
import Header from './components/Header';
import Footer from './components/Footer';
import Menu from './components/Menu';

export default function App() {
  return (
    <div>
      <h1>Hello React</h1>
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}
