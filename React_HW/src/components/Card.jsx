import "../css/Card.css";

function Card({ title, value, description, icon, color }) {

    return (

        <div className="card">

            <div
                className="card_icon"
                style={{ backgroundColor: color }}
            >
                {icon}
            </div>

            <div className="card_info">

                <div className="card_title">
                    {title}
                </div>

                <div className="card_value">
                    {value}
                </div>

                <div className="card_desc">
                    {description}
                </div>

            </div>

        </div>

    );

}

export default Card;