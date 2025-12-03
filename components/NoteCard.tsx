import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Download, Eye } from 'lucide-react';
import { Note } from '../types';

interface NoteCardProps {
  note: Note;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note }) => {
  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full transform hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={note.coverImage} 
          alt={note.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
          <span className="text-white text-sm font-medium bg-brand-600/90 px-2 py-1 rounded backdrop-blur-sm">
            {note.branch}
          </span>
          <span className="text-white text-sm font-medium bg-slate-900/50 px-2 py-1 rounded backdrop-blur-sm">
            Sem {note.semester}
          </span>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">{note.subject}</span>
          <div className="flex items-center text-yellow-500 text-xs font-bold">
            <Star size={14} className="fill-current mr-1" />
            {note.rating}
          </div>
        </div>
        
        <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-brand-700 transition-colors">
          {note.title}
        </h3>
        
        <p className="text-slate-500 text-sm mb-4 line-clamp-2 flex-grow">
          {note.description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="flex flex-col">
            <span className="text-slate-400 text-xs">Price</span>
            <span className="text-lg font-bold text-slate-900">₹{note.price}</span>
          </div>
          <Link 
            to={`/note/${note.id}`}
            className="bg-slate-900 hover:bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
          >
            View Details <Eye size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};