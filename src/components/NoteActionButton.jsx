import React from "react";


function NoteActionButton ({variant, onClick}) {
    const className = variant === 'delete'
        ? 'note-item__delete-button'
        : 'note-item__archive-button';
    
    const label = variant === 'delete' ? 'Delete' : 'Archive';

    return (
        <button
          className={className}
          type="button"
          // TODO [Basic] panggil onDelete dengan id catatan.
          onClick={onClick}
          data-testid={`note-item-${variant}-button`}
        >
          {label}
        </button>
    )
}

export default NoteActionButton;
