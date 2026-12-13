import React from 'react';
import { 
  MousePointer, Hand, Pen, Highlighter, Eraser, 
  Square, Circle, ArrowUpRight, Minus, StickyNote, Type 
} from 'lucide-react';
import { useWhiteboardStore } from '../store/whiteboardStore';
import { ToolType } from '../types';

export const Toolbar: React.FC = () => {
  const { currentTool, setTool } = useWhiteboardStore();

  const tools: { id: ToolType; icon: React.ReactNode; label: string }[] = [
    { id: 'select', icon: <MousePointer size={18} />, label: 'تحديد' },
    { id: 'pan', icon: <Hand size={18} />, label: 'تحريك (Pan)' },
    { id: 'pen', icon: <Pen size={18} />, label: 'قلم كتابة' },
    { id: 'highlighter', icon: <Highlighter size={18} />, label: 'ماركر تظليل' },
    { id: 'eraser', icon: <Eraser size={18} />, label: 'ممحاة' },
    { id: 'sticky', icon: <StickyNote size={18} />, label: 'ملاحظة لاصقة' },
    { id: 'text', icon: <Type size={18} />, label: 'كتابة نص' },
    { id: 'rect', icon: <Square size={18} />, label: 'مستطيل' },
    { id: 'circle', icon: <Circle size={18} />, label: 'دائرة' },
    { id: 'arrow', icon: <ArrowUpRight size={18} />, label: 'سهم توضيحي' },
    { id: 'line', icon: <Minus size={18} />, label: 'خط مستقيم' }
  ];

  return (
    <div className="floating-toolbar">
      {tools.map((t) => (
        <button
          key={t.id}
          className={`toolbar-btn ${currentTool === t.id ? 'active' : ''}`}
          onClick={() => setTool(t.id)}
          title={t.label}
        >
          {t.icon}
        </button>
      ))}
    </div>
  );
};
