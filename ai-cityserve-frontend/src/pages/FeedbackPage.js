import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./FeedbackPage.css";

function FeedbackPage() {
  const navigate = useNavigate();

  const [feedbackData, setFeedbackData] = useState({
    service_quality: 0,
    response_time: 0,
    ease_of_use: 0,
    overall_experience: 0,
    satisfaction: "",
    comments: "",
    anonymous: false,
    complaint_id: ""
  });

  const [showMessage, setShowMessage] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStarClick = (field, value) => {
    setFeedbackData((prev) => ({
      ...prev,
      [field]: value
    }));

    setErrorMessage("");
  };

  const handleSatisfactionClick = (value) => {
    setFeedbackData((prev) => ({
      ...prev,
      satisfaction: value
    }));

    setErrorMessage("");
  };

  const renderStars = (field) => {
    return [1, 2, 3, 4, 5].map((star) => (
      <button
        type="button"
        key={star}
        className={
          feedbackData[field] >= star
            ? "star active"
            : "star"
        }
        onClick={() => handleStarClick(field, star)}
        aria-label={`${star} star rating`}
      >
        ★
      </button>
    ));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorMessage("");

    // Basic validation
    if (
      feedbackData.service_quality === 0 ||
      feedbackData.response_time === 0 ||
      feedbackData.ease_of_use === 0 ||
      feedbackData.overall_experience === 0
    ) {
      setErrorMessage("Please provide a rating for all categories.");
      return;
    }

    if (!feedbackData.satisfaction) {
      setErrorMessage("Please select your overall satisfaction.");
      return;
    }

    const complaintId = localStorage.getItem("complaint_id");

    const updatedData = {
      ...feedbackData,
      complaint_id: complaintId || ""
    };

    try {
      setIsSubmitting(true);

      const response = await fetch(
        "http://localhost:8000/feedback/submit-feedback",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(updatedData)
        }
      );

      const data = await response.json();

      console.log("Feedback response:", data);

      if (!response.ok) {
        setErrorMessage(
          data?.detail || "Unable to submit feedback. Please try again."
        );
        return;
      }

      setShowMessage(true);

      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);

    } catch (error) {
      console.error("Error submitting feedback:", error);

      setErrorMessage(
        "Unable to connect to the server. Please try again."
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="feedback-container">

      {/* Header */}
      <header className="feedback-header">

        <div className="feedback-brand">
          <h1>AI CityServe</h1>
          <p>Traffic Monitoring System</p>
        </div>

        <button
          className="back-button"
          onClick={() => navigate("/dashboard")}
        >
          ← Dashboard
        </button>

      </header>


      {/* Main Content */}
      <main className="feedback-page">

        {showMessage ? (

          <div className="feedback-success">

            <div className="success-icon">
              ✓
            </div>

            <h2>Thank You!</h2>

            <p>
              Your feedback has been submitted successfully.
            </p>

            <span>
              Redirecting to dashboard...
            </span>

          </div>

        ) : (

          <form
            className="feedback-form"
            onSubmit={handleSubmit}
          >

            {/* Form Header */}
            <div className="form-heading">

              <span className="form-label">
                YOUR EXPERIENCE
              </span>

              <h2>
                Share Your Feedback
              </h2>

              <p>
                Help us improve the AI CityServe traffic monitoring
                experience.
              </p>

            </div>


            {/* Ratings */}
            <div className="ratings-section">

              <div className="rating-row">
                <div>
                  <span className="rating-label">
                    Monitoring Experience
                  </span>
                  <small>
                    Overall interaction with the system
                  </small>
                </div>

                <div className="stars">
                  {renderStars("service_quality")}
                </div>
              </div>


              <div className="rating-row">
                <div>
                  <span className="rating-label">
                    Response & Alerts
                  </span>
                  <small>
                    Clarity and usefulness of traffic information
                  </small>
                </div>

                <div className="stars">
                  {renderStars("response_time")}
                </div>
              </div>


              <div className="rating-row">
                <div>
                  <span className="rating-label">
                    Ease of Use
                  </span>
                  <small>
                    How easy the dashboard is to use
                  </small>
                </div>

                <div className="stars">
                  {renderStars("ease_of_use")}
                </div>
              </div>


              <div className="rating-row">
                <div>
                  <span className="rating-label">
                    Overall Experience
                  </span>
                  <small>
                    Your overall experience with AI CityServe
                  </small>
                </div>

                <div className="stars">
                  {renderStars("overall_experience")}
                </div>
              </div>

            </div>


            {/* Satisfaction */}
            <div className="satisfaction-section">

              <h3>
                Overall Satisfaction
              </h3>

              <div className="emoji-row">

                {[
                  { icon: "😞", label: "Poor" },
                  { icon: "😐", label: "Average" },
                  { icon: "🙂", label: "Good" },
                  { icon: "😃", label: "Excellent" }
                ].map((item) => (

                  <button
                    type="button"
                    key={item.label}
                    className={
                      feedbackData.satisfaction === item.label
                        ? "emoji-card selected"
                        : "emoji-card"
                    }
                    onClick={() =>
                      handleSatisfactionClick(item.label)
                    }
                  >

                    <span className="emoji-icon">
                      {item.icon}
                    </span>

                    <span className="emoji-text">
                      {item.label}
                    </span>

                  </button>

                ))}

              </div>

            </div>


            {/* Comments */}
            <div className="comments-section">

              <label htmlFor="comments">
                Additional Comments
              </label>

              <textarea
                id="comments"
                value={feedbackData.comments}
                onChange={(e) =>
                  setFeedbackData((prev) => ({
                    ...prev,
                    comments: e.target.value
                  }))
                }
                placeholder="Tell us what you liked or what could be improved..."
              />

            </div>


            {/* Anonymous */}
            <label className="anonymous-option">

              <input
                type="checkbox"
                checked={feedbackData.anonymous}
                onChange={(e) =>
                  setFeedbackData((prev) => ({
                    ...prev,
                    anonymous: e.target.checked
                  }))
                }
              />

              <span>
                Submit feedback anonymously
              </span>

            </label>


            {/* Error */}
            {errorMessage && (
              <div className="feedback-error">
                {errorMessage}
              </div>
            )}


            {/* Submit */}
            <button
              type="submit"
              className="submit-feedback"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Submitting..."
                : "Submit Feedback"}
            </button>

          </form>

        )}

      </main>


      {/* Footer */}
      <footer className="feedback-footer">
        © 2026 AI CityServe
      </footer>

    </div>
  );
}

export default FeedbackPage;

