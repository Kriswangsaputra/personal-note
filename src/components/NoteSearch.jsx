import React from "react";

function NoteSearch({keyword, onSearch}) {
    return (
        <div className="note-search">
            <input
                type="text"
                placeholder="Cari berdasarkan judul ..."
                value={keyword}
                onChange={(event) => onSearch(event.target.value)}
                data-testid="search-input"
            />
            {/* Tombol clear pencarian menggunakan class yang ada di CSS kamu */}
            {keyword && (
                <button 
                className="note-search__clear" 
                onClick={() => onSearch('')}
                type="button"
                >
                &times;
                </button>
            )}
        </div>
    );
}

export default NoteSearch;