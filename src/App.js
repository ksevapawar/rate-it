import React, { useState } from 'react';
import { labels } from './App.labels';
import ReviewSection from "./components/ReviewSection";

function App() {

  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div>
      <header>
        <div>
          <span>{labels.title}</span>
        </div>
      </header>


      <div>
        <div>
          <h2>{labels.browseReviews}</h2>
          <div>
            <button onClick={() => setIsModalOpen(true)}>
              {labels.addReview}
            </button>
          </div>
        </div>
      </div>
        <ReviewSection
            isModalOpen={isModalOpen}
            onCloseModal={() => setIsModalOpen(false)}
        />
    </div>
  );
}

export default App;
