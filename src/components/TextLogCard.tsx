import React from 'react';
import { TextLog } from '../types';
import { ClipboardCopy, Bell, MapPin, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface Props {
  log: TextLog;
}

export function TextLogCard({ log }: Props) {
  const Icon = log.type === 'clipboard' ? ClipboardCopy : Bell;
  
  return (
    <div className="bg-royal-900/50 border border-royal-800 rounded-xl p-5 backdrop-blur-sm transition-all hover:border-gold-500/30 hover:bg-royal-900/80 group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-royal-800 rounded-lg text-gold-400 group-hover:text-gold-300 transition-colors">
            <Icon size={18} />
          </div>
          <div>
            <h3 className="font-medium text-gray-200 text-sm">
              {log.title || 'Copied Text'}
            </h3>
            <p className="text-xs text-gray-500 mt-0.5 font-mono">{log.sourceApp}</p>
          </div>
        </div>
        <div className="flex items-center text-xs text-gray-500 space-x-1 bg-royal-950/50 px-2 py-1 rounded-md">
          <Clock size={12} />
          <span>{formatDistanceToNow(log.timestamp, { addSuffix: true })}</span>
        </div>
      </div>
      
      <div className="mt-4">
        <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
          {log.content}
        </p>
      </div>
      
      {log.latitude && log.longitude && (
        <div className="mt-4 flex items-center text-xs text-gray-500 space-x-1.5 pt-3 border-t border-royal-800/50">
          <MapPin size={12} className="text-gold-500/70" />
          <span>{log.latitude.toFixed(4)}, {log.longitude.toFixed(4)}</span>
        </div>
      )}
    </div>
  );
}
