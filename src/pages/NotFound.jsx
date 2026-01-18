import { Link } from "react-router-dom";
import './NotFound.css';

const NotFound = () => {
    return (
        <div className="not-found-container">
            <div className="not-found-content">
                <h1 className="not-found-title">404</h1>
                <p className="not-found-text">Oops! Page not found</p>
                <Link to="/" className="not-found-link">
                    Return to Home
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
