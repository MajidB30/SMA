import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const [hoveredLogo, setHoveredLogo] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  // Get current location/path
  const location = useLocation();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const keyframes = `
    @keyframes pulse {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.3;
      }
    }
    
    @keyframes slideIn {
      from {
        transform: translateX(-100%);
      }
      to {
        transform: translateX(0);
      }
    }
  `;

  const overlayStyle = {
    display: isMobile && isOpen ? 'block' : 'none',
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 999,
  };

  const containerStyle = {
    width: "262px",
    height: "100vh",
    backgroundColor: "#fafafa",
    display: "flex",
    flexDirection: "column",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    boxShadow: "2px 0 8px rgba(0,0,0,0.05)",
    position: "fixed",
    top: 0,
    left: isMobile ? (isOpen ? 0 : '-262px') : 0,
    overflowY: "auto",
    transition: "left 0.3s ease",
    zIndex: 1000,
  };

  const contentAdjustmentStyle = `
    @media (max-width: 1023px) {
      .min-h-screen.bg-gray-50.flex {
        margin-left: 0 !important;
      }
    }
  `;

  const toggleButtonStyle = {
    display: isMobile ? 'flex' : 'none',
    position: 'fixed',
    top: '20px',
    left: '20px',
    width: '50px',
    height: '50px',
    backgroundColor: '#399e6cff',
    borderRadius: '12px',
    border: 'none',
    cursor: 'pointer',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(57, 158, 108, 0.3)',
    zIndex: 998,
    transition: 'transform 0.2s ease',
  };

  const headerStyle = {
    padding: "20px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  };

  const logoStyle = {
    width: "50px",
    height: "50px",
    backgroundColor: "#399e6cff",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontSize: "18px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "transform 0.2s ease",
    transform: hoveredLogo ? "scale(1.1)" : "scale(1)",
    position: "relative",
    overflow: "visible",
  };

  const pulseCircleStyle = {
    position: "absolute",
    top: "-4px",
    right: "-4px",
    width: "14px",
    height: "14px",
    backgroundColor: "#40c37dff",
    borderRadius: "50%",
    animation: "pulse 2s infinite",
  };

  const brandTextStyle = {
    display: "flex",
    flexDirection: "column",
  };

  const brandNameStyle = {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#40c37dff",
    margin: 0,
  };

  const brandSubStyle = {
    fontSize: "14px",
    color: "#6b7280",
    margin: 0,
  };

  const border = {
    borderTop: "1px solid #eff3fcff",
    marginTop: "8px",
    marginBottom: "15px",
  };

  const navStyle = {
    padding: "0 15px",
    flex: 1,
  };

  const navItemStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "6px 16px",
    marginBottom: "13px",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "background-color 0.2s",
    color: "#333",
    fontSize: "14px",
  };

  const activeItemStyle = {
    ...navItemStyle,
    background: "linear-gradient(80deg, #40c37d, #1e8f55)",
    color: "white",
    fontWeight: "500",
    boxShadow: "0 14px 12px rgba(24, 117, 66, 0.16)",
  };

  const inactiveItemStyle = (isHovered) => ({
    ...navItemStyle,
    backgroundColor: isHovered ? "rgba(246, 246, 246, 1)" : "transparent",
    color: isHovered ? "#056930ff" : "#4b5563",
    fontWeight: isHovered ? "500" : "400",
  });

  const iconStyle = {
    width: "18px",
    height: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const footerStyle = {
    padding: "13px",
    textAlign: "center",
    borderTop: "1px solid #eff3fcff",
  };

  const pv = {
    fontSize: "0.75rem",
    fontWeight: "400",
    color: "rgb(107 114 128)",
  };

  const v2 = {
    fontSize: "0.85rem",
    fontWeight: "500",
    color: "#059669",
    padding: "3px 0 0px 0",
  };

  // Check if the current path matches
  const isDashboardActive = location.pathname === '/';
  const isEmployeesActive = location.pathname === '/employees';

  return (
    <>
      <style>{keyframes}</style>
      <style>{contentAdjustmentStyle}</style>
      
      {/* Toggle Button for Mobile */}
      <button 
        style={toggleButtonStyle}
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      </button>

      {/* Overlay for mobile */}
      <div style={overlayStyle} onClick={() => setIsOpen(false)} />

      {/* Sidebar */}
      <div style={containerStyle}>
        <div style={headerStyle}>
          <div
            style={logoStyle}
            onMouseEnter={() => setHoveredLogo(true)}
            onMouseLeave={() => setHoveredLogo(false)}
          >
            S<div style={pulseCircleStyle}></div>
          </div>
          <div style={brandTextStyle}>
            <div style={brandNameStyle}>SMASCO</div>
            <div style={brandSubStyle}>Customer Portal</div>
          </div>
        </div>

        <div style={border}></div>

        <div style={navStyle}>
          {/* Dashboard Link */}
          <Link to="/" style={{ textDecoration: 'none' }}>
            <div 
              style={isDashboardActive ? activeItemStyle : inactiveItemStyle(hoveredItem === "dashboard")}
              onMouseEnter={() => setHoveredItem("dashboard")}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() => isMobile && setIsOpen(false)}
            >
              <div style={iconStyle}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M13 12C13 11.4477 13.4477 11 14 11H19C19.5523 11 20 11.4477 20 12V19C20 19.5523 19.5523 20 19 20H14C13.4477 20 13 19.5523 13 19V12Z"
                    stroke={isDashboardActive ? "#ffffff" : "currentColor"}
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M4 5C4 4.44772 4.44772 4 5 4H9C9.55228 4 10 4.44772 10 5V12C10 12.5523 9.55228 13 9 13H5C4.44772 13 4 12.5523 4 12V5Z"
                    stroke={isDashboardActive ? "#ffffff" : "currentColor"}
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M4 17C4 16.4477 4.44772 16 5 16H9C9.55228 16 10 17V19C10 19.5523 9.55228 20 9 20H5C4.44772 20 4 19.5523 4 19V17Z"
                    stroke={isDashboardActive ? "#ffffff" : "currentColor"}
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M13 5C13 4.44772 13.4477 4 14 4H19C19.5523 4 20 4.44772 20 5V7C20 7.55228 19.5523 8 19 8H14C13.4477 8 13 7.55228 13 7V5Z"
                    stroke={isDashboardActive ? "#ffffff" : "currentColor"}
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              Dashboard
            </div>
          </Link>
        
          {/* Employees Link */}
          <Link to="/employees" style={{ textDecoration: 'none' }}> 
            <div
              style={isEmployeesActive ? activeItemStyle : inactiveItemStyle(hoveredItem === "employees")}
              onMouseEnter={() => setHoveredItem("employees")}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() => isMobile && setIsOpen(false)}
            >
              <div style={iconStyle}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              Employees
            </div>
          </Link>
        </div>

        <div style={footerStyle}>
          <div style={pv}>Portal Version</div>
          <div style={v2}>v2.0.1</div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;