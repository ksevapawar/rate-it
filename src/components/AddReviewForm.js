import React, { useState } from 'react';
import { labels } from './labels/AddReviewForm.labels.js';

function AddReviewForm({ isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    rating: 1
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ title: '', description: '', rating: 1 });
    onClose();
  };

  const handleCancel = () => {
    setFormData({ title: '', description: '', rating: 1 });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()}>
        <div>
          <h2>{labels.title}</h2>
          <button onClick={onClose}>{labels.closeButton}</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div>
            <label>{labels.titleLabel}</label>
            <input
              type="text"
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder={labels.titlePlaceholder}
              required
            />
          </div>
          <div>
            <label>{labels.descriptionLabel}</label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder={labels.descriptionPlaceholder}
              rows="4"
              required
            />
          </div>
          <div>
            <label>{labels.ratingLabel}</label>
            <select
              id="rating"
              value={formData.rating}
              onChange={(e) => setFormData({ ...formData, rating: parseInt(e.target.value) })}
            >
              <option value={1}>{labels.ratingOptions[1]}</option>
              <option value={2}>{labels.ratingOptions[2]}</option>
              <option value={3}>{labels.ratingOptions[3]}</option>
              <option value={4}>{labels.ratingOptions[4]}</option>
              <option value={5}>{labels.ratingOptions[5]}</option>
            </select>
          </div>
          <div>
            <button type="button" onClick={handleCancel}>
              {labels.cancelButton}
            </button>
            <button type="submit">
              {labels.saveButton}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddReviewForm;
