function Navbar() {
  return (
    <div style={{ 
      backgroundColor: "pink", 
      color: "white", 
      padding: "10px",
      display: "flex",
      justifyContent: "space-between"
    }}>
      <h2>Finance Dashboard</h2>

      <select>
        <option>Viewer</option>
        <option>Admin</option>
      </select>
    </div>
  );
}

export default Navbar;