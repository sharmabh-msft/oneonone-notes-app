import { useEffect, useState } from 'react';
import axios from 'axios';
import OneOnOneForm from '../components/OneOnOneForm';

export default function Home() {
  const [meetings, setMeetings] = useState<any[]>([]);
  const [model, setModel] = useState<any>({
    personAadId: '', meetingDateISO: new Date().toISOString(),
    checkIn: '', wins: '', challenges: '', growth: '', ahead: '',
    morale: 3, workload: 3, feedbackForMe: '', actionItems: []
  });

  useEffect(() => {
    // Placeholder fetch; in production acquire token via MSAL and send to backend
    axios.get(process.env.NEXT_PUBLIC_BACKEND_BASE_URL + '/api/meetings')
      .then(r => setMeetings(r.data || []))
      .catch(() => setMeetings([]));
  }, []);

  return (
    <main style={{maxWidth: 840, margin: '40px auto', padding: 16}}>
      <h1>1:1 Notes</h1>
      <p>Select a meeting or start a new note using the form below.</p>
      <section>
        <h3>Upcoming 1:1s (sample data)</h3>
        <ul>
          {meetings.map((m, i) => (
            <li key={i}>{m.subject} — {m.start}</li>
          ))}
        </ul>
      </section>
      <section>
        <OneOnOneForm
          model={model}
          onSave={async (payload) => {
            await axios.post(process.env.NEXT_PUBLIC_BACKEND_BASE_URL + '/api/notes', payload);
            alert('Saved (starter stub).');
          }}
          onCreateTasks={async (items) => {
            await axios.post(process.env.NEXT_PUBLIC_BACKEND_BASE_URL + '/api/tasks', { items });
            alert('Tasks created (starter stub).');
          }}
        />
      </section>
    </main>
  );
}
