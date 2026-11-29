import './header.css'
export function Header(){
    return <div className="header">
        <div className="nav-content">
            <div className="nav-logo">
                UI_HUB
            </div>
            <div className="nav-links">
                <div className="nav-link">Home</div>
                <div className="nav-link">Community</div>
                <div className="nav-link">FAQs</div>
            </div>
            <div className="nav-right">
                <div className="login">
                    <button>Login</button>
                </div>
            </div>  
        </div>
    </div>
}