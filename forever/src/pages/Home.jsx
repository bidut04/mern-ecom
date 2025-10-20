// // src/pages/Home.jsx
// import React from 'react';
// import Hero from '../components/Hero';
// import LatestProduct from '../components/LatestProduct';

// const Home = () => {
//   return (
//     <div>
//       <Hero />
//       <LatestProduct />
//     </div>
//   );
// };

// export default Home; // Ensure there is a default export here
// src/pages/Home.jsx
import React from 'react';
import Hero from '../components/Hero';
import LatestProduct from '../components/LatestProduct';
import BestSaler from '../components/BestSaler';
import OurPolicy from '../components/OurPolicy';

const Home = () => {
  return (
    <div>
      <Hero />
      <LatestProduct />
      <BestSaler />
      <OurPolicy />
      
    </div>
  );
};

export default Home;
