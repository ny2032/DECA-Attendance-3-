import { Html5QrcodeScanner } from 'html5-qrcode';
import { useEffect, useState } from 'react';

export default function App() {
  const [scanned, setScanned] = useState([]);
  const [sheetName, setSheetName] = useState('');

  useEffect(() => {
    if (!sheetName) return;

    const scanner = new Html5QrcodeScanner("qr-reader", {
      fps: 10,
      qrbox: 250
    });

    scanner.render(success, error);

    function success(result) {
      const timestamp = new Date().toLocaleString();
      setScanned((prev) => [...prev, { id: result, time: timestamp }]);
      sendToSheet(result, timestamp);
    }

    function error(err) {
      console.warn(err);
    }

    function sendToSheet(id, time) {
      fetch("https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec", {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ sheetName, id, time })
      });
    }

    return () => scanner.clear();
  }, [sheetName]);

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>DECA QR Attendance</h1>
      <input
        type="text"
        placeholder="Enter Google Sheet name"
        value={sheetName}
        onChange={(e) => setSheetName(e.target.value)}
        style={{ padding: '0.5rem', width: '100%', marginBottom: '1rem' }}
      />
      {!sheetName && <p>Please enter a sheet name to start scanning.</p>}
      <div id="qr-reader" style={{ width: '100%' }} />
      <h2>Scanned Entries</h2>
      <ul>
        {scanned.map((entry, idx) => (
          <li key={idx}>{entry.id} — {entry.time}</li>
        ))}
      </ul>
    </div>
  );
}