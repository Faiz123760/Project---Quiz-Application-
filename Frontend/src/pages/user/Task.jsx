import { useEffect, useState } from "react";
import axios from "axios";

function Task() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchTasks() {
    try {
      const res = await axios.get("http://localhost:8000/user/getTask");
      setTasks(res.data.tasks || []);
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4 text-success">Task List</h2>
      {loading ? (
        <div className="text-center">Loading tasks...</div>
      ) : tasks.length === 0 ? (
        <div className="text-center text-muted">No tasks found.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-striped text-center">
            <thead className="table-success">
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Start Date</th>
                <th>End Date</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map(task => (
                <tr key={task._id}>
                  <td>{task.taskTitle}</td>
                  <td>{task.taskDesc}</td>
                  <td>
                    <span className={`badge ${
                      task.status === 'complete' ? 'bg-success' :
                      task.status === 'due' ? 'bg-danger' : 'bg-warning text-dark'
                    }`}>
                      {task.status}
                    </span>
                  </td>
                  <td>{task.priority}</td>
                  <td>{new Date(task.date).toLocaleDateString()}</td>
                  <td>{task.endDate ? new Date(task.endDate).toLocaleDateString() : 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Task;
