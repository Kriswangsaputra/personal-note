import React from 'react';
import { showFormattedDate } from '../utils';
import NoteActionButton from './NoteActionButton';

function NoteItem({ note, onDelete, onArchive, keyword, dataTestId }) {
  const highLightText = (text, query) => {
    if (!query || !query.trim()) {
      return text;
    }

    const regex = new RegExp(`(${query})`, 'gi');
    const part = text.split(regex);

    return part.map((part, index)=> 
      part.toLowerCase() === query.toLowerCase()
      ? <mark key={index}>{part}</mark>
      : part
    );
  }

  return (
    <div
      className="note-item"
      data-testid="note-item"
      data-note-id={note?.id}
    >
      <div className="note-item__content" data-testid="note-item-content">

        {/* TODO [Basic] tampilkan judul catatan menggunakan note.title */}

        {/* TODO [Advanced] sorot kata kunci pencarian dalam judul menggunakan elemen <mark>. */}
        <h3 className="note-item__title" data-testid="note-item-title">
          {highLightText(note.title, keyword)}
        </h3>

        {/* TODO [Basic] gunakan util showFormattedDate untuk menampilkan tanggal dibuat. */}

        <p className="note-item__date" data-testid="note-item-date">
          {/* {new Date().toISOString()}  */}
          {showFormattedDate(note.createdAt)}
        </p>

        {/* TODO [Basic] tampilkan isi catatan dari note.body */}

        {/* TODO [Advanced] sorot kata kunci pencarian dalam isi menggunakan elemen <mark>. */}
        <p className="note-item__body" data-testid="note-item-body">
          {highLightText(note.body, keyword)}
        </p>
      </div>
      <div className="note-item__action" data-testid="note-item-action">
        {/* TODO [Skilled] pecah tombol aksi menjadi komponen terpisah bernama `NoteActionButton` dengan menerima props `variant` dan `onClick` */}
        <NoteActionButton variant="delete" onClick={()=> onDelete(note.id)}></NoteActionButton>

        {/* TODO [Advanced] implementasikan tombol arsip untuk fitur mengarsipkan catatan */}
        <NoteActionButton variant="archive" onClick={() => onArchive(note.id)}></NoteActionButton>
      </div>
    </div>
  );
}

export default NoteItem;
