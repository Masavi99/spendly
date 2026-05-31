import "../../style/Navbar.css"
export default function Navbar({ activeTab, setActiveTab, showForm, setShowForm }) {
  return (
    <nav className="navbar">
      <div className="navbar_inner">

        <div className="navabar_logo">
          <div className="nav_logo-icon">💸</div>
          <span className="nav_logo-name">Spendly</span>
          <span className="nav_logo-date">May 2026</span>
        </div>

        <div className="navbar_tabs">
          {["overview","transactions"].map((tab)=>(
            <button
            key={tab}
            onClick={()=>setActiveTab(tab)}
            className={`navbar_tab ${activeTab === tab? "navbar_tab-active":""}`}
            >
             {tab} 
            </button>
          ))}
        </div>
            <button
          className="btn-primary navbar_add-btn"
          onClick={() => setShowForm((v) => !v)}
        >
          {showForm ? "✕ Cancel" : "+ Add"}
        </button>

      </div>
    </nav>
  )
}
    

        