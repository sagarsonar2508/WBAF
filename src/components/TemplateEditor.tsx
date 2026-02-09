import React, { useState } from 'react';
import { MessageSquare, Trash2, Edit2 } from 'lucide-react';

export interface Template {
  id: string;
  trigger: string;
  triggerKeywords: string[];
  responseText: string;
}

interface TemplateEditorProps {
  template?: Template;
  onSave: (template: Omit<Template, 'id'>) => void;
  onCancel: () => void;
}

export const TemplateEditor: React.FC<TemplateEditorProps> = ({
  template,
  onSave,
  onCancel,
}) => {
  const [formData, setFormData] = useState({
    trigger: template?.trigger || '',
    triggerKeywords: template?.triggerKeywords.join(', ') || '',
    responseText: template?.responseText || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      trigger: formData.trigger,
      triggerKeywords: formData.triggerKeywords.split(',').map((k) => k.trim()),
      responseText: formData.responseText,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Trigger Type
        </label>
        <input
          type="text"
          value={formData.trigger}
          onChange={(e) =>
            setFormData({ ...formData, trigger: e.target.value })
          }
          placeholder="e.g., price, timing, location"
          className="input w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Keywords (comma-separated)
        </label>
        <input
          type="text"
          value={formData.triggerKeywords}
          onChange={(e) =>
            setFormData({ ...formData, triggerKeywords: e.target.value })
          }
          placeholder="e.g., how much, cost, price"
          className="input w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Response Message
        </label>
        <textarea
          value={formData.responseText}
          onChange={(e) =>
            setFormData({ ...formData, responseText: e.target.value })
          }
          placeholder="What should the bot reply with?"
          rows={4}
          className="input w-full"
        />
      </div>

      <div className="flex gap-2">
        <button type="submit" className="btn-primary">
          Save Template
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="btn-secondary"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};
