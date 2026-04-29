import React from 'react';
import NoteItem from './NoteItem';

const groupNoteByMonth = (notes) => {
  return notes.reduce ((groups, note) => {
    const date = new Date (note.createdAt);
    const monthYear = date.toLocaleString('id-ID', {month:'long', year:'numeric'});

    if (!groups[monthYear]) {
      groups[monthYear] = [];
    }
    groups[monthYear].push(note);
    return groups;
  }, {})
}

function NotesList({ notes, onDelete, onArchive, keyword, dataTestId = 'notes-list' }) {
  // TODO [Basic] validasi notes agar tidak kosong.
  const hasNotes = notes.length > 0; // update dengan nilai yang sesuai

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        {/* TODO [Basic] tampilkan pesan kosong yang informatif ketika tidak ada catatan. */}
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >Tidak ada catatan</p>
      </div>
    );
  }

  const groupedNotes = groupNoteByMonth(notes);

  return (
    <div className="notes-list--grouped" data-testid={dataTestId}>
      {/* TODO [Basic] gunakan array.map untuk merender NoteItem untuk setiap catatan. */
        Object.keys(groupedNotes).map((monthYear) => (
          
            <section key={monthYear} className='notes-group'>
              <div className='notes-group__header'>
                <h3 className='notes-group__title'>{monthYear}</h3>
                <span className='notes-group__count'>{groupedNotes[monthYear].length} Catatan</span>
              </div>

              <div className='notes-group__items'>
                {groupedNotes[monthYear].map((note) => (
                  <NoteItem 
                    key={note.id}
                    note={note}
                    onDelete={onDelete}
                    onArchive={onArchive}
                    keyword={keyword}
                  />
                ))}
              </div>
            </section>
          
        ))

        }

      {/* TODO [Skilled] ekstrak tombol aksi menjadi komponen reusable agar dipakai NoteItem. */}

      {/* TODO [Advanced] kelompokkan catatan per bulan-tahun dan render tiap grup dalam <section className="notes-group">. */}
    </div>
  );
}

export default NotesList;
