import { Layout } from './components/ui/Layout';
import { Hero } from './components/sections/Hero';
import { Branches } from './components/sections/Branches';
import { Mixtape } from './components/sections/Mixtape';
import { Atlas } from './components/sections/Atlas';

function App() {
  return (
    <Layout>
      <Hero />
      <Branches />
      <Mixtape />
      <Atlas />
    </Layout>
  );
}

export default App;
