import React, { useState } from 'react';
import { ClinicLandingPage } from './components/ClinicLandingPage';

export const App: React.FC = () => {
  const [showUxInspector, setShowUxInspector] = useState<boolean>(false);

  return (
    <ClinicLandingPage
      renderContext="interactive"
      showUxInspector={showUxInspector}
      onToggleUxInspector={() => setShowUxInspector((prev) => !prev)}
    />
  );
};

export default App;
