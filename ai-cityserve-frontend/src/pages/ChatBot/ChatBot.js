import { useState, useEffect, useRef } from "react";
import "./ChatBot.css";

function ChatBot({ onClose }) {
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hello! Welcome to AI CityServe Traffic Monitoring. How can I help you?"
    }
  ]);

  const [options, setOptions] = useState([]);

  const messagesEndRef = useRef(null);

  const showMainOptions = () => {
    setOptions([
      {
        label: "Traffic Status",
        action: "traffic_status"
      },
      {
        label: "How It Works",
        action: "how_it_works"
      },
      {
        label: "GPS Monitoring",
        action: "gps_monitoring"
      },
      {
        label: "Traffic Alerts",
        action: "traffic_alerts"
      },
      {
        label: "Dashboard Help",
        action: "dashboard_help"
      },
      {
        label: "System Information",
        action: "system_info"
      },
      {
        label: "End Chat",
        action: "end_chat"
      }
    ]);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      showMainOptions();
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, options]);

  const askMoreHelp = () => {
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: "Is there anything else I can help you with?"
        }
      ]);

      setOptions([
        {
          label: "Yes",
          action: "showMainOptions"
        },
        {
          label: "No",
          action: "end_chat"
        }
      ]);
    }, 300);
  };

  const handleAction = (action, label) => {
    setMessages((prev) => [
      ...prev,
      {
        from: "user",
        text: label
      }
    ]);

    setOptions([]);

    switch (action) {

      case "traffic_status":

        setMessages((prev) => [
          ...prev,
          {
            from: "bot",
            text:
              "The Traffic Monitoring Dashboard displays current traffic conditions, monitored vehicles, road activity, and traffic metrics."
          }
        ]);

        askMoreHelp();
        break;


      case "how_it_works":

        setMessages((prev) => [
          ...prev,
          {
            from: "bot",
            text:
              "AI CityServe collects GPS-based mobility information, analyzes vehicle movement, identifies traffic conditions, and provides traffic insights through the monitoring dashboard."
          }
        ]);

        askMoreHelp();
        break;


      case "gps_monitoring":

        setMessages((prev) => [
          ...prev,
          {
            from: "bot",
            text:
              "GPS monitoring helps collect location and mobility information required for analyzing traffic movement and road conditions."
          },
          {
            from: "bot",
            text:
              "The system can display GPS status, location information, accuracy, and monitoring status on the dashboard."
          }
        ]);

        askMoreHelp();
        break;


      case "traffic_alerts":

        setMessages((prev) => [
          ...prev,
          {
            from: "bot",
            text:
              "When increased traffic or congestion is detected, the system can generate a traffic alert for the relevant traffic authority."
          },
          {
            from: "bot",
            text:
              "In this project, traffic-authority notifications are simulated through the monitoring system."
          }
        ]);

        askMoreHelp();
        break;


      case "dashboard_help":

        setMessages((prev) => [
          ...prev,
          {
            from: "bot",
            text:
              "The Traffic Monitoring Dashboard provides information such as vehicle movement, traffic conditions, GPS monitoring, road activity, and traffic metrics."
          }
        ]);

        askMoreHelp();
        break;


      case "system_info":

        setMessages((prev) => [
          ...prev,
          {
            from: "bot",
            text:
              "AI CityServe is an intelligent traffic monitoring platform designed to analyze GPS-based mobility data and provide real-time traffic insights."
          }
        ]);

        askMoreHelp();
        break;


      case "showMainOptions":

        showMainOptions();
        break;


      case "end_chat":

        setMessages((prev) => [
          ...prev,
          {
            from: "bot",
            text:
              "Thank you for using AI CityServe Traffic Monitoring. Have a great day!"
          }
        ]);

        setOptions([]);

        setTimeout(() => {
          onClose();
        }, 800);

        break;


      default:

        setMessages((prev) => [
          ...prev,
          {
            from: "bot",
            text:
              "I'm here to help you understand the AI CityServe traffic monitoring system."
          }
        ]);

        askMoreHelp();
    }
  };

  return (
    <div className="chatbot-window">

      {/* Header */}

      <div className="chat-header">

        <div className="chat-title">

          <div className="chat-icon">
            🚦
          </div>

          <div>
            <strong>AI CityServe</strong>
            <span>Traffic Assistant</span>
          </div>

        </div>

        <button
          className="close-chat"
          onClick={onClose}
          aria-label="Close chatbot"
        >
          &times;
        </button>

      </div>


      {/* Status */}

      <div className="chat-status">
        <span className="status-dot"></span>
        Traffic Monitoring Assistant
      </div>


      {/* Chat Body */}

      <div className="chat-body">

        {messages.map((msg, i) => (

          <div
            key={i}
            className={`msg-container ${msg.from}`}
          >

            <div
              className={`msg-bubble ${msg.from}`}
            >
              {msg.text}
            </div>

          </div>

        ))}


        {/* Options */}

        {options.length > 0 && (

          <div className="options-container">

            {options.map((option, i) => (

              <button
                key={i}
                className="chat-btn"
                onClick={() =>
                  handleAction(option.action, option.label)
                }
              >
                {option.label}
              </button>

            ))}

          </div>

        )}

        <div ref={messagesEndRef}></div>

      </div>

    </div>
  );
}

export default ChatBot;