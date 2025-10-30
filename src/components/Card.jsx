import {CardSyle} from "../styled"

function Card({ title, subtitle, description="", imageUrl="", imgPosition="before", buttonText="", btnLink="" }) {
  const handleButtonClick = () => {
    if (btnLink) {
      window.open(btnLink, '_blank');
    }
  };
  return (
    <CardSyle>
      {imgPosition === 'before' && imageUrl!=="" && <img src={imageUrl} alt={title} className="card-image"/>}
      <div className="card-content">
        <h2 className="card-title">{title}</h2>
        <h3 className="card-title">{subtitle}</h3>
        <p className="card-description">{description}</p>
        {buttonText!=="" && (
          <button className="card-button" onClick={handleButtonClick}>{buttonText}</button>
        )}
      </div>
      {imgPosition === 'after' && imageUrl!=="" && <img src={imageUrl} alt={title} className="card-image"/>}
    </CardSyle>
  );
}

export default Card;