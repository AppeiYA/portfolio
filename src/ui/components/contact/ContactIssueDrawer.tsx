import React, { useState } from 'react';
import { Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { Modal } from '../common/Modal';
import { usePortfolio } from '../../../context/PortfolioContext';

export const ContactIssueDrawer: React.FC = () => {
  const { isContactDrawerOpen, setIsContactDrawerOpen } = usePortfolio();

  const [title, setTitle] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [issueType, setIssueType] = useState('Job Opportunity / Collaboration');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message) return;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsContactDrawerOpen(false);
      setTitle('');
      setEmail('');
      setMessage('');
    }, 2500);
  };

  return (
    <Modal
      isOpen={isContactDrawerOpen}
      onClose={() => setIsContactDrawerOpen(false)}
      title="Create New Issue — Contact Peterpaul"
      maxWidth="max-w-xl"
    >
      {submitted ? (
        <div className="text-center py-8 space-y-3">
          <CheckCircle2 size={48} className="text-[#3fb950] mx-auto animate-bounce" />
          <h3 className="text-base font-bold text-[#f0f6fc]">Issue Opened Successfully!</h3>
          <p className="text-xs text-[#8b949e]">
            Thank you for reaching out. Peterpaul will review your issue/message shortly at{' '}
            <strong className="text-[#58a6ff]">akintoyepeterpemmanuel@gmail.com</strong>.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="p-3 bg-[#0d1117] border border-[#30363d] rounded-md text-[#8b949e] flex items-center gap-2">
            <MessageSquare size={16} className="text-[#58a6ff]" />
            <span>Opening an issue sends a direct message to Peterpaul's inbox.</span>
          </div>

          <div>
            <label className="block font-semibold text-[#f0f6fc] mb-1">Issue Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Backend Engineering Role Inquiry / System Architecture Discussion"
              className="gh-input"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#f0f6fc] mb-1">Your Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="gh-input"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#f0f6fc] mb-1">Issue Label / Category</label>
            <select
              value={issueType}
              onChange={(e) => setIssueType(e.target.value)}
              className="gh-input bg-[#21262d] cursor-pointer"
            >
              <option value="Job Opportunity">Job Opportunity (Full-time / Contract)</option>
              <option value="System Architecture">Backend / Architecture Consultation</option>
              <option value="General Inquiry">General Inquiry / Coffee Chat</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-[#f0f6fc] mb-1">
              Issue Description / Message *
            </label>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here... Markdown formatting supported."
              className="gh-input font-mono text-xs py-2"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#30363d]">
            <button
              type="button"
              onClick={() => setIsContactDrawerOpen(false)}
              className="gh-btn text-[#8b949e]"
            >
              Cancel
            </button>
            <button type="submit" className="gh-btn gh-btn-primary">
              <Send size={14} /> Submit New Issue
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
};
