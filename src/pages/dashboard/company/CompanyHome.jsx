import PlacementChart from "../charts/PlacementChart";

export default function CompanyHome() {
  return (
    <div>
      <h2 className="dash-title">Company Overview</h2>

      <div className="dash-cards">
        <div className="card">
          <h3>Posted Jobs</h3>
          <p>8</p>
        </div>
        <div className="card">
          <h3>Applications</h3>
          <p>140</p>
        </div>
        <div className="card">
          <h3>Selected Students</h3>
          <p>16</p>
        </div>
      </div>

      <div className="chart-box">
        <PlacementChart />
      </div>
    </div>
  );
}
