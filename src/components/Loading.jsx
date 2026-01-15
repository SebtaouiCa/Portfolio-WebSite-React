export default function Loading() {
  return (
    <div id="loader" className="preloader">
      <div className="loading">
        <div className="profile-image">
          <img src="/images/Profile-loader.webp" alt="Profile loader" />

          <svg
            style={{ position: "absolute" }}
            width="100"
            height="100"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <circle
              className="js-circle circle"
              cx="50"
              cy="50"
              r="48"
              stroke="white"
              strokeWidth="2"
              fill="none"
            />
            <circle
              className="js-circle circletwo"
              cx="50"
              cy="50"
              r="48"
              stroke="white"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
