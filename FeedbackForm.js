import React, { useState } from 'react';
import axios from 'axios';

const FeedbackForm = () => {
  const [feedback, setFeedback] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    const token = localStorage.getItem('token');
    console.log("Token retrieved from localStorage:", token);

    try {
      const res = await axios.post(
        'http://localhost:5000/api/feedback',
        { text: feedback },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(res.data.message || 'Feedback submitted successfully!');
      setFeedback('');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to submit feedback');
    }
  };

  return (
    <div>
      <h2>Submit Feedback</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Write your feedback here..."
          required
          rows="5"
          cols="40"
        />
        <br /><br />
        <button type="submit">Submit Feedback</button>
      </form>
    </div>
  );
};

export default FeedbackForm;
