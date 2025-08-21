import React, { useEffect, useState } from 'react';
import axios from 'axios';

const FeedbackList = ({ token }) => {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/feedback', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setFeedbacks(res.data);
      } catch (err) {
        console.error('Error fetching feedbacks:', err.response?.data || err.message);
      }
    };

    fetchFeedbacks();
  }, [token]);

  return (
    <div>
      <h2>All Feedbacks</h2>
      {feedbacks.length === 0 ? (
        <p>No feedbacks yet.</p>
      ) : (
        <ul>
          {feedbacks.map((fb) => (
            <li key={fb._id}>
              <strong>{fb.course}:</strong> {fb.comments} (Rating: {fb.rating})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FeedbackList;
