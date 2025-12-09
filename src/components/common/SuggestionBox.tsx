import React from 'react';
import './SuggestionBox.css';

interface Suggestion {
  id: string;
  name: string;
  country: string;
  state?: string;
}

interface SuggestionBoxProps {
  suggestions: Suggestion[];
  isVisible: boolean;
  onSelect: (suggestion: Suggestion) => void;
  onClose: () => void;
  selectedIndex: number;
}

const SuggestionBox: React.FC<SuggestionBoxProps> = ({
  suggestions,
  isVisible,
  onSelect,
  onClose,
  selectedIndex
}) => {
  if (!isVisible || suggestions.length === 0) {
    return null;
  }

  return (
    <div className="suggestion-overlay" onClick={onClose}>
      <div className="suggestion-box" onClick={(e) => e.stopPropagation()}>
        <div className="suggestion-header">
          <span className="suggestion-title">Popular Cities</span>
          <button className="suggestion-close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="suggestion-list">
          {suggestions.map((suggestion, index) => (
            <div
              key={suggestion.id}
              className={`suggestion-item ${index === selectedIndex ? 'selected' : ''}`}
              onClick={() => onSelect(suggestion)}
            >
              <div className="suggestion-main">
                <span className="suggestion-name">{suggestion.name}</span>
                <span className="suggestion-country">{suggestion.country}</span>
              </div>
              {suggestion.state && (
                <span className="suggestion-state">{suggestion.state}</span>
              )}
              <div className="suggestion-icon">📍</div>
            </div>
          ))}
        </div>
        <div className="suggestion-footer">
          <span className="suggestion-hint">Press Enter to select</span>
        </div>
      </div>
    </div>
  );
};

export default SuggestionBox;
