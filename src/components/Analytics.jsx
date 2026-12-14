import { useSelector } from "react-redux";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import {
  selectAttendanceSummary,
  selectStudentAttendance,
} from "../selectors/attendanceSelectors";

function Analytics() {
  const summary = useSelector(selectAttendanceSummary);

  const students = useSelector(selectStudentAttendance);

  const records = useSelector(
    (state) => state.attendance.records
  );

  const pieData = [
    { name: "Present", value: summary.present },
    { name: "Absent", value: summary.absent },
    { name: "Internship Placed", value: summary.placed },
    { name: "Official Engagement", value: summary.engagement },
  ];

  const colors = [
    "#16a34a",
    "#ef4444",
    "#2563eb",
    "#f59e0b",
  ];

  const monthlyData = Object.values(
    records.reduce((acc, record) => {
      const month = record.date.substring(0, 7);

      if (!acc[month]) {
        acc[month] = {
          month,
          present: 0,
          absent: 0,
        };
      }

      if (record.status === "A") {
        acc[month].absent++;
      } else {
        acc[month].present++;
      }

      return acc;
    }, {})
  );

  return (
    <div>
      <div className="section-heading">
        <h2>Attendance Analytics</h2>
        <p>Visualize student attendance statistics.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <p>Total Records</p>
          <h2>{summary.totalRecords}</h2>
        </div>

        <div className="stat-card">
          <p>Attendance Rate</p>
          <h2>{summary.percentage}%</h2>
        </div>
      </div>

      <div className="chart-grid">
        <div className="panel">
          <h3>Attendance Distribution</h3>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={colors[index]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="panel">
          <h3>Monthly Attendance</h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Bar
                dataKey="present"
                fill="#16a34a"
                name="Present"
              />

              <Bar
                dataKey="absent"
                fill="#ef4444"
                name="Absent"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="panel">
        <h3>Student Attendance Performance</h3>

        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={students}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              dataKey="id"
              angle={-20}
              textAnchor="end"
              height={70}
            />

            <YAxis domain={[0, 100]} />

            <Tooltip />

            <Bar
              dataKey="percentage"
              fill="#6366f1"
              name="Attendance Percentage"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Analytics;