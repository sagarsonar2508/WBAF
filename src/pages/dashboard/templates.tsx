import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { TemplateEditor, Template } from '../../components/TemplateEditor';
import { businessService } from '../../services/business';
import { ToastContainer, toast } from 'react-toastify';
import { Plus, MessageSquare } from 'lucide-react';

export default function Templates() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [showEditor, setShowEditor] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    try {
      const business = await businessService.getBusiness();
      setTemplates(business.templates || []);
    } catch (error: any) {
      toast.error('Failed to load templates');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveTemplate = async (template: Omit<Template, 'id'>) => {
    // This is a placeholder - you'd need to implement the actual save logic
    toast.success('Template saved (placeholder implementation)');
    setShowEditor(false);
    setEditingId(null);
    // In a real app, you'd save this to the backend
  };

  if (loading) {
    return <DashboardLayout title="Templates"><div>Loading...</div></DashboardLayout>;
  }

  return (
    <DashboardLayout title="Message Templates">
      <ToastContainer position="bottom-right" />
      
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Message Templates</h1>
          <button
            onClick={() => setShowEditor(!showEditor)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} />
            New Template
          </button>
        </div>

        {showEditor && (
          <TemplateEditor
            onSave={handleSaveTemplate}
            onCancel={() => {
              setShowEditor(false);
              setEditingId(null);
            }}
          />
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {templates.map((template) => (
            <div key={template.id} className="card border-l-4 border-blue-600">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <MessageSquare size={24} className="text-blue-600" />
                  <h3 className="font-bold text-lg capitalize">{template.trigger}</h3>
                </div>
              </div>

              <p className="text-gray-600 mb-4">
                <strong>Keywords:</strong> {template.triggerKeywords.join(', ')}
              </p>

              <div className="bg-gray-50 p-3 rounded mb-4">
                <p className="text-sm text-gray-700">{template.responseText}</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setEditingId(template.id)}
                  className="btn-secondary flex-1 text-sm"
                >
                  Edit
                </button>
                <button className="btn-secondary flex-1 text-sm">Delete</button>
              </div>
            </div>
          ))}
        </div>

        {templates.length === 0 && !showEditor && (
          <div className="card text-center py-12">
            <MessageSquare size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">No templates yet</h3>
            <p className="text-gray-600 mb-4">
              Create templates to automatically reply to customer questions
            </p>
            <button
              onClick={() => setShowEditor(true)}
              className="btn-primary"
            >
              Create First Template
            </button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
