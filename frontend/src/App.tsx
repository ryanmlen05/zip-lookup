import { useState } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [zipMessage, setZipMessage] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  async function lookupZip(zip: string) {
    const isFiveDigitZip = /^\d{5}$/.test(zip);
    const isZipPlusFour = /^\d{5}-\d{4}$/.test(zip);

    // Don't perform another lookup if in middle of typing ZIP+4
    const isPartialZipPlusFour = /^\d{5}-\d{0,3}$/.test(zip);
    if (isPartialZipPlusFour) {
      return;
    }

    if (zip.length < 5) {
      setCity('');
      setState('');
      setZipMessage('');
      return;
    }

    if (!isFiveDigitZip && !isZipPlusFour) {
      setCity('');
      setState('');
      setZipMessage('Enter a valid 5-digit ZIP or ZIP+4.');
      return;
    }

    // Send base 5 digit ZIP in request
    const baseZip = zip.slice(0, 5);

    try {
      const response = await fetch(
        `http://localhost:3000/zips/${baseZip}`,
      );

      if (response.status === 404) {
        setCity('');
        setState('');
        setZipMessage(
          'ZIP not found. Enter city and state manually.',
        );
        return;
      }

      if (!response.ok) {
        setCity('');
        setState('');
        setZipMessage(
          'Unable to look up ZIP. Enter city and state manually.',
        );
        return;
      }

      const data = (await response.json()) as {
        city: string;
        state: string;
      };

      setCity(data.city);
      setState(data.state);
      setZipMessage('');
    } catch {
      // Network failure or API unavailable.
      setCity('');
      setState('');
      setZipMessage(
        'Unable to look up ZIP. Enter city and state manually.',
      );
    }
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmittedName(name);

    setName('');
    setZipCode('');
    setZipMessage('');
    setCity('');
    setState('');
  }

  return (
    <main>
      <h1>Member Signup</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </label>

        <label>
          ZIP Code
          <input
            name="zipCode"
            value={zipCode}
            maxLength={10}
            onChange={(event) => {
              setZipCode(event.target.value);
              lookupZip(event.target.value);
            }}
            required
          />
          {zipMessage && <span>{zipMessage}</span>}
        </label>

        <label>
          City
          <input
            name="city"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            required
          />
        </label>

        <label>
          State
          <input
            name="state"
            value={state}
            maxLength={2}
            onChange={(event) => setState(event.target.value)}
            required
          />
        </label>

        <button type="submit">Sign Up</button>
      </form>

      {submittedName && (
        <p>Signup confirmed for {submittedName}.</p>
      )}
    </main>
  );
}

export default App;