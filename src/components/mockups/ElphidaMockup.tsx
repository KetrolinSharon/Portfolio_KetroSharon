import { FormEvent, useState } from 'react';
import { BookOpen, MessageSquare, Plus, Users, X } from 'lucide-react';

interface StudyNote {
  id: string;
  text: string;
  custom?: boolean;
}

const STUDY_ROOMS = [
  {
    id: 'oop',
    title: 'OOP Concepts Room',
    topic: 'Encapsulation & Inheritance Notes',
    notes: [
      'Outline class relationships and abstract interfaces before coding.',
      'Walk through polymorphic method dispatch with concise Java examples.',
    ],
  },
  {
    id: 'dbms',
    title: 'DBMS Normalization Room',
    topic: 'Schema Design & Joins',
    notes: [
      'Compare 2NF and 3NF decomposition trade-offs for read performance.',
      'Review foreign-key constraints and indexed lookup patterns.',
    ],
  },
  {
    id: 'web',
    title: 'Full-Stack Architecture',
    topic: 'REST Endpoints & Real-Time Events',
    notes: [
      'Coordinate JWT auth middleware across protected Express routes.',
      'Sync room updates smoothly using Socket.IO event rooms.',
    ],
  },
];

function createInitialNotes(): Record<string, StudyNote[]> {
  return STUDY_ROOMS.reduce<Record<string, StudyNote[]>>((acc, room) => {
    acc[room.id] = room.notes.map((text, index) => ({
      id: `${room.id}-${index}`,
      text,
    }));
    return acc;
  }, {});
}

export function ElphidaMockup() {
  const [activeRoomId, setActiveRoomId] = useState(STUDY_ROOMS[0].id);
  const [notesByRoom, setNotesByRoom] = useState<Record<string, StudyNote[]>>(
    createInitialNotes
  );
  const [draftNote, setDraftNote] = useState('');

  const room = STUDY_ROOMS.find((r) => r.id === activeRoomId) ?? STUDY_ROOMS[0];
  const activeNotes = notesByRoom[room.id] ?? [];

  const handleAddNote = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = draftNote.trim();
    if (!trimmed) return;

    const newNote: StudyNote = {
      id: `${room.id}-custom-${Date.now()}`,
      text: trimmed,
      custom: true,
    };

    setNotesByRoom((prev) => ({
      ...prev,
      [room.id]: [...(prev[room.id] ?? []), newNote],
    }));
    setDraftNote('');
  };

  const handleRemoveNote = (noteId: string) => {
    setNotesByRoom((prev) => ({
      ...prev,
      [room.id]: (prev[room.id] ?? []).filter((n) => n.id !== noteId),
    }));
  };

  return (
    <div className="rounded-[20px] overflow-hidden border border-pink/20 bg-surface-deep shadow-[0_24px_60px_-20px_rgba(8,3,7,0.85)]">
      {/* Window Chrome */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-pink/14 bg-burgundy-elevated/90">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose/65" />
          <span className="w-2.5 h-2.5 rounded-full bg-pink/45" />
          <span className="w-2.5 h-2.5 rounded-full bg-champagne/30" />
          <span className="ml-2 text-xs font-medium text-champagne/85">
            Elphida Study Workspace
          </span>
        </div>
        <span className="text-[11px] text-pink/75">Illustrative Preview</span>
      </div>

      {/* Dashboard Body */}
      <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[300px]">
        {/* Study Rooms Sidebar */}
        <div className="sm:col-span-5 border-b sm:border-b-0 sm:border-r border-pink/12 p-4 bg-burgundy/70 space-y-2">
          <p className="text-[11px] font-medium text-pink/85 flex items-center gap-1.5 mb-2.5">
            <Users className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Study Rooms</span>
          </p>

          {STUDY_ROOMS.map((item) => {
            const isActive = item.id === activeRoomId;
            const roomNoteCount = (notesByRoom[item.id] ?? []).length;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveRoomId(item.id)}
                className={`w-full text-left rounded-xl px-3 py-2.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink ${
                  isActive
                    ? 'bg-rose/32 border border-pink/30 text-champagne'
                    : 'bg-transparent border border-transparent text-champagne/65 hover:bg-wine/30 hover:text-champagne'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium leading-snug">{item.title}</p>
                  <span className="text-[10px] tabular-nums text-pink/75">
                    {roomNoteCount}
                  </span>
                </div>
                <p className="text-[11px] text-champagne/52 mt-0.5 truncate">
                  {item.topic}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Collaborative Room Pane */}
        <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-medium text-pink flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Collaborative Notes</span>
              </span>
              <span className="text-[11px] text-champagne/50">Socket.IO Concept</span>
            </div>

            <h4 className="font-display text-2xl text-champagne leading-tight">
              {room.title}
            </h4>
            <p className="text-xs text-champagne/60 mt-1">{room.topic}</p>

            <div className="mt-4 space-y-2 max-h-[168px] overflow-y-auto pr-1">
              {activeNotes.map((note) => (
                <div
                  key={note.id}
                  className={`rounded-xl p-3 border text-xs leading-relaxed text-champagne/85 flex items-start justify-between gap-2 ${
                    note.custom
                      ? 'bg-rose/22 border-pink/28'
                      : 'bg-wine/28 border-pink/12'
                  }`}
                >
                  <div className="min-w-0">
                    {note.custom && (
                      <span className="block text-[10px] uppercase tracking-wider text-pink/85 mb-0.5">
                        Added in preview
                      </span>
                    )}
                    <p className="break-words">{note.text}</p>
                  </div>
                  {note.custom && (
                    <button
                      type="button"
                      onClick={() => handleRemoveNote(note.id)}
                      aria-label="Remove added study note"
                      className="shrink-0 p-1 rounded-md text-champagne/55 hover:text-champagne hover:bg-wine/45 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-3 border-t border-pink/12">
            <form onSubmit={handleAddNote} className="flex items-center gap-2">
              <input
                type="text"
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
                maxLength={140}
                placeholder="Try adding an illustrative note..."
                aria-label="Add an illustrative study note to this room"
                className="flex-1 min-w-0 rounded-xl bg-burgundy border border-pink/18 px-3 py-2 text-xs text-champagne placeholder:text-champagne/40 focus:border-pink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-pink"
              />
              <button
                type="submit"
                disabled={!draftNote.trim()}
                className="shrink-0 inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-medium bg-rose/88 text-[#FFF6EE] border border-pink/30 hover:bg-rose disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add note</span>
              </button>
            </form>

            <div className="flex items-center gap-2 text-[11px] text-champagne/58">
              <MessageSquare className="w-3.5 h-3.5 text-pink/75" aria-hidden="true" />
              <span>JWT-protected session · Local preview only</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
