import "../css/Section.css";

function Section({ title, children }) {

    return (

        <div className="section">

            <div className="section_title">

                <h3>{title}</h3>

            </div>

            <div className="section_body">

                {children}

            </div>

        </div>

    );

}

export default Section;