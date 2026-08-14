import { useRef, useState } from 'react';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { Input } from './components/Input';
import './App.css';

function App() {
  const showcaseRef = useRef<HTMLElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleGetStarted = () => {
    showcaseRef.current?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  const handleSubmit = () => {
    if (!name.trim() || !email.trim()) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="app">

      {/* Header */}
      <header className="app-header">
        <div>
          <h1>Storybook AI Demo</h1>
          <p>
            Reusable React components powered by Storybook
          </p>
        </div>

        <Button
          label="Get Started"
          variant="primary"
          size="md"
          onClick={handleGetStarted}
        />
      </header>

      {/* Main Content */}
      <main className="app-content">

        <section
          className="showcase"
          ref={showcaseRef}
        >
          <h2>Component Showcase</h2>

          <p>
            This application uses the same reusable components
            documented and tested in Storybook.
          </p>

          {/* Cards */}
          <div className="card-grid">

            <Card
              title="Reusable Card"
              description="A reusable Card component documented in Storybook."
            />

            <Card
              title="Component Documentation"
              description="Explore different states and variants through Storybook."
            />

          </div>

          {/* Form */}
          <div className="form-section">

            <h2>Input Components</h2>

            <div className="input-demo">

              <Input
                label="Name"
                placeholder="Enter your name"
                value={name}
                required
                onChange={setName}
              />

              <Input
                label="Email"
                placeholder="Enter your email"
                value={email}
                onChange={setEmail}
              />

              <Button
                label="Submit"
                variant="primary"
                size="md"
                onClick={handleSubmit}
              />

              {submitted && (
                <p className="success-message">
                  ✓ Form submitted successfully!
                </p>
              )}

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default App;