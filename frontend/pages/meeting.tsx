import OneOnOneForm from '../components/OneOnOneForm';
export default function Meeting() {
  const model = {
    personAadId: '', meetingDateISO: new Date().toISOString(),
    checkIn: '', wins: '', challenges: '', growth: '', ahead: '', morale: 3, workload: 3, feedbackForMe: '', actionItems: []
  };
  return (
    <main style={{maxWidth: 840, margin: '24px auto', padding: 16}}>
      <h1>Meeting Panel</h1>
      <OneOnOneForm model={model} onSave={async ()=>{}} onCreateTasks={async ()=>{}} />
    </main>
  );
}
