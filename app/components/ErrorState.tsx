"use client";

import { useRouter } from "next/navigation";
import { IoAlertCircleOutline, IoRefresh } from "react-icons/io5";
import "./ErrorState.css";

interface ErrorStateProps {
  message: string;
}

export default function ErrorState({ message }: ErrorStateProps) {
  const router = useRouter();

  return (
    <div className="error-container">
      <div className="error-icon-wrapper">
        <IoAlertCircleOutline className="error-icon" aria-hidden="true" />
      </div>
      <h3 className="error-title">
        Failed to Load Vehicles
      </h3>
      <p className="error-message">
        {message || "We encountered an issue connecting to the fleet registry."}
      </p>
      <button
        onClick={() => router.refresh()}
        className="error-button"
        aria-label="Try loading vehicles again"
      >
        <IoRefresh className="error-button-icon" />
        Try Again
      </button>
    </div>
  );
}

