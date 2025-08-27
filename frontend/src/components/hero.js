import "./heroStyles.css";

function Hero(props) {
  return (
    <div className={props.cName}>
      {props.videoSrc ? (
        <video className="hero-video" autoPlay loop muted playsInline>
          <source src={props.videoSrc} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      ) : (
        <img alt="hero" src={props.heroImg} />
      )}

      {/*  DARK OVERLAY */}
      <div className="hero-overlay" />

      {/*  TEXT CONTENT */}
      <div className="hero-text">
        <h1>{props.title}</h1>
        <p>{props.text}</p>

        {/*  BUTTON  */}
        <a href={props.url} className={props.btnClass}>
          {props.buttonText}
        </a>

        {/*  SEARCH BAR  */}
        {props.onSearch && (
          <input
            type="text"
            className="hero-search"
            placeholder="Destinations search by location..."
            value={props.searchValue}
            onChange={(e) => props.onSearch(e.target.value)}
          />
        )}
      </div>
    </div>
  );
}

export default Hero;

