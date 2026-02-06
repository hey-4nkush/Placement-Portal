import PlacementChart from "../charts/PlacementChart";

export default function StudentHome() {
  return (
    <div>
      <h2 className="dash-title">Student Overview</h2>

      <div className="dash-cards">
        <div className="card">
          <h3>Applied Jobs</h3>
          <p>5</p>
        </div>
        <div className="card">
          <h3>Shortlisted</h3>
          <p>2</p>
        </div>
        <div className="card">
          <h3>Offers</h3>
          <p>1</p>
        </div>
      </div>

      <div className="chart-box">
        <PlacementChart />
      </div>
    </div>
  );
}

