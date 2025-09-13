import React from 'react';
import { labels } from './labels/ReviewCard.labels.js';

function ReviewCard({ review, onDelete }) {

    const handleDelete = (e) => {
        e.stopPropagation();
        if (typeof onDelete === 'function') onDelete(review.id);
        else console.warn('onDelete is not a function', onDelete);
    };

  return (
    <div>
      <h3>{review.title}</h3>
      <p>{review.description}</p>
      <div>
          {review.rating}
      </div>
      <div>
        <button>{labels.editButton}</button>
        <button onClick={handleDelete}>{labels.deleteButton}</button>
        <button>{labels.viewButton}</button>
      </div>
    </div>
  );
}

export default ReviewCard;
