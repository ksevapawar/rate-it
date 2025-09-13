import React, {useState} from 'react';
import ReviewCard from './ReviewCard';
import AddReviewForm from './AddReviewForm';

function ReviewSection({isModalOpen, onCloseModal}) {

    const [reviews, setReviews] = useState([]);

    const handleAddReview = (formData) => {
        const newReview = {
            id: Math.random(),
            ...formData
        };
        setReviews([...reviews, newReview]);
    };

    const handleDeleteReview = (id) => {
        console.log("delete----")
        setReviews(reviews.filter(review => review.id !== id));
    };

    return (
        <div>
            <div>
                {reviews.map((review) => (
                    <ReviewCard
                        key={review.id}
                        review={review}
                        onDelete={handleDeleteReview}
                    />
                ))}
            </div>
            <AddReviewForm
                isOpen={isModalOpen}
                onClose={() => onCloseModal(false)}
                onSubmit={handleAddReview}
            />
        </div>
    );
}

export default ReviewSection;
