import PlacementChart from "../charts/PlacementChart";

export default function AdminHome() {
  return (
    <div>
      <h2 className="dash-title">Admin Overview</h2>

      <div className="dash-cards">
        <div className="card">
          <h3>Total Students</h3>
          <p>120</p>
        </div>
        <div className="card">
          <h3>Total Companies</h3>
          <p>35</p>
        </div>
        <div className="card">
          <h3>Total Placements</h3>
          <p>60</p>
        </div>
      </div>

      <div className="chart-box">
        <PlacementChart />
      </div>
    </div>
  );
}
