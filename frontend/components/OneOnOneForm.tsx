import React, { useState } from 'react';

type ActionItem = { title: string; assignee: 'me' | 'teammate' | 'both'; dueISO?: string };

type OneOnOne = {
  personAadId: string;
  eventId?: string;
  meetingDateISO: string;
  frequency?: 'Weekly' | 'Bi-weekly' | 'Monthly' | 'Ad hoc';
  format?: 'In-person' | 'Video' | 'Phone';
  template?: 'Manager 1:1' | 'Skip-level' | 'Coaching';
  checkIn: string;
  wins: string;
  challenges: string;
  growth: string;
  ahead: string;
  morale: number;
  workload: number;
  feedbackForMe: string;
  actionItems: ActionItem[];
};

export default function OneOnOneForm(props: {
  model: OneOnOne;
  onSave: (payload: OneOnOne) => Promise<void>;
  onCreateTasks: (items: ActionItem[]) => Promise<void>;
}) {
  const [m, setM] = useState(props.model);
  const addItem = () => setM({ ...m, actionItems: [...m.actionItems, { title: '', assignee: 'both' }] });
  const updateItem = (idx: number, patch: Partial<ActionItem>) => {
    const arr = m.actionItems.slice();
    arr[idx] = { ...arr[idx], ...patch } as ActionItem;
    setM({ ...m, actionItems: arr });
  };

  return (
    <form className="stack">
      <h2>1:1 — Morale & Productivity</h2>
      <label>Check-in</label>
      <textarea value={m.checkIn} onChange={e => setM({ ...m, checkIn: e.target.value })} />

      <label>Wins & Progress</label>
      <textarea value={m.wins} onChange={e => setM({ ...m, wins: e.target.value })} />

      <label>Challenges & Roadblocks</label>
      <textarea value={m.challenges} onChange={e => setM({ ...m, challenges: e.target.value })} />

      <label>Growth & Development</label>
      <textarea value={m.growth} onChange={e => setM({ ...m, growth: e.target.value })} />

      <label>Looking Ahead</label>
      <textarea value={m.ahead} onChange={e => setM({ ...m, ahead: e.target.value })} />

      <div className="row">
        <div>
          <label>Morale</label>
          <input type="range" min={1} max={5} value={m.morale} onChange={e => setM({ ...m, morale: Number(e.target.value) })} />
        </div>
        <div>
          <label>Workload</label>
          <input type="range" min={1} max={5} value={m.workload} onChange={e => setM({ ...m, workload: Number(e.target.value) })} />
        </div>
      </div>

      <label>Feedback for me</label>
      <textarea value={m.feedbackForMe} onChange={e => setM({ ...m, feedbackForMe: e.target.value })} />

      <h3>Action Items</h3>
      {m.actionItems.map((it, i) => (
        <div key={i} style={{display:'grid', gridTemplateColumns:'1fr 140px 220px', gap: 8, marginBottom: 8}}>
          <input placeholder="Task title" value={it.title} onChange={e => updateItem(i, { title: e.target.value })} />
          <select value={it.assignee} onChange={e => updateItem(i, { assignee: e.target.value as any })}>
            <option value="me">Me</option>
            <option value="teammate">Teammate</option>
            <option value="both">Both</option>
          </select>
          <input type="datetime-local" onChange={e => updateItem(i, { dueISO: new Date(e.target.value).toISOString() })} />
        </div>
      ))}
      <button type="button" onClick={addItem}>+ Add Action Item</button>

      <div className="row" style={{marginTop: 16, gap: 8}}>
        <button type="button" onClick={() => props.onSave(m)}>Save</button>
        <button type="button" onClick={() => props.onCreateTasks(m.actionItems)}>Create Tasks</button>
      </div>

      <style jsx>{`
        .stack { display: grid; gap: 12px; }
        textarea { min-height: 88px; }
        .row { display: flex; gap: 12px; align-items: center; }
        input, textarea, select { padding: 8px; border-radius: 6px; border: 1px solid #ddd; }
        button { padding: 8px 12px; border-radius: 6px; border: 1px solid #ccc; background: #f7f7f7; cursor: pointer; }
      `}</style>
    </form>
  );
}
